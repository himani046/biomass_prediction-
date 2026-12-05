/**
 * CarbonFusion AI — AI Forest Intelligence Map & Natural Language Forest Search
 * Combines interactive geospatial exploration with deterministic natural-language
 * querying strictly grounded in available project datasets.
 */

import { BIOMES, GEDI_FOOTPRINTS } from '../data/mockData.js';
import { SUGGESTED_SEARCH_PROMPTS, evaluateForestQuery } from '../utils/forestSearch.js';

export class GeoExplorer {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.onLocationChange = options.onLocationChange || (() => {});
    this.onNavigateAction = options.onNavigateAction || (() => {});
    this.standaloneMapOnly = Boolean(options.standaloneMapOnly);

    const initBiomeId = options.selectedBiomeId || BIOMES[0].id;
    this.selectedBiome = BIOMES.find(b => b.id === initBiomeId) || BIOMES[0];
    this.selectedFootprint =
      GEDI_FOOTPRINTS.find(f => f.id === options.selectedFootprintId) ||
      GEDI_FOOTPRINTS.find(f => f.biomeId === this.selectedBiome.id) ||
      GEDI_FOOTPRINTS[0];

    this.layers = {
      gediFootprints: true,
      biomassHeatmap: true,
      sentinelNdvi: false,
      uncertaintyMask: false
    };
    this.zoomLevel = 1.0;
    this.panOffset = { x: 0, y: 0 };
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    this.nlQuery = '';
    this.nlResults = null;

