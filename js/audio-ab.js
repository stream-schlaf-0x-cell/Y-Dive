// Ydive Audio — Global Audio Controller & Synchronized Dry/Wet A/B Player

let activeStopper = null;

export function stopActiveAudio(exceptStopper = null) {
  if (activeStopper && activeStopper !== exceptStopper) {
    activeStopper();
  }
}

export function registerAudioStopper(stopper) {
  stopActiveAudio(stopper);
  activeStopper = stopper;
}

export function clearAudioStopper(stopper) {
  if (activeStopper === stopper) activeStopper = null;
}

// Inline quick-listen player (supports both "▶ Listen" chips and compact "▶" buttons)
let cardAudio = null;
let cardBtn = null;
let cardPlayLabel = '▶ Listen';

export function toggleCardAudition(src, button, playLabel = '▶ Listen', stopLabel = '■ Stop') {
  if (!src) return;

  if (cardBtn === button && cardAudio && !cardAudio.paused) {
    cardAudio.pause();
    button.setAttribute('aria-pressed', 'false');
    button.textContent = playLabel;
    clearAudioStopper(stopCard);
    return;
  }

  registerAudioStopper(stopCard);

  if (cardBtn && cardBtn !== button) {
    cardBtn.setAttribute('aria-pressed', 'false');
    cardBtn.textContent = cardPlayLabel;
  }

  if (!cardAudio) {
    cardAudio = new Audio();
    cardAudio.preload = 'none';
    cardAudio.addEventListener('ended', () => {
      if (cardBtn) {
        cardBtn.setAttribute('aria-pressed', 'false');
        cardBtn.textContent = cardPlayLabel;
      }
      clearAudioStopper(stopCard);
    });
  }

  if (cardAudio.dataset.src !== src) {
    cardAudio.src = src;
    cardAudio.dataset.src = src;
  }

  cardBtn = button;
  cardPlayLabel = playLabel;
  button.setAttribute('aria-pressed', 'true');
  button.textContent = stopLabel;
  cardAudio.currentTime = 0;
  cardAudio.play().catch(() => {
    button.setAttribute('aria-pressed', 'false');
    button.textContent = playLabel;
  });
}

function stopCard() {
  if (cardAudio) {
    cardAudio.pause();
  }
  if (cardBtn) {
    cardBtn.setAttribute('aria-pressed', 'false');
    cardBtn.textContent = cardPlayLabel;
    cardBtn = null;
  }
}

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function seededBars(seedStr, count = 36) {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const vals = [];
  for (let i = 0; i < count; i++) {
    h ^= i + 17;
    h = Math.imul(h, 16777619);
    const norm = ((h >>> 0) % 1000) / 1000;
    // Musical envelope silhouette: gentle swell + transient variation
    const env = Math.sin((i / (count - 1)) * Math.PI * 0.92 + 0.14);
    const pct = Math.max(18, Math.min(100, Math.round((0.28 + norm * 0.72) * (0.45 + env * 0.55) * 100)));
    vals.push(pct);
  }
  return vals;
}

/**
 * Creates a custom dark audio audition player.
 * - If plugin has Wet + Dry clips -> synced instant WET / DRY A/B toggle at identical timestamp.
 * - If plugin has multiple showcase clips (Atlas, Bass, Pulse) -> track selector pills.
 */
