// Ydive Audio — Classic Landing Page Controller (Curated Sound Showcase + 27-Voice Catalogue)
import { createABPlayer, toggleCardAudition } from './audio-ab.js';
import { initMantaDialog, initNavigation, initStudioShowcase } from './shared-ui.js';

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function initLandingShowcase() {
  const spotlightsEl = document.getElementById('landing-spotlights');
  const effectsEl = document.getElementById('landing-effects');
  const catalogueEl = document.getElementById('landing-catalogue');
  if (!spotlightsEl || !effectsEl || !catalogueEl) return;

  let plugins = [];
  try {
    const res = await fetch('./data/plugins.json');
    plugins = await res.json();
  } catch {
    return;
  }

  const bySlug = new Map(plugins.map(p => [p.slug, p]));

  // 1. Two Flagship Instrument Spotlights (Atlas & Bass) with full inline audio players!
  const spotlightConfigs = [
    {
      slug: 'atlas',
      italicSub: '62 instruments · 8 worlds',
      copy: 'Layer acoustic recordings, physical models, spectral voices, and native Surge synthesis — coupled through live Material interaction. Load your own WAV sample packs and carry patches between hardware and DAW.',
    },
    {
      slug: 'bass',
      italicSub: 'hybrid acoustic & synth',
      copy: 'Multi-velocity recorded finger, pick, and upright basses blended seamlessly with the Profundum analog-style synth voice, resonant filter, and LFO. Swap sources mid-phrase without losing your settings.',
    },
  ];

  spotlightsEl.innerHTML = '';
  spotlightConfigs.forEach(cfg => {
    const p = bySlug.get(cfg.slug);
    if (!p) return;

    const card = document.createElement('article');
    card.className = 'spotlight-card';
    card.style.setProperty('--module', p.color);
    card.innerHTML = `
      <div class="spotlight-media">
        <img src="${esc(p.cardImage)}" alt="${esc(p.title)} interface" decoding="async">
      </div>
      <div class="spotlight-body">
        <span class="spotlight-rail">${esc(p.rail)}</span>
        <h3>${esc(p.shortName)} <em>${esc(cfg.italicSub)}</em></h3>
        <p>${esc(cfg.copy)}</p>
        <div class="spotlight-player-slot"></div>
        <div class="spotlight-footer">
          <a class="text-arrow-link" href="./docs.html#plugin-${esc(p.slug)}">
            Inspect 8-knob map &amp; manual →
          </a>
        </div>
      </div>
    `;

    const player = createABPlayer(p);
    if (player) {
      card.querySelector('.spotlight-player-slot').appendChild(player.element);
    }
    spotlightsEl.appendChild(card);
  });

  // 2. Four Signature Effect Highlights (Unfurl, Shimmer, Bloom, Split)
  const effectSlugs = ['unfurl', 'shimmer', 'bloom', 'split'];
  effectsEl.innerHTML = '';
  effectSlugs.forEach(slug => {
    const p = bySlug.get(slug);
    if (!p) return;
    const wetAudio = (p.audios || []).find(a => !a.isDry) || (p.audios || [])[0];

    const card = document.createElement('article');
    card.className = 'mini-feature';
    card.style.setProperty('--module', p.color);
    card.innerHTML = `
      <div class="mini-art">
        <img src="${esc(p.cardImage)}" alt="${esc(p.title)} plugin panel" decoding="async">
      </div>
      <div class="mini-body">
        <span class="spotlight-rail">${esc(p.rail)}</span>
        <h3>${esc(p.shortName)}</h3>
        <p>${esc(p.cardBlurb)}</p>
        <div class="mini-actions">
          ${wetAudio ? `<button type="button" class="inline-play-chip" aria-pressed="false" aria-label="Listen to ${esc(p.shortName)}">▶ Listen</button>` : '<span></span>'}
          <a class="text-arrow-link" href="./docs.html#plugin-${esc(p.slug)}" style="font-size:0.8rem;">Guide →</a>
        </div>
      </div>
    `;

    const playBtn = card.querySelector('.inline-play-chip');
    if (playBtn && wetAudio) {
      playBtn.addEventListener('click', () => toggleCardAudition(wetAudio.src, playBtn, '▶ Listen', '■ Stop'));
    }
    effectsEl.appendChild(card);
  });

  // 3. Complete Serene 27-Device Catalogue (grouped into 3 clean families)
  const families = [
    {
      title: 'Instruments',
      slugs: ['atlas', 'bass', 'synt', 'alchemy', 'pulse'],
    },
    {
      title: 'Space, Time & Capture',
      slugs: ['unfurl', 'shimmer', 'holo', 'echo', 'bloom', 'spaces', 'stage', 'loop', 'rack'],
    },
    {
      title: 'Motion, Color & Dynamics',
      slugs: ['vibe', 'waves', 'flux', 'dust', 'choir', 'strings', 'scatter', 'form', 'tone', 'body', 'focus', 'split', 'ceiling'],
    },
  ];

  catalogueEl.innerHTML = '';
  families.forEach(fam => {
    const items = fam.slugs.map(s => bySlug.get(s)).filter(Boolean);
    const col = document.createElement('div');
    col.className = 'cat-group';
    col.innerHTML = `
      <h4><span>${esc(fam.title)}</span><span>${items.length}</span></h4>
      <ul class="cat-list"></ul>
    `;
    const ul = col.querySelector('.cat-list');

    items.forEach(p => {
      const wetAudio = (p.audios || []).find(a => !a.isDry) || (p.audios || [])[0];
      const li = document.createElement('li');
      li.className = 'cat-row';
      li.style.setProperty('--module', p.color);
      li.innerHTML = `
        <a href="./docs.html#plugin-${esc(p.slug)}" title="Open ${esc(p.title)} in Documentation">
          <span class="cat-dot" aria-hidden="true"></span>
          <span class="cat-name">${esc(p.shortName)}</span>
          <span class="cat-role">${esc(p.rail)}</span>
        </a>
        ${wetAudio ? `<button type="button" class="cat-play" aria-pressed="false" aria-label="Quick listen ${esc(p.shortName)}">▶</button>` : ''}
      `;
      const pb = li.querySelector('.cat-play');
      if (pb && wetAudio) {
        pb.addEventListener('click', () => toggleCardAudition(wetAudio.src, pb, '▶', '■'));
      }
      ul.appendChild(li);
    });

    catalogueEl.appendChild(col);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initStudioShowcase();
  initMantaDialog();
  initLandingShowcase();
});
