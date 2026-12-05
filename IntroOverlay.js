/**
 * CarbonFusion AI — Fast Cinematic Space-to-Earth Intro HUD Overlay
 * Matches the 5-scene 10-second trajectory:
 *  0–2s  : Deep Space to Earth
 *  2–3s  : GEDI Laser Signal
 *  3–6s  : Travel Across Multiple Forests
 *  6–8s  : Complete Earth Reveal
 *  8–10s : Transition into Existing Homepage
 */

export const INTRO_SCENES = [
  {
    id: 1,
    start: 0.0,
    end: 2.0,
    code: '01 // DEEP SPACE TO EARTH',
    title: 'Orbital Approach',
    subtitle: 'Accelerating from deep space toward the International Space Station and NASA’s GEDI LiDAR instrument.'
  },
  {
    id: 2,
    start: 2.0,
    end: 3.0,
    code: '02 // GEDI LASER SIGNAL',
    title: 'Active Canopy Measurement',
    subtitle: '1064 nm green laser pulses travel down to forest canopies and return structural waveform reflections.'
  },
  {
    id: 3,
    start: 3.0,
    end: 6.0,
    code: '03 // GLOBAL FOREST NETWORK',
    title: 'Connecting Planetary Forests',
    subtitle: 'Following GEDI data paths and Sentinel-2 optical swaths across Amazon, Congo, Western Ghats, and Pacific NW.'
  },
  {
    id: 4,
    start: 6.0,
    end: 8.0,
    code: '04 // COMPLETE EARTH REVEAL',
    title: 'Planetary Carbon Intelligence',
    subtitle: 'Integrating connected forest observations, orbital tracks, and emerald atmosphere across the globe.'
  },
  {
    id: 5,
    start: 8.0,
    end: 10.0,
    code: '05 // CARBONFUSION AI',
    title: 'Predict with Confidence',
    subtitle: 'Transitioning seamlessly into uncertainty-aware forest biomass and carbon intelligence.'
  }
];

export class IntroOverlay {
  constructor(options = {}) {
    this.onSkip = options.onSkip || (() => {});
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

    this.mount();
  }

  mount() {
    const existing = document.getElementById('intro-overlay-root');
    if (existing) existing.remove();

    const wrapper = document.createElement('div');
    wrapper.id = 'intro-overlay-root';
    wrapper.className = 'fixed inset-0 z-[70] pointer-events-auto select-none overflow-hidden';
    wrapper.innerHTML = `
      <!-- Deep-Space Dark Teal Backdrop (fades smoothly during Scene 5) -->
      <div id="intro-space-backdrop"
           class="absolute inset-0 transition-opacity duration-700 ease-out"
           style="background: radial-gradient(circle at 50% 48%, #071F20 0%, #041213 55%, #020809 100%);">
      </div>

      <!-- Shared WebGL Canvas Host -->
      <div id="intro-webgl-host" class="absolute inset-0 w-full h-full"></div>

      <!-- Subtle Speed-Driven Radial Motion Vignette (cinematic, non-excessive) -->
      <div id="intro-motion-vignette"
           class="absolute inset-0 pointer-events-none"
           style="opacity: 0; background: radial-gradient(circle at center, transparent 48%, rgba(7, 31, 32, 0.35) 78%, rgba(21, 152, 117, 0.16) 100%);">
      </div>

      <!-- Documentary HUD Layer -->
      <div id="intro-hud-layer" class="absolute inset-0 pointer-events-none flex flex-col justify-between p-5 sm:p-8 lg:p-10 transition-opacity duration-500 ease-out">
        
        <!-- Top Bar -->
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#071F20]/75 backdrop-blur-md border border-[#159875]/35 shadow-[0_0_24px_rgba(21,152,117,0.22)]">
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

          <div class="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#071F20]/75 backdrop-blur-md border border-[#10483B]/80 text-[11px] font-mono text-[#B5F0D7]">
            <span class="w-2 h-2 rounded-full bg-[#64CBA5] animate-pulse"></span>
            <span id="intro-timecode">T+ 00.0s / 10.0s</span>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="flex flex-col gap-4">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            
            <!-- Scene Narrative Card -->
            <div class="max-w-xl px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl bg-[#071F20]/78 backdrop-blur-md border border-[#159875]/35 shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all duration-300">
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

            <!-- Skip Intro Button -->
            <div class="pointer-events-auto flex items-center justify-end gap-3 shrink-0">
              <button id="intro-skip-btn"
                      type="button"
                      aria-label="Skip opening animation"
                      class="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-medium text-[#B5F0D7] bg-[#071F20]/85 hover:bg-[#10483B]/95 border border-[#64CBA5]/40 hover:border-[#64CBA5] backdrop-blur-md shadow-[0_0_20px_rgba(7,31,32,0.75)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#64CBA5]">
                <span>Skip Intro</span>
                <svg class="w-3.5 h-3.5 text-[#64CBA5] transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"/>
                </svg>
              </button>
            </div>

          </div>

          <!-- Progress Timeline -->
          <div class="w-full flex items-center gap-2">
            <div class="flex-1 h-1 rounded-full bg-[#10483B]/55 overflow-hidden backdrop-blur-sm">
              <div id="intro-progress-fill"
                   class="h-full rounded-full bg-gradient-to-r from-[#159875] via-[#64CBA5] to-[#B5F0D7]"
                   style="width: 0%; transition: none;">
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
      skipBtn.addEventListener('click', () => this.onSkip());
    }
  }

  getWebGLHost() {
    return this.webglHost;
  }

  update(elapsedSeconds, totalDuration = 10.0, speedFactor = 0) {
    if (this.isDestroyed || !this.root) return;

    const clamped = Math.max(0, Math.min(totalDuration, elapsedSeconds));
    const pct = (clamped / totalDuration) * 100;

    if (this.progressBarEl) {
      this.progressBarEl.style.width = `${pct.toFixed(2)}%`;
    }

    if (this.timerEl) {
      this.timerEl.textContent = `T+ ${clamped.toFixed(1).padStart(4, '0')}s / ${totalDuration.toFixed(1)}s`;
    }

    // Subtle speed-sensitive radial motion blur vignette
    if (this.motionVignetteEl) {
      const vigOpacity = clamped >= 8.0
        ? Math.max(0, (1 - (clamped - 8.0) / 1.2) * 0.45)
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

    // In Scene 5 (8.0s -> 10.0s), smoothly fade out HUD and deep-space backdrop
    if (clamped >= 8.0) {
      const fadeT = Math.min(1, (clamped - 8.0) / 1.1);
      const hudOpacity = Math.max(0, 1 - fadeT * 1.2);
      const bgOpacity = Math.max(0, 1 - Math.max(0, (clamped - 8.1) / 1.4));

      if (this.hudEl) this.hudEl.style.opacity = hudOpacity.toFixed(3);
      if (this.backdropEl) this.backdropEl.style.opacity = bgOpacity.toFixed(3);
      if (clamped >= 8.7) {
        this.root.style.pointerEvents = 'none';
      }
    }
  }

  destroy() {
    if (this.isDestroyed) return;
    this.isDestroyed = true;
    if (this.root && this.root.parentNode) {
      this.root.parentNode.removeChild(this.root);
    }
    this.root = null;
  }
}
