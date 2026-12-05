/**
 * CarbonFusion AI — Dedicated CinematicIntro Component
 *
 * Plays an automatic ~9.5s Space-to-Earth 3D journey on a visitor's first visit,
 * hides the homepage until Scene 5 reveal / Skip Intro, persists completion or
 * skip state in localStorage, and transitions continuously into the existing
 * homepage hero globe on the right side.
 */

import { ThreeGlobe } from './ThreeGlobe.js';

export const INTRO_STORAGE_KEY = 'carbonFusionIntroPlayed';

export const INTRO_SCENES = [
  {
    id: 1,
    start: 0.0,
    end: 1.9,
    code: '01 // DEEP SPACE TO EARTH',
    title: 'Orbital Approach',
    subtitle: 'Accelerating from deep space toward the International Space Station and NASA’s GEDI LiDAR instrument.'
  },
  {
    id: 2,
    start: 1.9,
    end: 2.9,
    code: '02 // GEDI LASER SIGNAL',
    title: 'Active Canopy Ranging',
    subtitle: '1064 nm green laser pulses reach forest canopies and return structural waveform signals.'
  },
  {
    id: 3,
    start: 2.9,
    end: 5.8,
    code: '03 // GLOBAL FOREST NETWORK',
    title: 'Connecting Planetary Forests',
    subtitle: 'Following GEDI data paths and Sentinel-2 optical overlays across Amazon, Congo, Western Ghats, and Pacific NW.'
  },
  {
    id: 4,
    start: 5.8,
    end: 7.7,
    code: '04 // COMPLETE EARTH REVEAL',
    title: 'Planetary Carbon Intelligence',
    subtitle: 'Connecting global forest observations, orbital tracks, and emerald atmosphere across the full 3D Earth.'
  },
  {
    id: 5,
    start: 7.7,
    end: 9.5,
    code: '05 // CARBONFUSION AI',
    title: 'Predict with Confidence',
    subtitle: 'Entering uncertainty-aware forest biomass and carbon intelligence.'
  }
];

export class CinematicIntro {
  constructor(options = {}) {
    this.onRevealHomepage = options.onRevealHomepage || (() => {});
    this.onComplete = options.onComplete || (() => {});
    this.onBiomeSelect = options.onBiomeSelect || (() => {});

    this.root = null;
    this.webglHost = null;
    this.backdropEl = null;
    this.motionVignetteEl = null;
    this.hudEl = null;
    this.sceneCodeEl = null;
    this.sceneTitleEl = null;
    this.sceneSubtitleEl = null;
    this.progressBarEl = null;
    this.timerEl = null;
    this.sceneDots = [];
    this.currentSceneId = -1;
    this.isDestroyed = false;
    this.threeGlobe = null;
  }