    this.render();
  }

  setSelection(biomeId, footprintId = null) {
    const biome = BIOMES.find(b => b.id === biomeId);
    if (!biome) return;
    this.selectedBiome = biome;
    this.selectedFootprint =
      (footprintId && GEDI_FOOTPRINTS.find(f => f.id === footprintId)) ||
      GEDI_FOOTPRINTS.find(f => f.biomeId === biomeId) ||
      GEDI_FOOTPRINTS[0];
    this.panOffset = { x: 0, y: 0 };
    this.render();
  }

  /**
   * Deterministic natural-language query processor strictly over available project data.
   * Never generates fabricated metrics or unsupported claims.
   */
  runNaturalLanguageQuery(rawQuery) {
    this.nlQuery = rawQuery || '';
    this.nlResults = evaluateForestQuery(rawQuery, this.selectedBiome);
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <section id="forest-intelligence" class="py-2 relative z-20">
        
        <div class="max-w-7xl mx-auto">
          
          <!-- Section Header -->
          <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-6 pb-4 border-b border-carbon-700/40 gap-4">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-2.5">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                ${this.standaloneMapOnly ? 'AI Forest Intelligence Map' : 'AI Forest Intelligence Map & Natural Search'}
              </div>
              <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-carbon-950">
                AI Forest Intelligence Map
              </h2>
              <p class="text-sm text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 mt-1">
                ${this.standaloneMapOnly
                  ? 'Explore quality-filtered GEDI footprints, satellite layers, and predicted biomass across 5 study forest regions.'
                  : 'Explore quality-filtered GEDI footprints, satellite layers, and ask natural-language questions over available project data.'}
              </p>
            </div>

            <!-- Biome Quick Select Tabs -->
            <div class="flex flex-wrap items-center gap-2" id="biome-tabs-container">
              ${BIOMES.map(b => `
                <button 
                  type="button"
                  data-biome-id="${b.id}"
                  class="biome-tab-btn px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 border ${
                    this.selectedBiome.id === b.id
                      ? 'bg-carbon-500 text-carbon-950 font-bold border-carbon-300 shadow-glow-sm'
                      : 'bg-carbon-850/60 text-emerald-200/80 hover:text-white hover:bg-carbon-700/60 border-carbon-700/50'
                  }"
                >
                  ${b.name.split(' ')[0]}
                </button>
              `).join('')}
            </div>
          </div>

          ${this.standaloneMapOnly ? '' : `
          <!-- K. Natural Language Forest Search Interface -->
          <div class="glass-panel rounded-2xl p-5 sm:p-6 border-carbon-500/30 mb-8">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
              <div class="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-carbon-300 font-semibold">
                <svg class="w-4 h-4 text-carbon-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <span>Natural Language Forest Search</span>
              </div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-carbon-900/80 text-carbon-300 border border-carbon-700/60">
                Grounded strictly in project reference records • No fabricated outputs
              </span>
            </div>

            <form id="nl-search-form" class="flex flex-col sm:flex-row gap-3 mb-3">
              <input
                type="text"
                id="nl-search-input"
                value="${this.nlQuery.replace(/"/g, '&quot;')}"
                placeholder="Ask e.g. 'Show forests with high biomass' or 'Compare Amazon and Congo'..."
                class="flex-1 px-4 py-2.5 rounded-xl text-sm font-sans bg-carbon-950/85 border border-carbon-700/70 text-white placeholder-carbon-400 focus:outline-none focus:border-carbon-400"
              />
              <button type="submit" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-carbon-950 bg-gradient-to-r from-carbon-300 to-carbon-200 hover:from-white hover:to-carbon-300 shadow-glow-sm transition-all cursor-pointer">
                Query Dataset
              </button>
              ${this.nlResults ? `<button type="button" id="nl-clear-btn" class="px-3.5 py-2.5 rounded-xl text-xs font-mono border border-carbon-700/60 text-carbon-200 hover:text-white bg-carbon-900/60">Clear</button>` : ''}
            </form>

            <!-- Quick Suggestion Prompts -->
            <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span class="text-carbon-400">Try:</span>
              ${SUGGESTED_SEARCH_PROMPTS.map(prompt => `
                <button type="button" data-nl-prompt="${prompt}" class="nl-chip px-2.5 py-1 rounded-lg bg-carbon-900/70 hover:bg-carbon-800 border border-carbon-700/50 text-carbon-200 hover:text-white transition-colors cursor-pointer">
                  "${prompt}"
                </button>
              `).join('')}
            </div>

            <!-- Search Result Drawer -->
            ${this.nlResults ? `
              <div class="mt-4 pt-4 border-t border-carbon-700/40">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <div class="text-[11px] font-mono uppercase text-satellite-cyan font-semibold">${this.nlResults.intent}</div>
                    <p class="text-xs text-emerald-100/85 mt-0.5">${this.nlResults.summary}</p>
                  </div>
                  ${this.nlResults.actionLabel ? `
                    <button type="button" id="nl-action-btn" class="px-3 py-1.5 rounded-lg text-xs font-mono bg-carbon-500 text-carbon-950 font-bold hover:bg-carbon-300 transition-colors shrink-0 cursor-pointer">
                      ${this.nlResults.actionLabel}
                    </button>
                  ` : ''}
                </div>
                ${this.nlResults.items.length > 0 ? `
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    ${this.nlResults.items.map(item => `
                      <button type="button" data-select-biome="${item.biomeId}" class="nl-result-card text-left p-3 rounded-xl bg-carbon-950/75 hover:bg-carbon-800/70 border border-carbon-700/60 hover:border-carbon-400 transition-all cursor-pointer">
                        <div class="font-display font-bold text-sm text-white mb-1">${item.title}</div>
                        <div class="text-[11px] font-mono text-carbon-200 leading-relaxed">${item.subtitle}</div>
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
          `}

          <!-- Main GIS Explorer Console (Map + Side Panel) -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <!-- Left: Interactive Map Viewport (8 Cols) -->
            <div class="lg:col-span-8 flex flex-col">
              
              <!-- Map Controls & Layer Bar -->
              <div class="glass-card rounded-t-2xl p-4 border-b-0 flex flex-wrap items-center justify-between gap-4">
                
                <!-- Layer Toggles -->
                <div class="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono">
                  <span class="text-carbon-300 uppercase tracking-wider text-[11px] font-semibold">Layers:</span>
                  
                  <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-carbon-900/60 border border-carbon-700/60 cursor-pointer hover:border-carbon-400 transition-colors">
                    <input type="checkbox" id="layer-gedi" ${this.layers.gediFootprints ? 'checked' : ''} class="rounded text-carbon-500 focus:ring-0">
                    <span class="text-emerald-100">GEDI LiDAR</span>
                  </label>

                  <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-carbon-900/60 border border-carbon-700/60 cursor-pointer hover:border-carbon-400 transition-colors">
                    <input type="checkbox" id="layer-biomass" ${this.layers.biomassHeatmap ? 'checked' : ''} class="rounded text-carbon-500 focus:ring-0">
                    <span class="text-emerald-100">Biomass Density</span>
                  </label>

                  <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-carbon-900/60 border border-carbon-700/60 cursor-pointer hover:border-carbon-400 transition-colors">
                    <input type="checkbox" id="layer-ndvi" ${this.layers.sentinelNdvi ? 'checked' : ''} class="rounded text-carbon-500 focus:ring-0">
                    <span class="text-emerald-100">Sentinel NDVI</span>
                  </label>

                  <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-carbon-900/60 border border-carbon-700/60 cursor-pointer hover:border-carbon-400 transition-colors">
                    <input type="checkbox" id="layer-uncertainty" ${this.layers.uncertaintyMask ? 'checked' : ''} class="rounded text-carbon-500 focus:ring-0">
                    <span class="text-satellite-cyan">Uncertainty Heatmap</span>
                  </label>
                </div>

                <!-- Search Input & Zoom Controls -->
                <div class="flex items-center gap-2">
                  <input 
                    type="text" 
                    id="geo-search-input" 
                    placeholder="Filter biome / region..." 
                    class="px-2.5 py-1 rounded-lg text-xs font-mono bg-carbon-950/80 border border-carbon-700/60 text-emerald-100 placeholder-carbon-400 focus:outline-none focus:border-carbon-400 w-40"
                  >
                  <button type="button" id="zoom-in-btn" class="p-1.5 rounded-lg bg-carbon-900 border border-carbon-700/60 text-carbon-200 hover:text-white" title="Zoom In">+</button>
                  <button type="button" id="zoom-out-btn" class="p-1.5 rounded-lg bg-carbon-900 border border-carbon-700/60 text-carbon-200 hover:text-white" title="Zoom Out">-</button>
                  <button type="button" id="zoom-reset-btn" class="px-2 py-1 rounded-lg bg-carbon-900 border border-carbon-700/60 text-xs font-mono text-carbon-200 hover:text-white" title="Reset View">Reset</button>
                </div>

              </div>

              <!-- Interactive Canvas Map Viewport -->
              <div class="relative h-[480px] w-full bg-carbon-950 rounded-b-2xl border border-carbon-700/50 overflow-hidden cursor-crosshair shadow-inner" id="map-viewport-wrapper">
                
                <canvas id="geo-map-canvas" class="w-full h-full block"></canvas>

                <!-- Floating Coordinates HUD -->
                <div class="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-carbon-900/85 backdrop-blur-md border border-carbon-700/60 text-[11px] font-mono text-carbon-200 flex flex-wrap items-center gap-3 pointer-events-none">
                  <div><span class="text-carbon-400">Target:</span> ${this.selectedBiome.region}</div>
                  <div><span class="text-carbon-400">Coords:</span> ${this.selectedBiome.coordinates[0]}°, ${this.selectedBiome.coordinates[1]}°</div>
                  <div><span class="text-carbon-400">Canopy:</span> ${this.selectedBiome.canopyAvg}</div>
                </div>

                <!-- Biomass Legend HUD -->
                <div class="absolute bottom-3 left-3 px-3 py-2 rounded-lg bg-carbon-900/85 backdrop-blur-md border border-carbon-700/60 text-[10px] font-mono pointer-events-none">
                  <div class="text-carbon-300 font-semibold mb-1">Aboveground Biomass Density (Mg/ha) • Demo Layer</div>
                  <div class="flex items-center gap-1">
                    <span class="text-carbon-300">0</span>
                    <div class="w-32 h-2.5 rounded bg-gradient-to-r from-emerald-950 via-carbon-500 to-carbon-200 border border-carbon-600/50"></div>
                    <span class="text-carbon-100">500+</span>
                  </div>
                </div>

                <div class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-carbon-900/80 border border-carbon-700/50 text-[10px] font-mono text-carbon-300 flex items-center gap-1.5 pointer-events-none">
                  <span class="w-2 h-2 rounded-full bg-carbon-400 animate-ping"></span>
                  <span>Click any GEDI circle to inspect</span>
                </div>

              </div>

            </div>

            <!-- Right: Inspection & Telemetry Panel (4 Cols) -->
            <div class="lg:col-span-4 flex flex-col gap-4">
              
              <!-- Footprint Inspector Card -->
              <div class="glass-card p-5 border-carbon-600/30">
                <div class="flex items-center justify-between pb-3 mb-4 border-b border-carbon-700/40">
                  <div class="flex items-center gap-2">
                    <div class="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                    <span class="text-xs font-mono uppercase tracking-wider text-white font-bold">GEDI Footprint Telemetry</span>
                  </div>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300 border border-emerald-500/40">
                    Demo Reference
                  </span>
                </div>

                <div class="space-y-2.5 font-mono text-xs mb-5">
                  <div class="flex justify-between items-center py-1 border-b border-carbon-800/60">
                    <span class="text-carbon-300">Shot ID:</span>
                    <span class="text-white font-bold text-[11px]">${this.selectedFootprint.id}</span>
                  </div>
                  <div class="flex justify-between items-center py-1 border-b border-carbon-800/60">
                    <span class="text-carbon-300">Location:</span>
                    <span class="text-carbon-200">${this.selectedFootprint.lat.toFixed(4)}°, ${this.selectedFootprint.lon.toFixed(4)}°</span>
                  </div>
                  <div class="flex justify-between items-center py-1 border-b border-carbon-800/60">
                    <span class="text-carbon-300">RH98 Canopy Height:</span>
                    <span class="text-satellite-cyan font-bold">${this.selectedFootprint.rh98} m</span>
                  </div>
                  <div class="flex justify-between items-center py-1 border-b border-carbon-800/60">
                    <span class="text-carbon-300">Predicted AGBD:</span>
                    <span class="text-carbon-300 font-extrabold text-sm">${this.selectedFootprint.agbd} Mg/ha</span>
                  </div>
                  <div class="flex justify-between items-center py-1 border-b border-carbon-800/60">
                    <span class="text-carbon-300">90% Calibrated Interval:</span>
                    <span class="text-carbon-200 font-semibold">[${this.selectedFootprint.uncertaintyLower} – ${this.selectedFootprint.uncertaintyUpper}]</span>
                  </div>
                  <div class="flex justify-between items-center py-1 border-b border-carbon-800/60">
                    <span class="text-carbon-300">Sentinel-2 NDVI:</span>
                    <span class="text-emerald-300 font-bold">${this.selectedFootprint.ndvi}</span>
                  </div>
                  <div class="flex justify-between items-center py-1">
                    <span class="text-carbon-300">Beam Sensitivity:</span>
                    <span class="text-emerald-300">${this.selectedFootprint.sensitivity} (&gt;0.98)</span>
                  </div>
                </div>

                <!-- Quick Links to Passport & Explain Prediction -->
                <div class="grid grid-cols-2 gap-2">
                  <a href="#/carbon-passport" class="px-3 py-2 rounded-xl text-center text-[11px] font-mono font-bold text-carbon-950 bg-carbon-300 hover:bg-white transition-colors">
                    Carbon Passport →
                  </a>
                  <button type="button" id="geo-explain-btn" class="px-3 py-2 rounded-xl text-center text-[11px] font-mono text-carbon-100 bg-carbon-900/80 hover:bg-carbon-800 border border-carbon-600/50 transition-colors cursor-pointer">
                    Explain Prediction
                  </button>
                </div>

              </div>

              <!-- Biome Summary Card -->
              <div class="glass-card p-5 border-carbon-600/30 flex-1 flex flex-col justify-between">
                <div>
                  <div class="text-xs font-mono uppercase tracking-wider text-carbon-300 mb-1 font-semibold">Selected Forest Region</div>
                  <h4 class="font-display text-base font-bold text-white mb-2">${this.selectedBiome.name}</h4>
                  <p class="text-xs text-emerald-100/70 leading-relaxed mb-4">
                    ${this.selectedBiome.description}
                  </p>
                  <div class="grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div class="p-2 rounded bg-carbon-900/60 border border-carbon-800/80">
                      <div class="text-carbon-400">Mean Biomass</div>
                      <div class="text-white font-bold">${this.selectedBiome.meanAgbd} Mg/ha</div>
                    </div>
                    <div class="p-2 rounded bg-carbon-900/60 border border-carbon-800/80">
                      <div class="text-carbon-400">Uncertainty</div>
                      <div class="text-satellite-cyan font-bold">±${this.selectedBiome.uncertaintyHalfWidth} Mg/ha</div>
                    </div>
                    <div class="p-2 rounded bg-carbon-900/60 border border-carbon-800/80">
                      <div class="text-carbon-400">Forest Cover</div>
                      <div class="text-emerald-300 font-bold">${this.selectedBiome.forestCover}</div>
                    </div>
                    <div class="p-2 rounded bg-carbon-900/60 border border-carbon-800/80">
                      <div class="text-carbon-400">Data Quality</div>
                      <div class="text-carbon-200 font-bold">Grade ${this.selectedBiome.dataQuality.suitabilityGrade}</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>
    `;

    this.setupEvents();
    this.initMapCanvas();
  }

  setupEvents() {
    // Biome Tabs
    const tabBtns = this.container.querySelectorAll('.biome-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-biome-id');
        this.setSelection(id);
        this.onLocationChange(this.selectedBiome.id, this.selectedFootprint.id);
      });
    });

    // Natural Language Search Form
    const nlForm = this.container.querySelector('#nl-search-form');
    const nlInput = this.container.querySelector('#nl-search-input');
    if (nlForm && nlInput) {
      nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.runNaturalLanguageQuery(nlInput.value);
      });
    }

    const nlClear = this.container.querySelector('#nl-clear-btn');
    if (nlClear) {
      nlClear.addEventListener('click', () => {
        this.nlQuery = '';
        this.nlResults = null;
        this.render();
      });
    }

    const nlChips = this.container.querySelectorAll('.nl-chip');
    nlChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const q = chip.getAttribute('data-nl-prompt');
        this.runNaturalLanguageQuery(q);
      });
    });

    const nlResultCards = this.container.querySelectorAll('.nl-result-card');
    nlResultCards.forEach(card => {
      card.addEventListener('click', () => {
        const bId = card.getAttribute('data-select-biome');
        this.setSelection(bId);
        this.onLocationChange(this.selectedBiome.id, this.selectedFootprint.id);
      });
    });

    const nlActionBtn = this.container.querySelector('#nl-action-btn');
    if (nlActionBtn && this.nlResults && this.nlResults.actionType) {
      nlActionBtn.addEventListener('click', () => {
        this.onNavigateAction(this.nlResults.actionType, this.nlResults.actionPayload);
      });
    }

    const geoExplainBtn = this.container.querySelector('#geo-explain-btn');
    if (geoExplainBtn) {
      geoExplainBtn.addEventListener('click', () => {
        this.onNavigateAction('explain', { biomeId: this.selectedBiome.id });
      });
    }

    // Layer Checkboxes
    const layerBindings = [
      ['#layer-gedi', 'gediFootprints'],
      ['#layer-biomass', 'biomassHeatmap'],
      ['#layer-ndvi', 'sentinelNdvi'],
      ['#layer-uncertainty', 'uncertaintyMask']
    ];
    layerBindings.forEach(([sel, key]) => {
      const el = this.container.querySelector(sel);
      if (el) {
        el.addEventListener('change', (e) => {
          this.layers[key] = e.target.checked;
          this.drawMap();
        });
      }
    });

    // Zoom buttons
    const zoomIn = this.container.querySelector('#zoom-in-btn');
    if (zoomIn) zoomIn.addEventListener('click', () => { this.zoomLevel = Math.min(2.5, this.zoomLevel + 0.25); this.drawMap(); });
    const zoomOut = this.container.querySelector('#zoom-out-btn');
    if (zoomOut) zoomOut.addEventListener('click', () => { this.zoomLevel = Math.max(0.6, this.zoomLevel - 0.25); this.drawMap(); });
    const zoomReset = this.container.querySelector('#zoom-reset-btn');
    if (zoomReset) zoomReset.addEventListener('click', () => { this.zoomLevel = 1.0; this.panOffset = { x: 0, y: 0 }; this.drawMap(); });

    const searchInput = this.container.querySelector('#geo-search-input');
    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const val = searchInput.value.toLowerCase().trim();
          const foundBiome = BIOMES.find(b => b.name.toLowerCase().includes(val) || b.region.toLowerCase().includes(val));
          if (foundBiome) {
            this.setSelection(foundBiome.id);
            this.onLocationChange(this.selectedBiome.id, this.selectedFootprint.id);
          }
        }
      });
    }
  }

  initMapCanvas() {
    const canvas = this.container.querySelector('#geo-map-canvas');
    if (!canvas) return;

    const wrapper = this.container.querySelector('#map-viewport-wrapper');
    canvas.width = (wrapper.clientWidth || 720) * window.devicePixelRatio;
    canvas.height = (wrapper.clientHeight || 480) * window.devicePixelRatio;

    this.ctx = canvas.getContext('2d');
    this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    canvas.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.dragStart = { x: e.clientX - this.panOffset.x, y: e.clientY - this.panOffset.y };
    });

    window.addEventListener('mousemove', (e) => {
      if (this.isDragging) {
        this.panOffset = {
          x: e.clientX - this.dragStart.x,
          y: e.clientY - this.dragStart.y
        };
        this.drawMap();
      }
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      const footprints = GEDI_FOOTPRINTS.filter(f => f.biomeId === this.selectedBiome.id);
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2 + this.panOffset.x;
      const cy = h / 2 + this.panOffset.y;

      footprints.forEach((fp, idx) => {
        const px = cx + (idx - footprints.length / 2) * 55 * this.zoomLevel;
        const py = cy + Math.sin(idx * 0.8) * 35 * this.zoomLevel;

        const dist = Math.hypot(clickX - px, clickY - py);
        if (dist < 18 * this.zoomLevel) {
          this.selectedFootprint = fp;
          this.onLocationChange(this.selectedBiome.id, fp.id);
          this.render();
        }
      });
    });

    this.drawMap();
  }

  drawMap() {
    if (!this.ctx) return;
    const canvas = this.container.querySelector('#geo-map-canvas');
    if (!canvas) return;

    const w = canvas.width / window.devicePixelRatio;
    const h = canvas.height / window.devicePixelRatio;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(this.panOffset.x, this.panOffset.y);

    const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, w * 0.8);
    bgGrad.addColorStop(0, '#071F20');
    bgGrad.addColorStop(1, '#040d0c');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(-w, -h, w * 3, h * 3);

    ctx.strokeStyle = 'rgba(21, 152, 117, 0.12)';
    ctx.lineWidth = 1;
    const gridSize = 60 * this.zoomLevel;
    for (let x = -w; x < w * 2; x += gridSize) {
      ctx.beginPath(); ctx.moveTo(x, -h); ctx.lineTo(x, h * 2); ctx.stroke();
    }
    for (let y = -h; y < h * 2; y += gridSize) {
      ctx.beginPath(); ctx.moveTo(-w, y); ctx.lineTo(w * 2, y); ctx.stroke();
    }

    const cx = w / 2;
    const cy = h / 2;

    if (this.layers.biomassHeatmap || this.layers.sentinelNdvi) {
      const gradient = ctx.createRadialGradient(cx, cy, 30 * this.zoomLevel, cx, cy, 220 * this.zoomLevel);
      if (this.layers.sentinelNdvi) {
        gradient.addColorStop(0, 'rgba(239, 68, 68, 0.36)');
        gradient.addColorStop(0.5, 'rgba(245, 158, 11, 0.28)');
        gradient.addColorStop(1, 'rgba(16, 72, 59, 0.12)');
      } else {
        gradient.addColorStop(0, 'rgba(100, 203, 165, 0.45)');
        gradient.addColorStop(0.4, 'rgba(21, 152, 117, 0.35)');
        gradient.addColorStop(0.8, 'rgba(11, 41, 39, 0.25)');
        gradient.addColorStop(1, 'rgba(4, 13, 12, 0)');
      }
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, 220 * this.zoomLevel, 0, Math.PI * 2);
      ctx.fill();
    }

    // Green-shade spatial uncertainty overlay when Uncertainty Heatmap layer is active
    if (this.layers.uncertaintyMask) {
      const shades = ['rgba(7, 31, 32, 0.55)', 'rgba(16, 72, 59, 0.45)', 'rgba(21, 152, 117, 0.4)', 'rgba(100, 203, 165, 0.35)'];
      const cellW = 46 * this.zoomLevel;
      const cellH = 38 * this.zoomLevel;
      for (let r = -2; r < 2; r++) {
        for (let c = -3; c < 3; c++) {
          const idx = Math.abs(r * 3 + c) % shades.length;
          ctx.fillStyle = shades[idx];
          ctx.fillRect(cx + c * cellW, cy + r * cellH, cellW - 2, cellH - 2);
        }
      }
      ctx.fillStyle = '#64CBA5';
      ctx.font = '10px JetBrains Mono';
      ctx.fillText('GREEN-SHADED UNCERTAINTY HEATMAP OVERLAY', cx - 138 * this.zoomLevel, cy - 86 * this.zoomLevel);
    }

    if (this.layers.gediFootprints) {
      const footprints = GEDI_FOOTPRINTS.filter(f => f.biomeId === this.selectedBiome.id);

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      footprints.forEach((fp, idx) => {
        const px = cx + (idx - footprints.length / 2) * 55 * this.zoomLevel;
        const py = cy + Math.sin(idx * 0.8) * 35 * this.zoomLevel;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      footprints.forEach((fp, idx) => {
        const px = cx + (idx - footprints.length / 2) * 55 * this.zoomLevel;
        const py = cy + Math.sin(idx * 0.8) * 35 * this.zoomLevel;
        const isSelected = this.selectedFootprint && this.selectedFootprint.id === fp.id;

        ctx.beginPath();
        ctx.arc(px, py, (isSelected ? 16 : 10) * this.zoomLevel, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? 'rgba(181, 240, 215, 0.3)' : 'rgba(21, 152, 117, 0.25)';
        ctx.fill();
        ctx.strokeStyle = isSelected ? '#b5f0d7' : '#64cba5';
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, (isSelected ? 6 : 4) * this.zoomLevel, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#ffffff' : '#38bdf8';
        ctx.fill();

        ctx.fillStyle = isSelected ? '#ffffff' : '#a7f3d0';
        ctx.font = `${Math.max(9, Math.round(10 * this.zoomLevel))}px JetBrains Mono`;
        ctx.fillText(`${fp.agbd} Mg`, px + 12 * this.zoomLevel, py - 6 * this.zoomLevel);
      });
    }

    ctx.restore();
  }
}
