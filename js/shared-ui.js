// Ydive Audio — Shared UI Controllers (Nav, Scroll-Spy, Studio Showcase, 3D Modal)

const STUDIO_VIEWS = {
  stage: {
    caption: 'Studio 2.8.8 · Eight-track live stage, clip pads & Stereo Line-In meter',
    subViews: [
      { key: 'console', label: 'Console & Line-In', img: 'assets/img/studio/stage-console.webp', alt: 'Ydive Studio 2.8.8 live stage with instruments and active Line-In meter' },
      { key: 'keys', label: 'Held Keys & MAIN FX', img: 'assets/img/studio/stage-keys.webp', alt: 'Ydive Studio live stage with held notes across tracks and Unfurl + Shimmer MAIN FX' },
    ],
  },
  play: {
    caption: 'Studio 2.8.8 · Left visual signal path, 2×4 performance controls & 6 s live dBFS scope',
    subViews: [
      { key: 'atlas', label: 'Atlas', img: 'assets/img/studio/play-atlas.webp', alt: 'Atlas in Studio 2.8.8 Play view with 2x4 controls and Signalweg' },
      { key: 'bass', label: 'Bass', img: 'assets/img/studio/play-bass.webp', alt: 'Bass in Studio 2.8.8 Play view' },
      { key: 'synt', label: 'Synt', img: 'assets/img/studio/play-synt.webp', alt: 'Synt in Studio 2.8.8 Play view' },
      { key: 'pulse', label: 'Pulse', img: 'assets/img/studio/play-pulse.webp', alt: 'Pulse in Studio 2.8.8 Play view' },
    ],
  },
  mainfx: {
    caption: 'Studio 2.8.8 · Shared MAIN FX chain (Unfurl → Shimmer), live In/Out scope & calibrated Return',
    subViews: [
      { key: 'monitor', label: 'Unfurl → Shimmer', img: 'assets/img/studio/main-fx.webp', alt: 'Ydive Studio MAIN FX editor with live Unfurl and Shimmer chain and 6 second scope' },
    ],
  },
  arrange: {
    caption: 'Studio 2.8.8 · Unified Stage + Arrangement timeline with verified 8-board WAV Master export',
    subViews: [
      { key: 'project', label: 'Stage + Arrangement', img: 'assets/img/studio/arrangement.webp', alt: 'Ydive Studio Arrangement view synced with eight live boards' },
      { key: 'timeline', label: '8-Track Timeline', img: 'assets/img/studio/timeline.webp', alt: 'Ydive Studio 8-track arrangement timeline and master render view' },
    ],
  },
};

export function initStudioShowcase() {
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

export function initMantaDialog() {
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

  // Safari fallback for <dialog closedby="any">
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

export function initNavigation() {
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

  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const targets = navLinks
    .map(a => ({ link: a, id: a.getAttribute('href').slice(1), el: document.querySelector(a.getAttribute('href')) }))
    .filter(x => x.el);

  if (targets.length) {
    let ticking = false;
    const updateActiveNav = () => {
      ticking = false;
      const anchorY = 150;
      let currentId = null;
      for (const t of targets) {
        if (t.el.getBoundingClientRect().top <= anchorY) {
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
