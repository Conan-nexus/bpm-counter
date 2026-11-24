/**
 * BPM Counter — Tap Tempo
 * Vanilla JS — No dependencies
 */

(function () {
  'use strict';

  // === State ===
  const taps = [];            // timestamps in ms
  const intervals = [];       // intervals in ms
  const MAX_HISTORY = 8;
  const MIN_INTERVAL_MS = 100; // ignore taps faster than 100ms (false-touch filter)
  const MAX_INTERVAL_MS = 3000; // ignore taps slower than 3s (reset detection)
  const HISTORY_WEIGHT = 5;   // number of intervals for weighted average

  // DOM refs
  let bpmDisplay, tapBtn, resetBtn, tapCount, genreEl;
  let historyList, intervalChart;
  let statAvg, statMin, statMax;
  let metronomeLed;
  let metronomeInterval = null;

  // === Genre Mapping ===
  const GENRES = [
    { min: 60,  max: 80,  name: 'Ballad' },
    { min: 80,  max: 100, name: 'Pop' },
    { min: 100, max: 120, name: 'Rock' },
    { min: 120, max: 140, name: 'House' },
    { min: 140, max: 160, name: 'Drum & Bass' },
    { min: 160, max: 200, name: 'Hardcore' },
  ];

  function getGenre(bpm) {
    if (!bpm || bpm < 60) return null;
    // Allow fuzzy matches — if bpm is between genres, pick closest
    let closest = null;
    let closestDiff = Infinity;
    for (const g of GENRES) {
      if (bpm >= g.min && bpm <= g.max) return g;
      const mid = (g.min + g.max) / 2;
      const diff = Math.abs(bpm - mid);
      if (diff < closestDiff) {
        closestDiff = diff;
        closest = g;
      }
    }
    // Only show closest if within 20% of the range
    return closestDiff <= ((closest.max - closest.min) * 0.6) ? closest : null;
  }

  // === BPM Calculation ===
  function calcBPM() {
    if (intervals.length < 2) return 0;

    // Weighted average: give more weight to recent intervals
    const n = Math.min(intervals.length, HISTORY_WEIGHT);
    const recent = intervals.slice(-n);
    let totalWeight = 0;
    let weightedSum = 0;

    for (let i = 0; i < recent.length; i++) {
      const w = i + 1; // linear weight: 1, 2, 3, ...
      weightedSum += recent[i] * w;
      totalWeight += w;
    }

    const avgInterval = weightedSum / totalWeight;
    const bpm = 60000 / avgInterval;
    return Math.round(bpm);
  }

  function calcStats() {
    if (intervals.length < 2) {
      return { avg: 0, min: 0, max: 0 };
    }
    const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
    return {
      avg: Math.round(60000 / avg),
      min: Math.round(60000 / Math.max(...intervals)),
      max: Math.round(60000 / Math.min(...intervals)),
    };
  }

  // === Tap Logic ===
  function handleTap() {
    const now = performance.now();

    if (taps.length > 0) {
      const diff = now - taps[taps.length - 1];
      if (diff < MIN_INTERVAL_MS) return;          // too fast — ignore
      if (diff > MAX_INTERVAL_MS) {                 // too slow — reset
        resetState(false);
        return handleTap();
      }
      intervals.push(diff);
    }

    taps.push(now);

    // Trim history
    while (taps.length > MAX_HISTORY + 1) taps.shift();
    while (intervals.length > MAX_HISTORY) intervals.shift();

    updateUI();
    animateButton();
    restartMetronome();
  }

  function resetState(updateUIafter = true) {
    taps.length = 0;
    intervals.length = 0;
    stopMetronome();
    if (updateUIafter) updateUI();
  }

  // === UI Update ===
  function updateUI() {
    const bpm = calcBPM();

    // BPM display
    if (bpmDisplay) {
      bpmDisplay.textContent = bpm > 0 ? bpm : '—';
      bpmDisplay.classList.remove('pulse');
      if (bpm > 0) {
        void bpmDisplay.offsetWidth; // force reflow
        bpmDisplay.classList.add('pulse');
      }
    }

    // Tap count
    if (tapCount) {
      tapCount.textContent = `${taps.length} tap${taps.length !== 1 ? 's' : ''}`;
    }

    // Genre suggestion
    if (genreEl) {
      const genre = getGenre(bpm);
      if (genre) {
        genreEl.innerHTML =
          `<span class="genre-label">Genre:</span>
           <span class="genre-name">${genre.name}</span>
           <span class="genre-range">(${genre.min}–${genre.max} BPM)</span>`;
      } else if (bpm > 0) {
        genreEl.innerHTML =
          `<span class="genre-label">Genre:</span>
           <span class="genre-name" style="color:var(--text-muted);">—</span>`;
      } else {
        genreEl.innerHTML =
          `<span class="genre-label">Start tapping to detect the genre</span>`;
      }
    }

    // Stats
    const stats = calcStats();
    if (statAvg) statAvg.textContent = stats.avg > 0 ? stats.avg : '—';
    if (statMin) statMin.textContent = stats.min > 0 ? stats.min : '—';
    if (statMax) statMax.textContent = stats.max > 0 ? stats.max : '—';

    // History
    renderHistory();
    renderChart();
  }

  function renderHistory() {
    if (!historyList) return;
    historyList.innerHTML = '';

    if (intervals.length === 0) {
      historyList.innerHTML = '<span style="color:var(--text-muted);font-size:0.85rem;">No taps yet</span>';
      return;
    }

    const display = intervals.slice(-MAX_HISTORY);
    for (let i = 0; i < display.length; i++) {
      const ms = display[i];
      const bpm = Math.round(60000 / ms);
      const item = document.createElement('div');
      item.className = 'history-item';
      item.innerHTML = `
        <div class="h-tap">#${i + 1}</div>
        <div class="h-ms">${ms.toFixed(0)} ms</div>
        <div class="h-bpm">${bpm} BPM</div>
      `;
      historyList.appendChild(item);
    }
  }

  function renderChart() {
    if (!intervalChart) return;
    intervalChart.innerHTML = '';

    if (intervals.length < 2) return;

    const display = intervals.slice(-MAX_HISTORY);
    const maxInterval = Math.max(...display, 1);

    for (const ms of display) {
      const bar = document.createElement('div');
      bar.className = 'bar';
      const pct = (ms / maxInterval) * 100;
      bar.style.height = `${Math.max(pct, 3)}%`;
      bar.title = `${ms.toFixed(0)} ms`;
      intervalChart.appendChild(bar);
    }
  }

  function animateButton() {
    if (!tapBtn) return;
    tapBtn.classList.add('tapped');
    setTimeout(() => tapBtn.classList.remove('tapped'), 150);
  }

  // === Metronome LED ===
  function restartMetronome() {
    stopMetronome();
    const bpm = calcBPM();
    if (bpm < 20 || bpm > 300) return;

    const intervalMs = 60000 / bpm;

    // Flash immediately on tap
    if (metronomeLed) {
      metronomeLed.classList.add('flash');
      setTimeout(() => {
        if (metronomeLed) metronomeLed.classList.remove('flash');
      }, intervalMs * 0.4);
    }

    metronomeInterval = setInterval(() => {
      if (!metronomeLed) return;
      metronomeLed.classList.add('flash');
      setTimeout(() => {
        if (metronomeLed) metronomeLed.classList.remove('flash');
      }, intervalMs * 0.4);
    }, intervalMs);
  }

  function stopMetronome() {
    if (metronomeInterval) {
      clearInterval(metronomeInterval);
      metronomeInterval = null;
    }
    if (metronomeLed) metronomeLed.classList.remove('flash');
  }

  // === Keyboard Shortcut ===
  function onKeyDown(e) {
    if (e.code === 'Space' || e.key === ' ') {
      e.preventDefault();
      handleTap();
    }
  }

  // === Init ===
  function init() {
    bpmDisplay = document.getElementById('bpmValue');
    tapBtn = document.getElementById('tapButton');
    resetBtn = document.getElementById('resetButton');
    tapCount = document.getElementById('tapCount');
    genreEl = document.getElementById('genreDisplay');
    historyList = document.getElementById('historyList');
    intervalChart = document.getElementById('historyBars');
    metronomeLed = document.getElementById('metronomeLed');
    statAvg = document.getElementById('avgBpm');
    statMin = document.getElementById('minBpm');
    statMax = document.getElementById('maxBpm');

    if (tapBtn) {
      tapBtn.addEventListener('click', handleTap);
      tapBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // prevent double-firing on mobile
        handleTap();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => resetState(true));
    }

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('touchstart', onTouchStart, { passive: false });

    // Initial render
    updateUI();
  }

  // Start on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
  // === Full-screen mobile tap ===
  function onTouchStart(e) {
    const tag = e.target.tagName;
    if (tag === 'BUTTON' || tag === 'A' || tag === 'SELECT' || tag === 'INPUT') return;
    if (e.target.closest('.lang-switcher')) return;
    if (e.target.closest('.footer-links') || e.target.closest('.cross-links')) return;
    e.preventDefault();
    handleTap();
  }
