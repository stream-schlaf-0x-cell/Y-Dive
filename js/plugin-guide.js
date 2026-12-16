// Ydive Audio — 27-Plugin Suite Gallery + Interactive Deep Plugin Guide
import { createABPlayer, stopActiveAudio, toggleCardAudition } from './audio-ab.js';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function initPluginsSuite() {
  const catalogEl = document.getElementById('catalog-grid');
  const filterBar = document.getElementById('suite-filters');
  const countEl = document.getElementById('suite-count');
  const indexList = document.getElementById('module-list');
  const indexQuery = document.getElementById('module-query');
  const indexFilters = document.getElementById('index-filters');
  const indexStatus = document.getElementById('module-result');
  const mobileSelect = document.getElementById('mobile-plugin-select');
  const stageEl = document.getElementById('plugin-stage');

  if (!stageEl) return;

  let plugins = [];
  try {
    const res = await fetch('./data/plugins.json');
    plugins = await res.json();
  } catch (err) {
    stageEl.innerHTML = `<div style="padding:28px;color:#f27c8e;">Could not load plugin catalog.</div>`;
    return;
  }

  // Precompute searchable corpus for every plugin
  const corpusBySlug = new Map();
  plugins.forEach(p => {
    const parts = [
      p.shortName, p.title, p.rail, p.category, p.kind, p.lead, p.cardBlurb, p.tryFirst, p.insideText,
      ...(p.knobs || []).map(k => `${k.name} ${k.description} ${k.listenFor}`),
      ...(p.presets || []),
      ...(p.controlGroups || []).flatMap(g => g.items.map(i => `${i.name} ${i.range}`)),
    ];
    corpusBySlug.set(p.slug, parts.join(' ').toLowerCase());
  });

  // ── 1. Optional Suite Gallery Filters & Cards (only if present in DOM) ──
  function matchesSuiteFilter(p, key) {
    if (key === 'All') return true;
    if (key === 'Instruments') return p.kind === 'instrument';
    return p.category === key;
  }

  if (catalogEl && filterBar && countEl) {
    const suiteFilterDefs = [
      { key: 'All', label: `All (${plugins.length})` },
      { key: 'Instruments', label: `Instruments (${plugins.filter(p => p.kind === 'instrument').length})` },
      { key: 'Space & time', label: 'Space & time' },
      { key: 'Motion & color', label: 'Motion & color' },
      { key: 'Dynamics & tone', label: 'Dynamics & tone' },
      { key: 'Performance', label: 'Performance' },
    ];

    filterBar.innerHTML = suiteFilterDefs.map(f => `
      <button type="button" class="filter-pill" data-suite-filter="${esc(f.key)}" aria-pressed="${f.key === 'All'}">${esc(f.label)}</button>
    `).join('');

    const cardEls = new Map();
    catalogEl.innerHTML = '';
    plugins.forEach(p => {
      const card = document.createElement('article');
      card.className = 'catalog-card';
      card.style.setProperty('--module', p.color);
      card.dataset.slug = p.slug;

      const primaryAudio = (p.audios || []).find(a => !a.isDry) || (p.audios || [])[0];
      const kindLabel = p.kind === 'instrument' ? 'Instrument' : 'Effect';

      card.innerHTML = `
        <div class="catalog-art">
          <span class="kind-chip ${p.kind === 'instrument' ? 'is-instrument' : ''}">${kindLabel}</span>
          <img src="${esc(p.cardImage)}" alt="${esc(p.shortName)} plugin interface" loading="lazy" decoding="async">
          ${primaryAudio ? `<button type="button" class="card-play-btn" aria-pressed="false" aria-label="Quick audition ${esc(p.shortName)}">▶ Listen</button>` : ''}
        </div>
        <div class="catalog-body" tabindex="0" role="link" aria-label="Open ${esc(p.shortName)} guide">
          <span class="catalog-rail">${esc(p.rail)}</span>
          <div class="catalog-top"><h3>${esc(p.shortName)}</h3></div>
          <p>${esc(p.cardBlurb)}</p>
          <span class="catalog-open-link">Open 8-knob guide & A/B audio →</span>
        </div>
      `;

      const playBtn = card.querySelector('.card-play-btn');
      if (playBtn && primaryAudio) {
        playBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleCardAudition(primaryAudio.src, playBtn);
        });
      }

      const openGuide = () => {
        selectPlugin(p.slug, 'start', true);
        history.replaceState(null, '', `#plugin-${p.slug}`);
        document.getElementById('suite')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };

      const bodyEl = card.querySelector('.catalog-body');
      bodyEl.addEventListener('click', openGuide);
      bodyEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGuide();
        }
      });

      cardEls.set(p.slug, card);
      catalogEl.appendChild(card);
    });

    const updateSuiteFilter = (key) => {
      filterBar.querySelectorAll('[data-suite-filter]').forEach(b => {
        b.setAttribute('aria-pressed', String(b.dataset.suiteFilter === key));
      });
      let visible = 0;
      plugins.forEach(p => {
        const ok = matchesSuiteFilter(p, key);
        cardEls.get(p.slug).hidden = !ok;
        if (ok) visible++;
      });
      countEl.textContent = `Showing ${visible} of ${plugins.length} devices`;
    };

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-suite-filter]');
      if (btn) updateSuiteFilter(btn.dataset.suiteFilter);
    });
    updateSuiteFilter('All');
  }

  // ── 2. Build Deep Plugin Guide Sidebar & Mobile Picker ──────────────
  const indexCatDefs = ['All', 'Instruments', 'Space & time', 'Motion & color', 'Dynamics & tone', 'Performance'];
  let activeIndexCat = 'All';

  indexFilters.innerHTML = indexCatDefs.map(cat => `
    <button type="button" data-idx-cat="${esc(cat)}" aria-pressed="${cat === 'All'}">${esc(cat)}</button>
  `).join('');

  indexList.innerHTML = plugins.map(p => `
    <li data-slug="${esc(p.slug)}">
      <a href="#plugin-${esc(p.slug)}" style="--module:${esc(p.color)}" data-select-plugin="${esc(p.slug)}">
        <span><strong>${esc(p.shortName)}</strong><small>${esc(p.rail)}</small></span>
      </a>
    </li>
  `).join('');

  if (mobileSelect) {
    mobileSelect.innerHTML = plugins.map(p => `
      <option value="${esc(p.slug)}">${esc(p.shortName)} — ${esc(p.rail)}</option>
    `).join('');
    mobileSelect.addEventListener('change', () => {
      selectPlugin(mobileSelect.value, 'start', false);
      history.replaceState(null, '', `#plugin-${mobileSelect.value}`);
    });
  }

  function filterSidebar() {
    const terms = (indexQuery.value || '').toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    indexList.querySelectorAll('li').forEach(li => {
      const slug = li.dataset.slug;
      const p = plugins.find(x => x.slug === slug);
      const catOk = matchesSuiteFilter(p, activeIndexCat);
      const termOk = terms.every(t => corpusBySlug.get(slug).includes(t));
      const vis = catOk && termOk;
      li.hidden = !vis;
      if (vis) shown++;
    });
    indexStatus.textContent = shown === 0 ? 'No matching plugin — try a shorter search.' : `${shown} ${shown === 1 ? 'device' : 'devices'}`;
  }

  indexFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-idx-cat]');
    if (!btn) return;
    activeIndexCat = btn.dataset.idxCat;
    indexFilters.querySelectorAll('[data-idx-cat]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.idxCat === activeIndexCat));
    });
    filterSidebar();
  });

  indexQuery.addEventListener('input', filterSidebar);
  filterSidebar();

  indexList.addEventListener('click', (e) => {
    const link = e.target.closest('[data-select-plugin]');
    if (!link) return;
    e.preventDefault();
    const slug = link.dataset.selectPlugin;
    selectPlugin(slug, 'start', false);
    history.replaceState(null, '', `#plugin-${slug}`);
  });

  // ── 3. Render Active Plugin Stage ────────────────────────────────────
  let currentSlug = null;
  let currentAB = null;

  function selectPlugin(slug, initialTab = 'start', focusHeading = false, openControlId = null) {
    const p = plugins.find(x => x.slug === slug) || plugins[0];
    if (!p) return;

    if (currentAB) {
      currentAB.stop();
      currentAB = null;
    }
    stopActiveAudio();

    currentSlug = p.slug;
    indexList.querySelectorAll('a').forEach(a => {
      if (a.dataset.selectPlugin === p.slug) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (mobileSelect) mobileSelect.value = p.slug;

    stageEl.style.setProperty('--module', p.color);
    let activeKnob = 0;

    stageEl.innerHTML = `
      <header class="plugin-head">
        <span class="rail">${esc(p.rail)}</span>
        <h3 id="active-plugin-title" tabindex="-1">${esc(p.title)}</h3>
        <p class="plugin-lead">${esc(p.lead)}</p>
        <p class="plugin-facts">${esc(p.facts)}</p>
      </header>

      <div class="plugin-tabs" role="tablist" aria-label="${esc(p.shortName)} sections">
        <button type="button" role="tab" data-ptab="start" aria-selected="${initialTab === 'start'}">Start &amp; Knobs</button>
        <button type="button" role="tab" data-ptab="media" aria-selected="${initialTab === 'media'}">Listen &amp; Views</button>
        <button type="button" role="tab" data-ptab="controls" aria-selected="${initialTab === 'controls'}">Controls (${(p.controlGroups || []).reduce((n, g) => n + g.items.length, 0)})</button>
      </div>

      <!-- TAB 1: START HERE -->
      <section class="plugin-panel" data-ppanel="start" ${initialTab === 'start' ? '' : 'hidden'}>
        <div id="ab-slot-top"></div>

        ${p.tryFirst ? `
          <div class="guide-block first-listen">
            <h4>Try this first</h4>
            <p>${esc(p.tryFirst)}</p>
          </div>
        ` : ''}

        ${(p.signalFlow?.length || p.insideText) ? `
          <div class="guide-block">
            <h4>Inside the sound</h4>
            ${p.signalFlow?.length ? `<ol class="signal-flow">${p.signalFlow.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
            ${p.insideText ? `<p>${esc(p.insideText)}</p>` : ''}
          </div>
        ` : ''}

        ${p.knobs?.length ? `
          <div class="guide-block">
            <h4>Eight-knob map (Manta & MPK mini 2×4)</h4>
            <p>Select any hardware knob below for its range, opening value, and what to listen for.</p>
            <div class="bank-grid">
              ${p.knobs.map((k, idx) => `
                <button type="button" class="bank-knob" data-knob-idx="${idx}" aria-expanded="${idx === activeKnob}">
                  <span class="knob-num">${k.index}</span>
                  <strong>${esc(k.name)}</strong>
                </button>
              `).join('')}
            </div>
            <div class="knob-readout" id="active-knob-readout" aria-live="polite"></div>
          </div>
        ` : ''}

        ${(p.extraBlocks || []).map(b => `
          <div class="guide-block">
            <h4>${esc(b.title)}</h4>
            <p>${esc(b.text)}</p>
          </div>
        `).join('')}
      </section>

      <!-- TAB 2: LISTEN & VIEWS -->
      <section class="plugin-panel" data-ppanel="media" ${initialTab === 'media' ? '' : 'hidden'}>
        <div id="ab-slot-media"></div>
        <div class="captures-grid">
          ${(p.captures || []).map(cap => `
            <figure class="capture-fig">
              <img src="${esc(cap.src)}" alt="${esc(cap.alt)}" loading="lazy" decoding="async">
              ${cap.caption ? `<figcaption>${esc(cap.caption)}</figcaption>` : ''}
            </figure>
          `).join('')}
        </div>
        ${p.presets?.length ? `
          <div class="guide-block">
            <h4>Factory presets (${p.presets.length})</h4>
            ${p.presetsLead ? `<p>${esc(p.presetsLead)}</p>` : ''}
            <ul class="preset-bank">
              ${p.presets.map(pr => `<li>${esc(pr)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${p.timing ? `<p class="timing-note">${esc(p.timing)}</p>` : ''}
      </section>

      <!-- TAB 3: ALL CONTROLS -->
      <section class="plugin-panel" data-ppanel="controls" ${initialTab === 'controls' ? '' : 'hidden'}>
        <div class="control-search">
          <input type="search" id="plugin-ctrl-search" placeholder="Filter ${esc(p.shortName)} controls…" autocomplete="off" aria-label="Filter controls">
        </div>
        <p id="plugin-ctrl-empty" hidden style="color:var(--ink-muted);font-size:0.88rem;">No matching control in this plugin.</p>
        ${(p.controlGroups || []).map(g => `
          <div class="control-group" data-ctrl-group>
            <h4>${esc(g.title)}</h4>
            ${g.items.map(item => `
              <details ${item.id ? `id="${esc(item.id)}"` : ''} data-ctrl-item>
                <summary>
                  <span>${esc(item.name)}</span>
                  ${item.range ? `<small>${esc(item.range)}</small>` : ''}
                </summary>
                <div class="ctrl-body">${item.bodyHtml}</div>
              </details>
            `).join('')}
          </div>
        `).join('')}
      </section>
    `;

    // Mount synchronized A/B player (placed in Start Here for instant audition AND movable to Listen & Views)
    const ab = createABPlayer(p);
    const slotTop = stageEl.querySelector('#ab-slot-top');
    const slotMedia = stageEl.querySelector('#ab-slot-media');
    if (ab) {
      currentAB = ab;
      if (initialTab === 'media') {
        slotMedia.appendChild(ab.element);
      } else {
        slotTop.appendChild(ab.element);
      }
    }

    // Eight-knob interactive readout
    const knobReadout = stageEl.querySelector('#active-knob-readout');
    const renderKnob = (idx) => {
      if (!p.knobs || !p.knobs[idx] || !knobReadout) return;
      const k = p.knobs[idx];
      activeKnob = idx;
      stageEl.querySelectorAll('[data-knob-idx]').forEach(btn => {
        btn.setAttribute('aria-expanded', String(Number(btn.dataset.knobIdx) === idx));
      });
      knobReadout.innerHTML = `
        <h5>0${k.index} · ${esc(k.name)} ${k.range ? `<small>${esc(k.range)}</small>` : ''}</h5>
        ${k.description ? `<p>${esc(k.description)}</p>` : ''}
        ${k.opening ? `<p class="listen"><strong>On opening</strong>${esc(k.opening)}</p>` : ''}
        ${k.listenFor ? `<p class="listen"><strong>Listen for</strong>${esc(k.listenFor)}</p>` : ''}
      `;
    };
    if (p.knobs?.length) renderKnob(0);

    stageEl.querySelectorAll('[data-knob-idx]').forEach(btn => {
      btn.addEventListener('click', () => renderKnob(Number(btn.dataset.knobIdx)));
    });

    // Tab switching (keeps A/B player mounted seamlessly between Start and Listen tabs!)
    stageEl.querySelectorAll('[data-ptab]').forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        const key = tabBtn.dataset.ptab;
        stageEl.querySelectorAll('[data-ptab]').forEach(b => b.setAttribute('aria-selected', String(b === tabBtn)));
        stageEl.querySelectorAll('[data-ppanel]').forEach(pan => {
          pan.hidden = pan.dataset.ppanel !== key;
        });
        if (currentAB) {
          if (key === 'media') slotMedia.appendChild(currentAB.element);
          else if (key === 'start') slotTop.appendChild(currentAB.element);
        }
      });
    });

    // In-plugin control filter
    const ctrlSearch = stageEl.querySelector('#plugin-ctrl-search');
    const ctrlEmpty = stageEl.querySelector('#plugin-ctrl-empty');
    if (ctrlSearch) {
      ctrlSearch.addEventListener('input', () => {
        const terms = ctrlSearch.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        let any = false;
        stageEl.querySelectorAll('[data-ctrl-group]').forEach(group => {
          let groupAny = false;
          group.querySelectorAll('[data-ctrl-item]').forEach(det => {
            const txt = det.textContent.toLowerCase();
            const ok = terms.every(t => txt.includes(t));
            det.hidden = !ok;
            if (ok) { groupAny = true; any = true; }
          });
          group.hidden = !groupAny;
        });
        ctrlEmpty.hidden = any;
      });
    }

    if (openControlId) {
      const targetDet = stageEl.querySelector(`#${CSS.escape(openControlId)}`);
      if (targetDet) {
        targetDet.open = true;
        requestAnimationFrame(() => targetDet.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      }
    } else if (focusHeading) {
      const h = stageEl.querySelector('#active-plugin-title');
      if (h) h.focus({ preventScroll: true });
    }
  }

  // Deep-link hash routing (#plugin-atlas, #plugin-unfurl, #shimmer-mix, etc.)
  function handleHash() {
    const raw = location.hash.slice(1);
    if (!raw) return false;
    if (raw.startsWith('plugin-')) {
      const slug = raw.replace(/^plugin-/, '');
      if (plugins.some(p => p.slug === slug)) {
        selectPlugin(slug, 'start', false);
        document.getElementById('suite')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return true;
      }
    }
    // Check if hash matches a control ID inside any plugin
    for (const p of plugins) {
      for (const g of p.controlGroups || []) {
        if (g.items.some(i => i.id === raw)) {
          selectPlugin(p.slug, 'controls', false, raw);
          return true;
        }
      }
    }
    return false;
  }

  // Intercept any cross-link inside the page (e.g., Playbook links to #plugin-body)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#plugin-"]');
    if (!a || a.closest('#module-list')) return;
    e.preventDefault();
    const slug = a.getAttribute('href').slice('#plugin-'.length);
    selectPlugin(slug, 'start', true);
    history.replaceState(null, '', `#plugin-${slug}`);
    document.getElementById('suite')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  window.addEventListener('hashchange', handleHash);

  // Initialize with hash target or default to Atlas (flagship instrument!)
  if (!handleHash()) {
    selectPlugin('atlas', 'start', false);
  }
}
