/**
 * CarbonFusion AI — Home Dashboard Page (#/home)
 *
 * Compact dashboard landing page containing project overview,
 * NASA GEDI + Sentinel-2 highlights, 4 demo-labeled key statistics,
 * quick-access navigation tiles, and a compact interactive 3D Earth mission view.
 */

import { BIOMES, PLATFORM_METRICS } from '../data/mockData.js';

export function renderHomeDashboard(container, state, callbacks = {}) {
  const selectedBiome = BIOMES.find(b => b.id === state.selectedBiomeId) || BIOMES[0];

  const statsList = [
    PLATFORM_METRICS.heldOutObservations,
    PLATFORM_METRICS.meanPredictedBiomass,
    PLATFORM_METRICS.internalCoverage,
    PLATFORM_METRICS.meanIntervalWidth
  ];

  const quickLinks = [
    {
      hash: '#/forest-map',
      title: 'Forest Intelligence Map',
      desc: 'Explore Sentinel-2 regions & clickable GEDI LiDAR shots',
      tag: 'Map'
    },
    {
      hash: '#/uncertainty-explorer',
      title: 'Uncertainty Explorer',
      desc: 'Interactive 6×4 spatial uncertainty grid & prediction bounds',
      tag: 'CI'
    },
    {
      hash: '#/carbon-passport',
      title: 'Carbon Passport',
      desc: 'Site coordinate dossier & downloadable PDF audit report',
      tag: 'PDF'
    },
    {
      hash: '#/explain-prediction',
      title: 'Explain My Prediction',
      desc: 'SHAP canopy height & spectral index driver weights',
      tag: 'SHAP'
    },
    {
      hash: '#/what-if-simulator',
      title: 'What-if Simulator',
      desc: 'Test canopy height, forest cover & slope sensitivity',
      tag: 'Sim'
    },
    {
      hash: '#/research-lab',
      title: 'Research Lab',
      desc: 'Spatial block hold-out validation vs naive random split',
      tag: 'Eval'
    }
  ];

  container.innerHTML = `
    <div id="home-dashboard" class="space-y-5 relative">

      <!-- Main 2-Column Compact Dashboard Hero + 3D Earth -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">

        <!-- Left Column: Overview + Stats (7 Cols) -->
        <div class="lg:col-span-7 space-y-5">

          <!-- Project Overview Card -->
          <div class="glass-panel rounded-2xl p-5 sm:p-6 border-carbon-500/30 hero-reveal-target">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/70 w-max mb-3">
              <span class="w-2 h-2 rounded-full bg-carbon-400 animate-pulse"></span>
              <span class="text-[11px] font-mono font-medium text-carbon-200">
                NASA GEDI LiDAR + Sentinel-2 MSI + Conformal Uncertainty
              </span>
            </div>

            <h2 class="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight mb-2.5 text-white">
              Uncertainty-Aware Forest Biomass &amp; <span class="gradient-text-emerald">Carbon Intelligence</span>
            </h2>

            <p class="text-sm text-emerald-100/85 leading-relaxed mb-4">
              <strong class="text-carbon-200 font-semibold">CarbonFusion AI</strong> combines quality-filtered NASA GEDI LiDAR vertical structure with Sentinel-2 multispectral imagery and spatially held-out ML evaluation to quantify Aboveground Biomass Density (AGBD) alongside calibrated prediction intervals.
            </p>

            <!-- Primary Dashboard Actions -->
            <div class="flex flex-wrap items-center gap-2.5">
              <a href="#/forest-map"
                 class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-carbon-950 bg-gradient-to-r from-carbon-300 to-carbon-100 hover:from-white hover:to-carbon-200 shadow-glow-sm transition-all">
                <svg class="w-4 h-4 text-carbon-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A2 2 0 012 15.488V5.512a2 2 0 011.553-1.956L9 2l6 3 5.447-1.724A2 2 0 0122 5.236v9.976a2 2 0 01-1.553 1.956L15 20l-6-3z"/>
                </svg>
                <span>Open Forest Map</span>
              </a>

              <a href="#/carbon-passport"
                 class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-carbon-100 border border-carbon-500/40 bg-carbon-850/60 hover:bg-carbon-800/80 hover:border-carbon-400 transition-colors">
                <span>Generate Carbon Passport</span>
              </a>

              <a href="#/ai-search"
                 class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-carbon-200 border border-carbon-700/60 bg-carbon-900/60 hover:border-carbon-400 transition-colors">
                <span>AI Forest Search</span>
              </a>
            </div>
          </div>

          <!-- Key Statistics (Demo Reference) -->
          <div class="page-non-hero-hide">
            <div class="flex items-center justify-between mb-2.5 px-0.5">
              <span class="text-[11px] font-mono uppercase tracking-widest text-carbon-400 font-semibold">
                Key Platform Telemetry
              </span>
              <span class="px-2 py-0.5 rounded-full bg-carbon-900/80 border border-carbon-700/50 text-[10px] font-mono text-carbon-300">
                Illustrative Demo Metrics
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
              ${statsList.map(stat => `
                <div class="glass-card p-3.5 rounded-xl border border-carbon-700/50 flex flex-col justify-between" title="${stat.description}">
                  <div class="flex items-center justify-between gap-1 mb-1.5">
                    <span class="text-[10px] font-mono text-carbon-400 uppercase truncate">${stat.label}</span>
                    <span class="px-1.5 py-0.5 rounded bg-carbon-500/15 text-[9px] font-mono text-carbon-300 shrink-0">${stat.status}</span>
                  </div>
                  <div class="flex items-baseline gap-1.5">
                    <span class="text-xl sm:text-2xl font-display font-bold text-white">${stat.value}</span>
                    <span class="text-[11px] font-mono text-carbon-300">${stat.unit}</span>
                  </div>
                  <div class="text-[10px] font-mono text-carbon-400 mt-1 truncate">${stat.trend}</div>
                </div>
              `).join('')}
            </div>
          </div>

        </div>

        <!-- Right Column: Compact 3D Earth & Mission Telemetry (5 Cols) -->
        <div class="lg:col-span-5">
          <div class="glass-panel rounded-2xl p-4 sm:p-5 border-carbon-500/30 relative">

            <!-- Top Controls Row inside Earth Panel -->
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2 relative z-20 hero-reveal-target">
              <div class="flex items-center gap-1 p-1 rounded-lg bg-carbon-900/85 border border-carbon-700/50 text-[10px] font-mono">
                <button type="button" data-mission="all" class="mission-focus-btn px-2 py-1 rounded bg-carbon-500 text-carbon-950 font-bold transition-colors cursor-pointer">All Orbits</button>
                <button type="button" data-mission="gedi" class="mission-focus-btn px-2 py-1 rounded text-carbon-200 hover:text-white transition-colors cursor-pointer">ISS GEDI</button>
                <button type="button" data-mission="sentinel" class="mission-focus-btn px-2 py-1 rounded text-satellite-cyan hover:text-white transition-colors cursor-pointer">Sentinel-2</button>
              </div>

              <button id="hero-replay-intro-btn"
                      type="button"
                      title="Replay 3D Space-to-Earth Intro"
                      class="px-2.5 py-1 rounded-lg bg-carbon-900/85 hover:bg-carbon-700/85 border border-carbon-500/40 hover:border-carbon-300 text-[10px] font-mono text-carbon-200 hover:text-white flex items-center gap-1 transition-colors cursor-pointer">
                <svg class="w-3 h-3 text-carbon-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                <span>Replay Intro</span>
              </button>
            </div>

            <!-- Compact 3D Earth Viewport -->
            <div class="relative w-full aspect-square max-h-[360px] max-w-[360px] mx-auto flex items-center justify-center my-1">
              <div class="absolute inset-4 rounded-full border border-carbon-500/20 shadow-glow-sm pointer-events-none hero-reveal-target"></div>
              <div id="hero-globe-canvas" class="w-full h-full relative cursor-grab active:cursor-grabbing"></div>
            </div>

            <!-- Compact Selected Site Readout Bar -->
            <div class="mt-2 pt-3 border-t border-carbon-700/40 flex flex-wrap items-center justify-between gap-2 text-xs hero-reveal-target">
              <div class="min-w-0">
                <div class="text-[10px] font-mono uppercase tracking-wider text-carbon-400">Selected Earth Target (Demo)</div>
                <div class="font-semibold text-white truncate">${selectedBiome.name}</div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-xs font-mono font-bold text-carbon-300">${selectedBiome.meanAgbd} Mg/ha</div>
                <div class="text-[10px] font-mono text-satellite-cyan">${selectedBiome.ci95}</div>
              </div>
            </div>

          </div>
        </div>

      </div>

      <!-- Compact Quick-Access Tool Directory -->
      <div class="page-non-hero-hide">
        <div class="flex items-center justify-between mb-2.5 px-0.5">
          <span class="text-[11px] font-mono uppercase tracking-widest text-carbon-400 font-semibold">
            Workspace Modules
          </span>
          <span class="text-[11px] text-carbon-300">Open any capability on its dedicated view</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${quickLinks.map(item => `
            <a href="${item.hash}"
               class="glass-card p-4 rounded-xl border border-carbon-700/50 hover:border-carbon-400/70 transition-all group flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="font-display font-bold text-sm text-white group-hover:text-carbon-200 transition-colors mb-1">
                  ${item.title}
                </div>
                <p class="text-xs text-carbon-300 leading-snug">
                  ${item.desc}
                </p>
              </div>
              <span class="px-2 py-0.5 rounded bg-carbon-800/80 border border-carbon-700/60 text-[10px] font-mono text-carbon-300 shrink-0">
                ${item.tag}
              </span>
            </a>
          `).join('')}
        </div>
      </div>

    </div>
  `;

  // Bind Satellite Mission View Switcher
  const missionBtns = container.querySelectorAll('.mission-focus-btn');
  missionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mission');
      missionBtns.forEach(b => {
        const isActive = b.getAttribute('data-mission') === mode;
        b.className = `mission-focus-btn px-2 py-1 rounded transition-colors cursor-pointer ${
          isActive
            ? 'bg-carbon-500 text-carbon-950 font-bold'
            : 'text-carbon-200 hover:text-white'
        }`;
      });
      if (callbacks.onMissionFocus) {
        callbacks.onMissionFocus(mode);
      }
    });
  });

  const replayBtn = container.querySelector('#hero-replay-intro-btn');
  if (replayBtn && callbacks.onReplayIntro) {
    replayBtn.addEventListener('click', () => callbacks.onReplayIntro());
  }
}
