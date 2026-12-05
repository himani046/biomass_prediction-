/**
 * CarbonFusion AI — Hero Section with Interactive 3D Earth & Satellite Mission View
 */

export function renderHero(container, state) {
  const html = `
    <section id="hero" class="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden">
      
      <!-- Subtle Atmospheric Ambient Glow Orbs -->
      <div class="glow-effect-bg w-[550px] h-[550px] bg-carbon-600/15 top-10 -left-40"></div>
      <div class="glow-effect-bg w-[650px] h-[650px] bg-carbon-400/15 top-40 right-[-10%]"></div>
      <div class="glow-effect-bg w-[400px] h-[400px] bg-satellite-cyan/10 bottom-10 left-1/3"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <!-- Left Column: Value Proposition & CTAs (7 Cols on desktop) -->
          <div class="lg:col-span-7 flex flex-col justify-center text-left hero-reveal-target">
            
            <!-- Sensor & Tech Badge -->
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-carbon-500/30 bg-carbon-850/60 backdrop-blur-md w-max mb-6 shadow-glow-sm">
              <span class="w-2.5 h-2.5 rounded-full bg-carbon-400 animate-pulse"></span>
              <span class="text-xs font-mono font-medium tracking-wide text-carbon-200">
                NASA GEDI LiDAR <span class="text-carbon-400">+</span> Sentinel-2 MSI <span class="text-carbon-400">+</span> Conformal AI
              </span>
            </div>

            <!-- Primary Headline -->
            <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-6">
              <span class="block text-white dark:text-white light:text-carbon-950">Understand Forests.</span>
              <span class="gradient-text-emerald block">Quantify Carbon.</span>
              <span class="gradient-text-teal block">Predict with Confidence.</span>
            </h1>

            <!-- Platform Subtitle -->
            <p class="text-base sm:text-lg text-emerald-100/90 dark:text-emerald-100/90 light:text-carbon-800 leading-relaxed max-w-2xl mb-8 font-light">
              <strong class="font-semibold text-carbon-200 dark:text-carbon-200 light:text-carbon-900">CarbonFusion AI</strong> fuses spaceborne NASA GEDI LiDAR structure and Copernicus Sentinel-2 multispectral imagery into uncertainty-aware forest biomass intelligence — evaluated with spatially held-out validation.
            </p>

            <!-- Primary CTAs -->
            <div class="flex flex-wrap items-center gap-3 sm:gap-4 mb-10">
              <a href="#forest-intelligence" class="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-carbon-950 bg-gradient-to-r from-carbon-300 via-carbon-200 to-carbon-100 hover:from-white hover:to-carbon-300 shadow-glow hover:shadow-glow-lg transition-all duration-300 transform hover:-translate-y-0.5">
                <svg class="w-5 h-5 text-carbon-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A2 2 0 012 15.488V5.512a2 2 0 011.553-1.956L9 2l6 3 5.447-1.724A2 2 0 0122 5.236v9.976a2 2 0 01-1.553 1.956L15 20l-6-3z"/>
                </svg>
                <span>Forest Intelligence Map</span>
              </a>

              <a href="#carbon-passport" class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-carbon-100 dark:text-carbon-100 light:text-carbon-900 border border-carbon-500/40 bg-carbon-850/40 hover:bg-carbon-800/60 hover:border-carbon-400 backdrop-blur-md transition-all duration-300">
                <span>Carbon Passport</span>
              </a>

              <a href="#research-lab" class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-carbon-200 border border-carbon-700/60 hover:border-carbon-400 bg-carbon-900/40 hover:bg-carbon-800/60 transition-all duration-300">
                <span>Research Lab</span>
              </a>
            </div>

            <!-- Scientific Trust Bar -->
            <div class="pt-6 border-t border-carbon-700/40 flex flex-wrap items-center gap-6 text-xs text-emerald-200/80 font-mono">
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-carbon-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span>NASA GEDI L2A/L4A Standard</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-carbon-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span>Conformal Uncertainty Bounds</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-carbon-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span>Spatial Block Hold-Out</span>
              </div>
            </div>

          </div>

          <!-- Right Column: Interactive 3D Earth & Satellite Mission View (5 Cols on desktop) -->
          <div class="lg:col-span-5 relative flex flex-col items-center justify-center">
            
            <!-- 3D Earth Canvas Container -->
            <div class="relative w-full aspect-square max-w-[500px] flex items-center justify-center">
              
              <!-- Orbital Ring Ambient Glow Effect -->
              <div class="absolute inset-0 rounded-full border border-carbon-500/20 shadow-glow-lg pointer-events-none animate-pulse-subtle hero-reveal-target"></div>
              
              <!-- Three.js Canvas Root Container -->
              <div id="hero-globe-canvas" class="w-full h-full relative cursor-grab active:cursor-grabbing"></div>

              <!-- Satellite Mission View Switcher (Top Left of Globe) -->
              <div class="absolute -top-4 left-0 glass-card p-1.5 border-carbon-500/35 flex items-center gap-1 text-[10px] font-mono hero-reveal-target">
                <button type="button" data-mission="all" class="mission-focus-btn px-2 py-1 rounded bg-carbon-500 text-carbon-950 font-bold transition-colors">All Orbits</button>
                <button type="button" data-mission="gedi" class="mission-focus-btn px-2 py-1 rounded text-carbon-200 hover:text-white transition-colors">ISS GEDI</button>
                <button type="button" data-mission="sentinel" class="mission-focus-btn px-2 py-1 rounded text-satellite-cyan hover:text-white transition-colors">Sentinel-2</button>
              </div>

              <!-- Floating Live Telemetry Card (Top Right) -->
              <div class="absolute -top-4 -right-2 glass-card p-3 shadow-glow-sm border-carbon-400/30 max-w-[205px] pointer-events-none hidden sm:block hero-reveal-target">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-[10px] font-mono uppercase tracking-wider text-carbon-300 font-semibold">Demo Telemetry</span>
                  <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                </div>
                <div class="text-xs font-bold text-white mb-0.5">NASA GEDI ISS L2A</div>
                <div class="text-[11px] font-mono text-carbon-200">RH98: 42.1m • Sens: 0.995</div>
              </div>

              <!-- Floating Uncertainty Bounds Card (Bottom Left) -->
              <div class="absolute bottom-12 -left-2 glass-card p-3 shadow-glow-sm border-carbon-400/30 max-w-[230px] pointer-events-none hidden sm:block hero-reveal-target">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-[10px] font-mono uppercase tracking-wider text-satellite-cyan font-semibold">90% Interval (Demo)</span>
                </div>
                <div class="text-xs font-bold text-white mb-0.5">345.8 Mg/ha AGBD</div>
                <div class="text-[11px] font-mono text-carbon-200">CI: [318.5 – 373.1 Mg/ha]</div>
              </div>

              <!-- Interactive Hint Indicator + Replay Intro -->
              <div class="absolute -bottom-3 inset-x-0 mx-auto w-max flex items-center gap-2 hero-reveal-target">
                <div class="px-3 py-1 rounded-full bg-carbon-900/80 border border-carbon-600/40 text-[10px] font-mono text-carbon-300 flex items-center gap-1.5 shadow-sm pointer-events-none">
                  <svg class="w-3.5 h-3.5 text-carbon-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/>
                  </svg>
                  <span>Drag 3D Earth • Hover Biomes</span>
                </div>
                <button id="hero-replay-intro-btn"
                        type="button"
                        title="Replay 3D Space-to-Earth Intro"
                        class="px-2.5 py-1 rounded-full bg-carbon-900/85 hover:bg-carbon-700/85 border border-carbon-500/40 hover:border-carbon-300 text-[10px] font-mono text-carbon-200 hover:text-white flex items-center gap-1 shadow-sm transition-colors cursor-pointer">
                  <svg class="w-3 h-3 text-carbon-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                  </svg>
                  <span>Replay Intro</span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  `;

  container.innerHTML = html;

  // Bind Satellite Mission View Switcher
  const missionBtns = container.querySelectorAll('.mission-focus-btn');
  missionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mission');
      missionBtns.forEach(b => {
        const isActive = b.getAttribute('data-mission') === mode;
        b.className = `mission-focus-btn px-2 py-1 rounded transition-colors ${
          isActive
            ? 'bg-carbon-500 text-carbon-950 font-bold'
            : 'text-carbon-200 hover:text-white'
        }`;
      });
      if (window.carbonApp && window.carbonApp.threeGlobe) {
        window.carbonApp.threeGlobe.setMissionFocus(mode);
      }
    });
  });
}
