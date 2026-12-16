// Ydive Audio — Main Application Controller
import { initJamManual } from './jam-interactive.js';
import { initPluginsSuite } from './plugin-guide.js';

const STUDIO_VIEWS = {
  stage: {
    caption: 'Studio 2.8.8 · 8-track live stage, APC40 mkII console & Stereo Line-In meter',
    subViews: [
      { key: 'console', label: 'Console & Line-In', img: 'assets/img/studio/stage-console.webp', alt: 'Ydive Studio 2.8.8 live stage with Pulse, Bass, Atlas, Synt and active Line-In meter' },
      { key: 'keys', label: 'Held Keys & MAIN FX', img: 'assets/img/studio/stage-keys.webp', alt: 'Ydive Studio live stage with held chords on Atlas and Synt plus Unfurl and Shimmer MAIN FX' },
    ],
  },
  play: {
    caption: 'Studio 2.8.8 · Left Signalweg pedalboard, 2×4 MPK mini knobs & 6 s live dBFS scope',
    subViews: [
      { key: 'atlas', label: 'Atlas', img: 'assets/img/studio/play-atlas.webp', alt: 'Atlas running in Ydive Studio 2.8.8 Spielen view with 2x4 knobs and Signalweg' },
      { key: 'bass', label: 'Bass', img: 'assets/img/studio/play-bass.webp', alt: 'Bass running in Ydive Studio 2.8.8 Spielen view' },
      { key: 'synt', label: 'Synt', img: 'assets/img/studio/play-synt.webp', alt: 'Synt running in Ydive Studio 2.8.8 Spielen view' },
      { key: 'pulse', label: 'Pulse', img: 'assets/img/studio/play-pulse.webp', alt: 'Pulse running in Ydive Studio 2.8.8 Spielen view' },
    ],
  },
  mainfx: {
    caption: 'Studio 2.8.8 · Shared MAIN FX chain (Unfurl → Shimmer), In/Out scope & +6 dB Return calibration',
    subViews: [
      { key: 'monitor', label: 'Unfurl → Shimmer', img: 'assets/img/studio/main-fx.webp', alt: 'Ydive Studio MAIN FX editor with live Unfurl and Shimmer chain and 6 second scope' },
    ],
  },
  arrange: {
    caption: 'Studio 2.8.8 · Unified Stage + Arrangement project with verified 8-track real-board WAV Master export',
    subViews: [
      { key: 'project', label: 'Stage + Arrangement', img: 'assets/img/studio/arrangement.webp', alt: 'Ydive Studio Arrangement view synced with 8-track Stage boards' },
      { key: 'timeline', label: '8-Track Master Timeline', img: 'assets/img/studio/timeline.webp', alt: 'Ydive Studio 8-track timeline and master render view' },
    ],
  },
};

function initStudioShowcase() {
  const tabs = Array.from(document.querySelectorAll('[data-studio-tab]'));
  const img = document.getElementById('studio-preview-img');
  const caption = document.getElementById('studio-preview-caption');
  const subWrap = document.getElementById('studio-sub-pills');
  if (!tabs.length || !img) return;

  let activeTab = 'stage';
  let activeSubIdx = 0;

  function render() {
    const view = STUDIO_VIEWS[activeTab];
    const sub = view.subViews[activeSubIdx] || view.subViews[0];

    tabs.forEach(t => t.setAttribute('aria-selected', String(t.dataset.studioTab === activeTab)));
    img.src = sub.img;
    img.alt = sub.alt;
    caption.textContent = view.caption;

    if (view.subViews.length > 1) {
      subWrap.hidden = false;
      subWrap.innerHTML = view.subViews.map((sv, i) => `
        <button type="button" class="sub-pill" data-sub-idx="${i}" aria-pressed="${i === activeSubIdx}">${sv.label}</button>
      `).join('');
      subWrap.querySelectorAll('[data-sub-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeSubIdx = Number(btn.dataset.subIdx);
          render();
        });
      });
    } else {
      subWrap.hidden = true;
      subWrap.innerHTML = '';
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeTab = tab.dataset.studioTab;
      activeSubIdx = 0;
      render();
    });
  });

  render();
}

function initMantaDialog() {
  const dialog = document.getElementById('manta-model');
  const stage = document.getElementById('model-stage');
  const closeBtn = document.querySelector('[data-close-model]');
  if (!dialog || !stage) return;

  function open3D() {
    if (dialog.open) return;
    const frame = document.createElement('iframe');
    frame.title = 'Interactive 3D views of the Ydive Manta enclosure';
    frame.src = './assets/manta-3d.html';
    stage.replaceChildren(frame);
    dialog.showModal();
  }

  document.querySelectorAll('[data-open-model]').forEach(btn => {
    btn.addEventListener('click', open3D);
  });

  closeBtn?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => stage.replaceChildren());

  // Modern Web Guidance: Safari fallback for <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    });
  }

  window.addEventListener('message', (event) => {
    if (dialog.open && event.source === stage.firstElementChild?.contentWindow && event.data === 'ydive-close-model') {
      dialog.close();
    }
  });
}

function initNavigation() {
  const menuBtn = document.getElementById('nav-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a, button').forEach(item => {
      item.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Accurate scroll-spy for tall sections (#studio, #jam, #plugins, #suite, #station)
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const targets = navLinks
    .map(a => ({ link: a, id: a.getAttribute('href').slice(1), el: document.querySelector(a.getAttribute('href')) }))
    .filter(x => x.el);

  if (targets.length) {
    let ticking = false;
    const updateActiveNav = () => {
      ticking = false;
      const anchorY = 140;
      let currentId = null;
      for (const t of targets) {
        const rect = t.el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentId = t.id;
        }
      }
      navLinks.forEach(a => {
        if (currentId && a.getAttribute('href') === `#${currentId}`) {
          a.setAttribute('aria-current', 'location');
        } else {
          a.removeAttribute('aria-current');
        }
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActiveNav);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActiveNav();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initStudioShowcase();
  initMantaDialog();
  initJamManual();
  initPluginsSuite();
});