  /**
   * Determines whether the intro should play automatically in the current browsing session.
   * Uses sessionStorage so every new tab/session sees the intro once, while internal
   * navigation and page re-renders never replay it.
   */
  static shouldPlay(forceTesting = false) {
    if (forceTesting) return true;
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('intro') === '1') return true;
      return sessionStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  }

  static prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch {
      return false;
    }
  }

  static markSeen() {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
  }

  static resetSeen() {
    try {
      sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  mountUI() {
    const existing = document.getElementById('cinematic-intro-root');
    if (existing) existing.remove();

    this.isDestroyed = false;
    this.currentSceneId = -1;

    const wrapper = document.createElement('div');
    wrapper.id = 'cinematic-intro-root';
    wrapper.setAttribute('role', 'dialog');
    wrapper.setAttribute('aria-label', 'CarbonFusion AI Cinematic 3D Introduction');
    wrapper.style.cssText = 'position:fixed;inset:0;z-index:9999;overflow:hidden;user-select:none;pointer-events:auto;';
    wrapper.innerHTML = `
      <!-- Deep-Space Dark Teal Backdrop (#071F20 -> #020809) -->
      <div id="intro-space-backdrop"
           style="position:absolute;inset:0;background:radial-gradient(circle at 50% 48%, #071F20 0%, #041213 55%, #020809 100%);transition:opacity 0.65s ease-out;">
      </div>

      <!-- Shared WebGL Canvas Host -->
      <div id="intro-webgl-host" style="position:absolute;inset:0;width:100%;height:100%;"></div>

      <!-- Subtle Speed-Driven Radial Motion Blur Vignette -->
      <div id="intro-motion-vignette"
           style="position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(circle at center, transparent 48%, rgba(7,31,32,0.36) 78%, rgba(21,152,117,0.18) 100%);">
      </div>

      <!-- Documentary HUD Overlay -->
      <div id="intro-hud-layer"
           class="absolute inset-0 pointer-events-none flex flex-col justify-between p-5 sm:p-8 lg:p-10 transition-opacity duration-500 ease-out">
        
        <!-- Top Brand Badge & Timecode -->
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#071F20]/80 backdrop-blur-md border border-[#159875]/40 shadow-[0_0_24px_rgba(21,152,117,0.22)]">
            <div class="w-7 h-7 rounded-lg bg-gradient-to-br from-[#159875] to-[#10483B] p-0.5 flex items-center justify-center">
              <svg class="w-4 h-4 text-[#B5F0D7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#64CBA5"/>
                <path d="M2 17l10 5 10-5" stroke="#159875"/>
                <path d="M2 12l10 5 10-5" stroke="#38BDF8"/>
              </svg>
            </div>
            <div class="flex flex-col">
              <span class="font-display font-bold text-xs sm:text-sm tracking-wider text-white">
                CARBON<span class="text-[#64CBA5]">FUSION</span> AI
              </span>
              <span class="text-[9px] font-mono tracking-widest uppercase text-[#64CBA5]/85">Space-to-Forest Telemetry</span>
            </div>
          </div>

          <div class="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#071F20]/80 backdrop-blur-md border border-[#10483B]/80 text-[11px] font-mono text-[#B5F0D7]">
            <span class="w-2 h-2 rounded-full bg-[#64CBA5] animate-pulse"></span>
            <span id="intro-timecode">T+ 00.0s / 09.5s</span>
          </div>
        </div>

        <!-- Bottom Narrative Caption, Progress & Skip Intro Button -->
        <div class="flex flex-col gap-4">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            
            <div class="max-w-xl px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl bg-[#071F20]/80 backdrop-blur-md border border-[#159875]/35 shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all duration-300">
              <div class="flex items-center gap-2 mb-1">
                <span class="w-2 h-2 rounded-full bg-[#64CBA5]"></span>
                <span id="intro-scene-code" class="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-[#64CBA5] font-semibold">
                  01 // DEEP SPACE TO EARTH
                </span>
              </div>
              <h2 id="intro-scene-title" class="font-display text-lg sm:text-xl font-bold text-white tracking-tight mb-1">
                Orbital Approach
              </h2>
              <p id="intro-scene-subtitle" class="text-xs sm:text-sm text-[#B5F0D7]/85 font-light leading-relaxed">
                Accelerating from deep space toward the International Space Station and NASA’s GEDI LiDAR instrument.
              </p>
            </div>

            <div class="pointer-events-auto flex items-center justify-end gap-3 shrink-0">
              <button id="intro-skip-btn"
                      type="button"
                      aria-label="Skip opening animation"
                      class="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-medium text-[#B5F0D7] bg-[#071F20]/90 hover:bg-[#10483B] border border-[#64CBA5]/45 hover:border-[#64CBA5] backdrop-blur-md shadow-[0_0_20px_rgba(7,31,32,0.8)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#64CBA5] cursor-pointer">
                <span>Skip Intro</span>
                <svg class="w-3.5 h-3.5 text-[#64CBA5] transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"/>
                </svg>
              </button>
            </div>

          </div>

          <div class="w-full flex items-center gap-2">
            <div class="flex-1 h-1 rounded-full bg-[#10483B]/55 overflow-hidden">
              <div id="intro-progress-fill"
                   class="h-full rounded-full bg-gradient-to-r from-[#159875] via-[#64CBA5] to-[#B5F0D7]"
                   style="width:0%;">
              </div>
            </div>
            <div class="hidden sm:flex items-center gap-1.5">
              ${INTRO_SCENES.map(s => `
                <span data-scene-dot="${s.id}" class="w-1.5 h-1.5 rounded-full bg-[#10483B] transition-all duration-300"></span>
              `).join('')}
            </div>
          </div>
        </div>

      </div>
    `;

    document.body.appendChild(wrapper);

    this.root = wrapper;
    this.webglHost = wrapper.querySelector('#intro-webgl-host');
    this.backdropEl = wrapper.querySelector('#intro-space-backdrop');
    this.motionVignetteEl = wrapper.querySelector('#intro-motion-vignette');
    this.hudEl = wrapper.querySelector('#intro-hud-layer');
    this.sceneCodeEl = wrapper.querySelector('#intro-scene-code');
    this.sceneTitleEl = wrapper.querySelector('#intro-scene-title');
    this.sceneSubtitleEl = wrapper.querySelector('#intro-scene-subtitle');
    this.progressBarEl = wrapper.querySelector('#intro-progress-fill');
    this.timerEl = wrapper.querySelector('#intro-timecode');
    this.sceneDots = Array.from(wrapper.querySelectorAll('[data-scene-dot]'));

    const skipBtn = wrapper.querySelector('#intro-skip-btn');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => this.skip());
    }
  }

  /**
   * Starts the cinematic intro automatically on first visit (creates shared ThreeGlobe).
   */
  start(heroGlobeId = 'hero-globe-canvas') {
    window.scrollTo(0, 0);
    document.body.classList.add('intro-active');
    this.mountUI();

    if (CinematicIntro.prefersReducedMotion()) {
      // Respect reduced-motion preference with calm, minimal-motion 2D fade intro
      this.runFallbackIntro(true);
      this.threeGlobe = new ThreeGlobe(heroGlobeId, {
        autoRotate: false,
        introMode: false,
        onBiomeSelect: this.onBiomeSelect
      });
      return this.threeGlobe;
    }

    this.threeGlobe = new ThreeGlobe(heroGlobeId, {
      autoRotate: true,
      introMode: true,
      introHostId: 'intro-webgl-host',
      introOverlay: this,
      onRevealHomepage: () => this.handleRevealHomepage(),
      onIntroComplete: () => this.handleComplete(),
      onIntroFallback: () => this.runFallbackIntro(),
      onBiomeSelect: this.onBiomeSelect
    });

    return this.threeGlobe;
  }

  /**
   * Replays the intro using the existing ThreeGlobe instance (from Replay Intro button).
   */
  replay(existingGlobe) {
    if (!existingGlobe || existingGlobe.introActive) return;

    this.threeGlobe = existingGlobe;
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.body.classList.remove('intro-revealing');
    document.body.classList.add('intro-active');
    this.mountUI();

    const started = existingGlobe.startIntro({
      introHostId: 'intro-webgl-host',
      introOverlay: this,
      onRevealHomepage: () => this.handleRevealHomepage(),
      onIntroComplete: () => this.handleComplete()
    });

    if (!started) {
      this.runFallbackIntro();
    }
  }

  skip() {
    CinematicIntro.markSeen();
    if (this.threeGlobe && this.threeGlobe.introActive) {
      this.threeGlobe.skipIntro();
    } else {
      this.handleRevealHomepage();
      this.handleComplete();
    }
  }

  handleRevealHomepage() {
    document.body.classList.remove('intro-active');
    document.body.classList.add('intro-revealing');
    this.onRevealHomepage();
  }

  handleComplete() {
    CinematicIntro.markSeen();
    document.body.classList.remove('intro-active', 'intro-revealing');
    this.destroyUI();
    this.onComplete();
  }

  /**
   * Lightweight 2D Canvas Space-to-Earth intro fallback for devices without WebGL
   * or when prefers-reduced-motion is enabled.
   */
  runFallbackIntro(calmMode = false) {
    if (!this.webglHost) {
      this.handleRevealHomepage();
      this.handleComplete();
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth || 1280;
    canvas.height = window.innerHeight || 800;
    canvas.style.cssText = 'width:100%;height:100%;display:block;';
    this.webglHost.innerHTML = '';
    this.webglHost.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const total = calmMode ? 2.0 : 4.0;
    const start = performance.now();
    let skipped = false;

    const origSkip = this.skip.bind(this);
    this.skip = () => {
      skipped = true;
      CinematicIntro.markSeen();
      this.handleRevealHomepage();
      this.handleComplete();
    };

    const tick = (now) => {
      if (skipped || this.isDestroyed) return;
      const t = Math.min(total, (now - start) / 1000);
      const scaledT = (t / total) * 9.5;
      this.update(scaledT, 9.5, calmMode ? 0 : (t < 2.5 ? 0.45 : 0.1));

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const earthRadius = calmMode ? 140 : (45 + (t / total) * 135);
      const cx = calmMode ? w * 0.5 : (t < 2.8 ? w * 0.5 : w * (0.5 + ((t - 2.8) / 1.2) * 0.22));
      const cy = h * 0.5;

      const grad = ctx.createRadialGradient(cx, cy, earthRadius * 0.7, cx, cy, earthRadius * 1.4);
      grad.addColorStop(0, 'rgba(21,152,117,0.38)');
      grad.addColorStop(1, 'rgba(7,31,32,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, earthRadius * 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#071F20';
      ctx.strokeStyle = '#64CBA5';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, earthRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (t >= 3.0 && !document.body.classList.contains('intro-revealing')) {
        this.handleRevealHomepage();
      }
      if (t >= total) {
        this.skip = origSkip;
        this.handleComplete();
        return;
      }
      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }

  update(elapsedSeconds, totalDuration = 9.5, speedFactor = 0) {
    if (this.isDestroyed || !this.root) return;

    const clamped = Math.max(0, Math.min(totalDuration, elapsedSeconds));
    const pct = (clamped / totalDuration) * 100;

    if (this.progressBarEl) {
      this.progressBarEl.style.width = `${pct.toFixed(2)}%`;
    }

    if (this.timerEl) {
      this.timerEl.textContent = `T+ ${clamped.toFixed(1).padStart(4, '0')}s / ${totalDuration.toFixed(1)}s`;
    }

    if (this.motionVignetteEl) {
      const vigOpacity = clamped >= 7.7
        ? Math.max(0, (1 - (clamped - 7.7) / 1.1) * 0.45)
        : Math.min(0.65, speedFactor * 0.65);
      this.motionVignetteEl.style.opacity = vigOpacity.toFixed(3);
    }

    const activeScene = INTRO_SCENES.find(s => clamped >= s.start && clamped < s.end) || INTRO_SCENES[INTRO_SCENES.length - 1];
    if (activeScene && activeScene.id !== this.currentSceneId) {
      this.currentSceneId = activeScene.id;
      if (this.sceneCodeEl) this.sceneCodeEl.textContent = activeScene.code;
      if (this.sceneTitleEl) this.sceneTitleEl.textContent = activeScene.title;
      if (this.sceneSubtitleEl) this.sceneSubtitleEl.textContent = activeScene.subtitle;

      this.sceneDots.forEach(dot => {
        const dotId = parseInt(dot.getAttribute('data-scene-dot'), 10);
        if (dotId === activeScene.id) {
          dot.className = 'w-4 h-1.5 rounded-full bg-[#64CBA5] transition-all duration-300';
        } else if (dotId < activeScene.id) {
          dot.className = 'w-1.5 h-1.5 rounded-full bg-[#159875] transition-all duration-300';
        } else {
          dot.className = 'w-1.5 h-1.5 rounded-full bg-[#10483B] transition-all duration-300';
        }
      });
    }

    // Scene 5 (7.7s -> 9.5s): smoothly fade out HUD and deep-space backdrop
    if (clamped >= 7.7) {
      const fadeT = Math.min(1, (clamped - 7.7) / 1.15);
      const hudOpacity = Math.max(0, 1 - fadeT * 1.2);
      const bgOpacity = Math.max(0, 1 - Math.max(0, (clamped - 7.8) / 1.35));

      if (this.hudEl) this.hudEl.style.opacity = hudOpacity.toFixed(3);
      if (this.backdropEl) this.backdropEl.style.opacity = bgOpacity.toFixed(3);
      if (clamped >= 8.4) {
        this.root.style.pointerEvents = 'none';
      }
    }
  }

  destroyUI() {
    if (this.isDestroyed) return;
    this.isDestroyed = true;
    if (this.root && this.root.parentNode) {
      this.root.parentNode.removeChild(this.root);
    }
    this.root = null;
  }
}
