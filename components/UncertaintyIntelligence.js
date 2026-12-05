/**
 * CarbonFusion AI — Uncertainty Intelligence Explorer & Spatial Uncertainty Heatmap
 */

import { BIOMES, UNCERTAINTY_CALIBRATION } from '../data/mockData.js';

export class UncertaintyIntelligence {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.onLocationChange = options.onLocationChange || (() => {});
    this.selectedNominal = 90;
    this.selectedBiome = BIOMES.find(b => b.id === options.selectedBiomeId) || BIOMES[0];
    this.selectedCell = null;
    this.render();
  }

  setBiome(biomeId) {
    const found = BIOMES.find(b => b.id === biomeId);
    if (found) {
      this.selectedBiome = found;
      this.selectedCell = null;
      this.render();
    }
  }

  buildHeatmapCells() {
    const b = this.selectedBiome;
    const baseAgbd = b.meanAgbd;
    const baseHalf = b.uncertaintyHalfWidth;
    const cells = [];
    const drivers = [
      'Uniform closed canopy — tight sensor agreement',
      'Moderate canopy stratification — baseline variance',
      'Slope transition & cloud-edge masking — widened interval',
      'Emergent tree height dispersion — elevated uncertainty'
    ];

    // Deterministic 6x4 spatial grid across the biome patch
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 6; col++) {
        const idx = row * 6 + col;
        const factor = 0.68 + (((row * 5 + col * 3 + b.id.length) % 7) / 6) * 0.72;
        const halfWidth = +(baseHalf * factor).toFixed(1);
        const agbd = +(baseAgbd * (0.88 + ((col + row) % 4) * 0.08)).toFixed(1);
        const lat = +(b.coordinates[0] + (1.5 - row) * 0.04).toFixed(4);
        const lon = +(b.coordinates[1] + (col - 2.5) * 0.04).toFixed(4);
        const tier = factor < 0.85 ? 'low' : factor < 1.05 ? 'medium' : factor < 1.25 ? 'elevated' : 'high';
        cells.push({
          id: `BLK-${row + 1}${String.fromCharCode(65 + col)}`,
          lat,
          lon,
          agbd,
          halfWidth,
          lower: +(agbd - halfWidth).toFixed(1),
          upper: +(agbd + halfWidth).toFixed(1),
          tier,
          driver: drivers[idx % drivers.length]
        });
      }
    }
    return cells;
  }

  render() {
    const levels = UNCERTAINTY_CALIBRATION.levels;
    const currentLevel = levels.find(l => l.nominal === this.selectedNominal) || levels[4];
    const decomp = UNCERTAINTY_CALIBRATION.epistemicVsAleatoric;

    const baseBiomass = this.selectedBiome.meanAgbd;
    const scaleFactor = currentLevel.widthMgHa / 43.2; // scale relative to 90% reference width
    const halfWidth = +(this.selectedBiome.uncertaintyHalfWidth * scaleFactor).toFixed(1);
    const lowerBound = (baseBiomass - halfWidth).toFixed(1);
    const upperBound = (baseBiomass + halfWidth).toFixed(1);

    const heatCells = this.buildHeatmapCells();
    if (!this.selectedCell) {
      this.selectedCell = heatCells[8];
    }

    // Green shades representing prediction uncertainty (darker teal = lowest uncertainty -> bright mint = highest uncertainty)
    const tierStyles = {
      low: 'bg-[#071F20] border-[#10483B] text-[#8EE0C2]',
      medium: 'bg-[#10483B] border-[#159875]/60 text-[#B5F0D7]',
      elevated: 'bg-[#159875]/80 border-[#64CBA5]/70 text-white',
      high: 'bg-[#64CBA5]/90 border-[#B5F0D7] text-[#040E0D] font-bold'
    };

    this.container.innerHTML = `
      <section id="uncertainty-explorer" class="py-2 relative z-20">
        
        <div class="glow-effect-bg w-[550px] h-[550px] bg-carbon-600/15 top-20 right-20"></div>

        <div class="max-w-7xl mx-auto relative z-10">
          
          <!-- Section Header -->
          <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-6 pb-4 border-b border-carbon-700/40 gap-4">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-2.5">
                <span class="w-2 h-2 rounded-full bg-satellite-cyan animate-pulse"></span>
                Uncertainty Intelligence Explorer
              </div>
              <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-carbon-950 tracking-tight">
                Uncertainty-Aware Carbon Intelligence
              </h2>
              <p class="text-sm text-emerald-100/80 dark:text-emerald-100/80 light:text-carbon-700 leading-relaxed mt-1 max-w-2xl">
                Inspect predicted biomass alongside calibrated prediction intervals and explore spatial uncertainty across forest sub-regions.
              </p>
            </div>

            <div class="flex items-center gap-2.5 shrink-0">
              <label for="uncertainty-biome-select" class="text-xs font-mono text-carbon-300">Location:</label>
              <select id="uncertainty-biome-select" class="px-3.5 py-2 rounded-xl text-xs font-mono bg-carbon-900 border border-carbon-600/50 text-white focus:outline-none focus:border-carbon-400">
                ${BIOMES.map(item => `
                  <option value="${item.id}" ${item.id === this.selectedBiome.id ? 'selected' : ''}>${item.name}</option>
                `).join('')}
              </select>
            </div>
          </div>

          <!-- Interactive Confidence Calibrator -->
          <div class="glass-panel rounded-2xl p-5 sm:p-7 border-carbon-500/30 mb-6">
            
            <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 mb-8 border-b border-carbon-700/40">
              <div>
                <span class="text-xs font-mono uppercase tracking-wider text-carbon-300 font-semibold">Interactive Interval Calibrator • ${this.selectedBiome.name}</span>
                <h3 class="font-display text-2xl font-bold text-white">Target Nominal Confidence Level</h3>
                <p class="text-xs text-emerald-100/70 mt-1">Adjust confidence level to inspect how calibrated intervals widen or narrow (Demo Reference Values).</p>
              </div>

              <div class="flex flex-wrap items-center gap-1.5 bg-carbon-900/80 p-1.5 rounded-xl border border-carbon-700/60" id="confidence-pills">
                ${levels.map(l => `
                  <button 
                    type="button"
                    data-nominal="${l.nominal}"
                    class="conf-btn px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer ${
                      this.selectedNominal === l.nominal
                        ? 'bg-carbon-500 text-carbon-950 font-extrabold shadow-glow-sm'
                        : 'text-carbon-200 hover:text-white hover:bg-carbon-800'
                    }"
                  >
                    ${l.nominal}%
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <!-- Bell Curve SVG -->
              <div class="lg:col-span-7 bg-carbon-950/80 rounded-2xl p-6 border border-carbon-800/80 relative">
                <div class="flex items-center justify-between mb-4">
                  <div class="text-xs font-mono text-carbon-300">Conformal Prediction Density</div>
                  <div class="text-xs font-mono text-satellite-cyan">Half-Width: ±${halfWidth} Mg/ha</div>
                </div>

                <svg class="w-full h-56" viewBox="0 0 500 220">
                  <defs>
                    <linearGradient id="curveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stop-color="#159875" stop-opacity="0.4"/>
                      <stop offset="100%" stop-color="#040e0d" stop-opacity="0.0"/>
                    </linearGradient>
                    <linearGradient id="activeIntervalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stop-color="#64cba5" stop-opacity="0.6"/>
                      <stop offset="100%" stop-color="#159875" stop-opacity="0.1"/>
                    </linearGradient>
                  </defs>

                  <line x1="40" y1="180" x2="460" y2="180" stroke="rgba(21, 152, 117, 0.3)" stroke-width="1.5"/>

                  ${(() => {
                    const spread = (currentLevel.nominal / 100) * 160;
                    const xL = 250 - spread;
                    const xR = 250 + spread;
                    return `
                      <rect x="${xL}" y="20" width="${xR - xL}" height="160" fill="url(#activeIntervalGrad)" rx="6"/>
                      <line x1="${xL}" y1="20" x2="${xL}" y2="180" stroke="#64cba5" stroke-width="2" stroke-dasharray="4,4"/>
                      <line x1="${xR}" y1="20" x2="${xR}" y2="180" stroke="#64cba5" stroke-width="2" stroke-dasharray="4,4"/>
                      <text x="${xL}" y="200" fill="#a7f3d0" font-size="10" font-family="JetBrains Mono" text-anchor="middle">q_low: ${lowerBound}</text>
                      <text x="${xR}" y="200" fill="#a7f3d0" font-size="10" font-family="JetBrains Mono" text-anchor="middle">q_high: ${upperBound}</text>
                    `;
                  })()}

                  <path d="M 40,180 C 140,180 180,140 220,50 C 235,25 265,25 280,50 C 320,140 360,180 460,180" fill="url(#curveGradient)" stroke="#64cba5" stroke-width="2.5"/>
                  <line x1="250" y1="25" x2="250" y2="180" stroke="#ffffff" stroke-width="2"/>
                  <circle cx="250" cy="25" r="4" fill="#ffffff"/>
                  <text x="250" y="16" fill="#ffffff" font-size="11" font-family="JetBrains Mono" font-weight="bold" text-anchor="middle">ŷ = ${baseBiomass} Mg/ha</text>
                </svg>

                <div class="mt-2 flex items-center justify-between text-[11px] font-mono text-carbon-300">
                  <span>Nominal Confidence: ${currentLevel.nominal}%</span>
                  <span class="text-emerald-300 font-bold">Empirical Coverage: ${currentLevel.empirical}% (${currentLevel.coverageDelta})</span>
                </div>
              </div>

              <!-- Readout Cards -->
              <div class="lg:col-span-5 flex flex-col gap-4">
                <div class="glass-card p-5 border-carbon-600/30">
                  <div class="text-xs font-mono text-carbon-300 uppercase mb-1">Calibrated Interval [q_lower, q_upper]</div>
                  <div class="text-2xl sm:text-3xl font-display font-extrabold text-white mb-2">
                    [${lowerBound} – ${upperBound}] <span class="text-sm font-mono text-carbon-300 font-normal">Mg/ha</span>
                  </div>
                  <p class="text-xs text-emerald-100/70 leading-relaxed">
                    Prediction span at ${currentLevel.nominal}% target coverage for ${this.selectedBiome.name}.
                  </p>
                </div>

                <div class="glass-card p-5 border-carbon-600/30">
                  <div class="text-xs font-mono text-carbon-300 uppercase mb-1">Conservative Carbon Floor (0.47 × q_lower)</div>
                  <div class="text-xl font-display font-bold text-carbon-300 mb-1">
                    ${(parseFloat(lowerBound) * 0.47).toFixed(1)} tC / ha
                  </div>
                  <p class="text-xs text-emerald-100/70 leading-relaxed">
                    Using the conservative lower bound prevents over-crediting in carbon accounting baselines.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <!-- Interactive Green-Shaded Uncertainty Heatmap -->
          <div class="glass-panel rounded-2xl p-6 sm:p-8 border-carbon-500/30 mb-10">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-carbon-700/40">
              <div>
                <div class="text-xs font-mono uppercase tracking-wider text-carbon-300 font-semibold mb-1">
                  Interactive Uncertainty Heatmap • Green Shade Scale
                </div>
                <h3 class="font-display text-xl sm:text-2xl font-bold text-white">
                  Spatial Prediction Uncertainty Grid (${this.selectedBiome.name})
                </h3>
              </div>

              <!-- Green Shade Legend -->
              <div class="flex items-center gap-2 text-[10px] font-mono">
                <span class="text-carbon-300">Lower ±Mg/ha</span>
                <span class="w-5 h-3.5 rounded bg-[#071F20] border border-[#10483B]"></span>
                <span class="w-5 h-3.5 rounded bg-[#10483B] border border-[#159875]/60"></span>
                <span class="w-5 h-3.5 rounded bg-[#159875] border border-[#64CBA5]/70"></span>
                <span class="w-5 h-3.5 rounded bg-[#64CBA5] border border-[#B5F0D7]"></span>
                <span class="text-carbon-100">Higher ±Mg/ha</span>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              <!-- 6x4 Interactive Grid -->
              <div class="lg:col-span-7 grid grid-cols-6 gap-2">
                ${heatCells.map(cell => {
                  const active = this.selectedCell && this.selectedCell.id === cell.id;
                  return `
                    <button
                      type="button"
                      data-cell-id="${cell.id}"
                      class="heatmap-cell p-2 sm:p-3 rounded-xl border text-center transition-all duration-200 cursor-pointer ${tierStyles[cell.tier]} ${
                        active ? 'ring-2 ring-white scale-[1.03] shadow-glow-sm' : 'hover:scale-[1.02]'
                      }"
                    >
                      <div class="text-[9px] font-mono opacity-80">${cell.id}</div>
                      <div class="text-xs sm:text-sm font-mono font-bold mt-0.5">±${cell.halfWidth}</div>
                      <div class="text-[9px] font-mono opacity-75">Mg/ha</div>
                    </button>
                  `;
                }).join('')}
              </div>

              <!-- Selected Cell Inspector -->
              <div class="lg:col-span-5 glass-card p-5 border-carbon-600/30">
                <div class="flex items-center justify-between pb-3 mb-4 border-b border-carbon-700/40">
                  <span class="text-xs font-mono uppercase tracking-wider text-carbon-300 font-bold">Grid Cell ${this.selectedCell.id}</span>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-carbon-900 text-carbon-200 border border-carbon-600/40 uppercase">
                    ${this.selectedCell.tier} uncertainty
                  </span>
                </div>
                <div class="space-y-2.5 text-xs font-mono mb-4">
                  <div class="flex justify-between py-1 border-b border-carbon-800/60">
                    <span class="text-carbon-300">Coordinates:</span>
                    <span class="text-white">${this.selectedCell.lat}°, ${this.selectedCell.lon}°</span>
                  </div>
                  <div class="flex justify-between py-1 border-b border-carbon-800/60">
                    <span class="text-carbon-300">Predicted AGBD:</span>
                    <span class="text-carbon-200 font-bold">${this.selectedCell.agbd} Mg/ha</span>
                  </div>
                  <div class="flex justify-between py-1 border-b border-carbon-800/60">
                    <span class="text-carbon-300">90% Interval:</span>
                    <span class="text-satellite-cyan font-bold">[${this.selectedCell.lower} – ${this.selectedCell.upper}]</span>
                  </div>
                  <div class="flex justify-between py-1">
                    <span class="text-carbon-300">Half-Width Margin:</span>
                    <span class="text-white font-bold">±${this.selectedCell.halfWidth} Mg/ha</span>
                  </div>
                </div>
                <div class="p-3 rounded-xl bg-carbon-950/75 border border-carbon-800 text-[11px] text-emerald-100/80 leading-relaxed">
                  <strong class="text-carbon-300 block mb-0.5 font-mono text-[10px] uppercase">Spatial Driver</strong>
                  ${this.selectedCell.driver}
                </div>
              </div>

            </div>
          </div>

          <!-- Epistemic vs Aleatoric Breakdown -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="glass-card p-6 border-carbon-600/30">
              <div class="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1">In-Distribution</div>
              <h4 class="font-display text-lg font-bold text-white mb-2">${decomp.inDistribution.label}</h4>
              <p class="text-xs text-emerald-100/70 leading-relaxed mb-4">High sensor agreement with dense training coverage.</p>
              <div class="w-full bg-carbon-900 rounded-full h-3 overflow-hidden flex mb-2">
                <div class="bg-carbon-400 h-3" style="width: ${decomp.inDistribution.aleatoric}%"></div>
                <div class="bg-satellite-cyan h-3" style="width: ${decomp.inDistribution.epistemic}%"></div>
              </div>
              <div class="flex justify-between text-[11px] font-mono text-carbon-300">
                <span>Aleatoric: ${decomp.inDistribution.aleatoric}%</span>
                <span>Epistemic: ${decomp.inDistribution.epistemic}%</span>
              </div>
              <div class="mt-3 text-xs font-mono text-white font-bold">Uncertainty: ${decomp.inDistribution.totalUncertainty}</div>
            </div>

            <div class="glass-card p-6 border-carbon-600/30">
              <div class="text-xs font-mono text-amber-400 uppercase tracking-wider mb-1">Edge Distribution</div>
              <h4 class="font-display text-lg font-bold text-white mb-2">${decomp.edgeDistribution.label}</h4>
              <p class="text-xs text-emerald-100/70 leading-relaxed mb-4">Mixed canopy structure with moderate epistemic variance.</p>
              <div class="w-full bg-carbon-900 rounded-full h-3 overflow-hidden flex mb-2">
                <div class="bg-carbon-400 h-3" style="width: ${decomp.edgeDistribution.aleatoric}%"></div>
                <div class="bg-satellite-cyan h-3" style="width: ${decomp.edgeDistribution.epistemic}%"></div>
              </div>
              <div class="flex justify-between text-[11px] font-mono text-carbon-300">
                <span>Aleatoric: ${decomp.edgeDistribution.aleatoric}%</span>
                <span>Epistemic: ${decomp.edgeDistribution.epistemic}%</span>
              </div>
              <div class="mt-3 text-xs font-mono text-white font-bold">Uncertainty: ${decomp.edgeDistribution.totalUncertainty}</div>
            </div>

            <div class="glass-card p-6 border-carbon-600/30">
              <div class="text-xs font-mono text-rose-400 uppercase tracking-wider mb-1">Out-of-Distribution</div>
              <h4 class="font-display text-lg font-bold text-white mb-2">${decomp.outOfDistribution.label}</h4>
              <p class="text-xs text-emerald-100/70 leading-relaxed mb-4">Steep terrain or cloud proximity widens intervals automatically.</p>
              <div class="w-full bg-carbon-900 rounded-full h-3 overflow-hidden flex mb-2">
                <div class="bg-carbon-400 h-3" style="width: ${decomp.outOfDistribution.aleatoric}%"></div>
                <div class="bg-satellite-cyan h-3" style="width: ${decomp.outOfDistribution.epistemic}%"></div>
              </div>
              <div class="flex justify-between text-[11px] font-mono text-carbon-300">
                <span>Aleatoric: ${decomp.outOfDistribution.aleatoric}%</span>
                <span>Epistemic: ${decomp.outOfDistribution.epistemic}%</span>
              </div>
              <div class="mt-3 text-xs font-mono text-white font-bold">Uncertainty: ${decomp.outOfDistribution.totalUncertainty}</div>
            </div>
          </div>

        </div>
      </section>
    `;

    this.setupEvents();
  }

  setupEvents() {
    const pills = this.container.querySelectorAll('.conf-btn');
    pills.forEach(btn => {
      btn.addEventListener('click', () => {
        this.selectedNominal = parseInt(btn.getAttribute('data-nominal'), 10);
        this.render();
      });
    });

    const cells = this.container.querySelectorAll('.heatmap-cell');
    const heatCells = this.buildHeatmapCells();
    cells.forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-cell-id');
        const found = heatCells.find(c => c.id === cid);
        if (found) {
          this.selectedCell = found;
          this.render();
        }
      });
    });

    const biomeSel = this.container.querySelector('#uncertainty-biome-select');
    if (biomeSel) {
      biomeSel.addEventListener('change', (e) => {
        this.setBiome(e.target.value);
        this.onLocationChange(this.selectedBiome.id);
      });
    }
  }
}