export function createABPlayer(plugin) {
  const audios = plugin.audios || [];
  if (!audios.length) return null;

  const wetTrack = audios.find(a => !a.isDry) || audios[0];
  const dryTrack = audios.find(a => a.isDry);
  const hasDryWetAB = Boolean(wetTrack && dryTrack && audios.length === 2);

  let mode = 'wet'; // 'wet' | 'dry'
  let trackIdx = 0;
  let playing = false;

  const wetEl = new Audio();
  wetEl.preload = 'none';
  const dryEl = hasDryWetAB ? new Audio() : null;
  if (dryEl) dryEl.preload = 'none';

  const getCurrentAudio = () => (hasDryWetAB && mode === 'dry' ? dryEl : wetEl);
  const getCurrentTrack = () => (hasDryWetAB ? (mode === 'dry' ? dryTrack : wetTrack) : audios[trackIdx]);

  const wrap = document.createElement('div');
  wrap.className = 'ab-player';
  wrap.style.setProperty('--module', plugin.color);

  const top = document.createElement('div');
  top.className = 'ab-top';

  const labelEl = document.createElement('div');
  labelEl.className = 'ab-label';
  labelEl.textContent = getCurrentTrack().label;
  top.appendChild(labelEl);

  let wetBtn, dryBtn;
  if (hasDryWetAB) {
    const sw = document.createElement('div');
    sw.className = 'ab-switch';
    sw.setAttribute('role', 'group');
    sw.setAttribute('aria-label', 'Compare wet and dry audio');

    wetBtn = document.createElement('button');
    wetBtn.type = 'button';
    wetBtn.textContent = 'WET · FX';
    wetBtn.setAttribute('aria-pressed', 'true');

    dryBtn = document.createElement('button');
    dryBtn.type = 'button';
    dryBtn.textContent = 'DRY · INPUT';
    dryBtn.setAttribute('aria-pressed', 'false');

    sw.append(wetBtn, dryBtn);
    top.appendChild(sw);
  }
  wrap.appendChild(top);

  // Track selector pills for multi-demo instruments (Atlas, Bass, Pulse)
  const pillButtons = [];
  if (!hasDryWetAB && audios.length > 1) {
    const pills = document.createElement('div');
    pills.className = 'ab-track-pills';
    audios.forEach((tr, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ab-track-pill';
      b.textContent = tr.label.split('—')[0].trim();
      b.setAttribute('aria-pressed', String(idx === 0));
      b.addEventListener('click', () => {
        if (idx === trackIdx) return;
        const wasPlaying = playing;
        stopSelf();
        trackIdx = idx;
        pillButtons.forEach((pb, i) => pb.setAttribute('aria-pressed', String(i === idx)));
        labelEl.textContent = audios[idx].label;
        wetEl.src = audios[idx].src;
        wetEl.dataset.src = audios[idx].src;
        resetVisuals();
        if (wasPlaying) startPlayback();
      });
      pillButtons.push(b);
      pills.appendChild(b);
    });
    wrap.appendChild(pills);
  }

  const transport = document.createElement('div');
  transport.className = 'ab-transport';

  const playBtn = document.createElement('button');
  playBtn.type = 'button';
  playBtn.className = 'ab-play-btn';
  playBtn.setAttribute('aria-label', `Play ${plugin.shortName} demo`);
  playBtn.textContent = '▶';

  const scrubWrap = document.createElement('div');
  scrubWrap.className = 'ab-scrub-wrap';

  const bars = document.createElement('div');
  bars.className = 'ab-bars';
  bars.setAttribute('aria-hidden', 'true');
  const barEls = seededBars(plugin.slug).map(h => {
    const s = document.createElement('span');
    s.style.height = `${h}%`;
    bars.appendChild(s);
    return s;
  });

  const range = document.createElement('input');
  range.type = 'range';
  range.className = 'ab-range';
  range.min = '0';
  range.max = '1000';
  range.value = '0';
  range.setAttribute('aria-label', 'Audio playback position');

  scrubWrap.append(bars, range);

  const timeEl = document.createElement('div');
  timeEl.className = 'ab-time';
  timeEl.textContent = hasDryWetAB ? 'Ready · A/B synced' : 'Ready · press play';

  transport.append(playBtn, scrubWrap, timeEl);
  wrap.appendChild(transport);

  function ensureLoaded(el, src) {
    if (el.dataset.src !== src) {
      el.src = src;
      el.dataset.src = src;
    }
  }

  function updateVisuals() {
    const cur = getCurrentAudio();
    const dur = cur.duration || 0;
    const t = cur.currentTime || 0;
    const frac = dur > 0 ? Math.min(1, t / dur) : 0;
    range.value = String(Math.round(frac * 1000));
    const lit = Math.round(frac * barEls.length);
    barEls.forEach((b, i) => b.classList.toggle('is-played', i < lit));
    if (dur > 0) {
      timeEl.textContent = `${fmtTime(t)} / ${fmtTime(dur)}`;
    }
  }

  function resetVisuals() {
    range.value = '0';
    barEls.forEach(b => b.classList.remove('is-played'));
    timeEl.textContent = hasDryWetAB ? 'Ready · A/B synced' : 'Ready · press play';
  }

  function stopSelf() {
    playing = false;
    wetEl.pause();
    if (dryEl) dryEl.pause();
    playBtn.textContent = '▶';
    playBtn.setAttribute('aria-label', `Play ${plugin.shortName} demo`);
    clearAudioStopper(stopSelf);
  }

  function startPlayback() {
    registerAudioStopper(stopSelf);
    const tr = getCurrentTrack();
    const cur = getCurrentAudio();
    ensureLoaded(cur, tr.src);
    if (hasDryWetAB) {
      // Preload the sibling so A/B switch is instantaneous
      ensureLoaded(mode === 'wet' ? dryEl : wetEl, mode === 'wet' ? dryTrack.src : wetTrack.src);
    }
    playing = true;
    playBtn.textContent = '❚❚';
    playBtn.setAttribute('aria-label', `Pause ${plugin.shortName} demo`);
    cur.play().catch(() => stopSelf());
  }

  playBtn.addEventListener('click', () => {
    if (playing) {
      stopSelf();
    } else {
      startPlayback();
    }
  });

  if (hasDryWetAB) {
    const switchMode = (nextMode) => {
      if (nextMode === mode) return;
      const prevEl = getCurrentAudio();
      const prevTime = prevEl.currentTime || 0;
      const wasPlaying = playing;

      prevEl.pause();
      mode = nextMode;
      wetBtn.setAttribute('aria-pressed', String(mode === 'wet'));
      dryBtn.setAttribute('aria-pressed', String(mode === 'dry'));
      labelEl.textContent = getCurrentTrack().label;

      const nextEl = getCurrentAudio();
      ensureLoaded(nextEl, getCurrentTrack().src);

      const syncAndPlay = () => {
        if (Number.isFinite(nextEl.duration) && prevTime < nextEl.duration) {
          nextEl.currentTime = prevTime;
        }
        updateVisuals();
        if (wasPlaying) {
          nextEl.play().catch(() => stopSelf());
        }
      };

      if (nextEl.readyState >= 1) {
        syncAndPlay();
      } else {
        nextEl.addEventListener('loadedmetadata', syncAndPlay, { once: true });
        nextEl.load();
      }
    };

    wetBtn.addEventListener('click', () => switchMode('wet'));
    dryBtn.addEventListener('click', () => switchMode('dry'));
  }

  const seekToFrac = (frac) => {
    const cur = getCurrentAudio();
    ensureLoaded(cur, getCurrentTrack().src);
    const apply = () => {
      if (Number.isFinite(cur.duration) && cur.duration > 0) {
        cur.currentTime = frac * cur.duration;
        updateVisuals();
      }
    };
    if (cur.readyState >= 1) {
      apply();
    } else {
      cur.addEventListener('loadedmetadata', apply, { once: true });
      cur.load();
    }
  };

  range.addEventListener('input', () => seekToFrac(Number(range.value) / 1000));
  bars.addEventListener('click', (e) => {
    const rect = bars.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekToFrac(frac);
  });

  [wetEl, dryEl].filter(Boolean).forEach(el => {
    el.addEventListener('timeupdate', () => {
      if (el === getCurrentAudio()) updateVisuals();
    });
    el.addEventListener('loadedmetadata', () => {
      if (el === getCurrentAudio()) updateVisuals();
    });
    el.addEventListener('ended', () => {
      if (el === getCurrentAudio()) {
        stopSelf();
        el.currentTime = 0;
        updateVisuals();
      }
    });
  });

  return { element: wrap, stop: stopSelf };
}
