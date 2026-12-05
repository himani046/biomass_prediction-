/**
 * CarbonFusion AI — Forest Analysis Workbench
 * Groups 5 interactive capabilities cleanly under one tabbed section:
 *  E. Forest Change Timeline
 *  F. Explain My Prediction
 *  G. What-if Forest Simulator (clearly labelled simulation)
 *  H. Data Quality Intelligence
 *  I. Forest Region Comparison
 */

import { BIOMES, GEDI_FOOTPRINTS, MODEL_EVALUATION } from '../data/mockData.js';

export class ForestAnalysis {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.activeTab = options.activeTab || 'timeline';
    this.singleFeature = Boolean(options.singleFeature);
    this.onLocationChange = options.onLocationChange || (() => {});
    this.selectedBiome = BIOMES.find(b => b.id === options.selectedBiomeId) || BIOMES[0];
    this.selectedFootprint =
      GEDI_FOOTPRINTS.find(f => f.id === options.selectedFootprintId) ||
      GEDI_FOOTPRINTS.find(f => f.biomeId === this.selectedBiome.id) ||
      GEDI_FOOTPRINTS[0];

    // Timeline epoch state
    this.selectedEpochIdx = 2; // 2023 default

    // What-If Simulator sliders
    this.simCoverDelta = 0;    // -40% .. +40%
    this.simHeightDelta = 0;   // -10m .. +10m
    this.simCloudNoise = 15;   // 0% .. 60%

    // Region comparison state
    this.compareAId = BIOMES[0].id;
    this.compareBId = BIOMES[1].id;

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
    this.render();
  }

  openTab(tab, payload = {}) {
    this.activeTab = tab;
    if (payload.biomeId) {
      const b = BIOMES.find(x => x.id === payload.biomeId);
      if (b) {
        this.selectedBiome = b;
        this.selectedFootprint = GEDI_FOOTPRINTS.find(f => f.biomeId === b.id) || GEDI_FOOTPRINTS[0];
      }
    }
    if (payload.a && payload.b) {
      this.compareAId = payload.a;
      this.compareBId = payload.b;
    }
    this.render();
  }

  render() {
    const tabs = [
      { id: 'timeline', label: 'Change Timeline', title: 'Forest Change Timeline', subtitle: 'Compare multi-epoch Sentinel-2 / canopy observations & demo trajectories (2019–2025).' },
      { id: 'explain', label: 'Explain Prediction', title: 'Explain My Prediction', subtitle: 'Inspect structural canopy height (RH98/RH50), spectral indices, and SHAP driver weights.' },
      { id: 'simulator', label: 'What-if Simulator', title: 'What-if Forest Simulator', subtitle: 'Test hypothetical changes in canopy cover, height, and atmospheric conditions (Simulation Only).' },
      { id: 'quality', label: 'Data Quality', title: 'Data Quality & Confidence', subtitle: 'Audit NASA GEDI beam sensitivity, valid shot pass rates, and Sentinel-2 cloud-free days.' },
      { id: 'compare', label: 'Region Comparison', title: 'Forest Region Comparison', subtitle: 'Compare Aboveground Biomass Density, carbon stock, and conformal uncertainty side-by-side.' }
    ];
    const activeMeta = tabs.find(t => t.id === this.activeTab) || tabs[0];

    this.container.innerHTML = `
      <section id="forest-analysis" class="py-2 relative z-20">
        <div class="glow-effect-bg w-[520px] h-[520px] bg-carbon-600/12 top-24 right-0"></div>

        <div class="max-w-7xl mx-auto relative z-10">
          
          <!-- Section Header -->
          <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-6 pb-4 border-b border-carbon-700/40 gap-4">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-2.5">
                <span class="w-2 h-2 rounded-full bg-carbon-400"></span>
                ${this.singleFeature ? activeMeta.label : 'Multi-Tool Forest Analysis Suite'}
              </div>
              <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-carbon-950">
                ${this.singleFeature ? activeMeta.title : 'Forest Analysis Workbench'}
              </h2>
              <p class="text-sm text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 mt-1">
                ${this.singleFeature
                  ? `${activeMeta.subtitle}`
                  : `Active Region: <strong class="text-carbon-200">${this.selectedBiome.name}</strong> • Inspect temporal change, feature explanations, hypothetical simulations, sensor quality, and regional comparisons.`}
              </p>
            </div>

            ${this.singleFeature ? `
              ${this.activeTab !== 'compare' ? `
                <div class="flex items-center gap-2.5 shrink-0">
                  <label for="analysis-biome-select" class="text-xs font-mono text-carbon-300">Location:</label>
                  <select id="analysis-biome-select" class="px-3.5 py-2 rounded-xl text-xs font-mono bg-carbon-900 border border-carbon-600/50 text-white focus:outline-none focus:border-carbon-400">
                    ${BIOMES.map(item => `
                      <option value="${item.id}" ${item.id === this.selectedBiome.id ? 'selected' : ''}>${item.name}</option>
                    `).join('')}
                  </select>
                </div>
              ` : ''}
            ` : `
              <!-- 5 Sub-Navigation Tabs -->
              <div class="flex flex-wrap items-center gap-1.5 bg-carbon-900/80 p-1.5 rounded-xl border border-carbon-700/60">
                ${tabs.map(t => `
                  <button
                    type="button"
                    data-analysis-tab="${t.id}"
                    class="analysis-tab-btn px-3 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      this.activeTab === t.id
                        ? 'bg-carbon-500 text-carbon-950 font-extrabold shadow-glow-sm'
                        : 'text-carbon-200 hover:text-white hover:bg-carbon-800/70'
                    }"
                  >
                    ${t.label}
                  </button>
                `).join('')}
              </div>
            `}
          </div>

          <!-- Tab Content Panel -->
          <div class="glass-panel rounded-2xl p-5 sm:p-7 border-carbon-500/30">
            ${this.renderActiveTab()}
          </div>

        </div>
      </section>
    `;

    this.setupEvents();
  }

  renderActiveTab() {
    if (this.activeTab === 'timeline') return this.renderTimelineTab();
    if (this.activeTab === 'explain') return this.renderExplainTab();
    if (this.activeTab === 'simulator') return this.renderSimulatorTab();
    if (this.activeTab === 'quality') return this.renderQualityTab();
    return this.renderCompareTab();
  }

  renderTimelineTab() {
    const epochs = this.selectedBiome.timelineEpochs;
    const baseEpoch = epochs[0];
    const currentEpoch = epochs[this.selectedEpochIdx] || epochs[2];
    const coverDelta = (currentEpoch.coverPct - baseEpoch.coverPct).toFixed(1);
    const agbdDelta = (currentEpoch.estAgbd - baseEpoch.estAgbd).toFixed(1);
    const isSimulated = currentEpoch.type.toLowerCase().includes('simulated');

    const renderTile = (epoch, label) => {
      const greenAlpha = Math.max(0.25, Math.min(0.85, (epoch.coverPct - 60) / 45));
      return `
        <div class="rounded-xl p-4 bg-carbon-950/80 border border-carbon-700/60">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-mono font-bold text-white">${label} (${epoch.year})</span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded ${
              epoch.type.includes('Simulated')
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-emerald-900/70 text-emerald-300 border border-emerald-500/40'
            }">${epoch.type}</span>
          </div>
          <!-- Stylized Satellite Canopy Tile -->
          <div class="h-36 rounded-lg border border-carbon-700/60 relative overflow-hidden mb-3 flex items-center justify-center"
               style="background: radial-gradient(circle at 45% 45%, rgba(21,152,117,${greenAlpha}) 0%, rgba(16,72,59,${greenAlpha * 0.8}) 55%, #071F20 100%);">
            <div class="absolute inset-0 opacity-25" style="background-image: linear-gradient(to right, #64cba5 1px, transparent 1px), linear-gradient(to bottom, #64cba5 1px, transparent 1px); background-size: 24px 24px;"></div>
            <div class="relative z-10 text-center font-mono">
              <div class="text-xl font-extrabold text-white">${epoch.coverPct}% Cover</div>
              <div class="text-[11px] text-carbon-100">NDVI ${epoch.ndvi} • ${epoch.estAgbd} Mg/ha</div>
            </div>
          </div>
          <p class="text-[11px] text-emerald-100/75 font-mono">${epoch.note}</p>
        </div>
      `;
    };

    return `
      <div>
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-carbon-700/40">
          <div>
            <div class="text-xs font-mono text-carbon-300 uppercase tracking-wider font-semibold mb-1">E. Forest Change Timeline</div>
            <h3 class="font-display text-2xl font-bold text-white">${this.selectedBiome.name} — Multi-Epoch Comparison</h3>
          </div>
          <div class="flex items-center gap-2">
            ${epochs.map((ep, idx) => `
              <button type="button" data-epoch-idx="${idx}" class="epoch-btn px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                idx === this.selectedEpochIdx
                  ? 'bg-carbon-500 text-carbon-950 font-bold border-carbon-300'
                  : 'bg-carbon-900 text-carbon-200 border-carbon-700 hover:border-carbon-400'
              }">
                ${ep.year} ${ep.type.includes('Simulated') ? '(Sim)' : ''}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          ${renderTile(baseEpoch, 'Baseline Epoch')}
          ${renderTile(currentEpoch, 'Selected Epoch')}
        </div>

        <div class="p-4 rounded-xl bg-carbon-950/70 border ${isSimulated ? 'border-amber-500/40' : 'border-carbon-700/60'} flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <div>
            <span class="text-carbon-400">Net Canopy Cover Change (${baseEpoch.year} → ${currentEpoch.year}):</span>
            <span class="text-white font-bold ml-1">${parseFloat(coverDelta) >= 0 ? '+' : ''}${coverDelta}%</span>
          </div>
          <div>
            <span class="text-carbon-400">Biomass Delta:</span>
            <span class="text-carbon-300 font-bold ml-1">${parseFloat(agbdDelta) >= 0 ? '+' : ''}${agbdDelta} Mg/ha</span>
          </div>
          <div class="${isSimulated ? 'text-amber-300' : 'text-emerald-300'} font-semibold">
            ${isSimulated ? '⚠ Illustrative Simulated Projection — Not an Observed Measurement' : '✓ Observed Reference Composite (Demo Dataset)'}
          </div>
        </div>
      </div>
    `;
  }

  renderExplainTab() {
    const b = this.selectedBiome;
    const fp = this.selectedFootprint;
    const feats = MODEL_EVALUATION.featureImportance;

    // Grounded proportional explanation based on model SHAP weights + selected location's inputs
    const contributions = feats.map(f => {
      const mgHaShare = +((b.meanAgbd * f.importance) / 100).toFixed(1);
      return { ...f, mgHaShare };
    });

    return `
      <div>
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-carbon-700/40">
          <div>
            <div class="text-xs font-mono text-carbon-300 uppercase tracking-wider font-semibold mb-1">F. Explain My Prediction</div>
            <h3 class="font-display text-2xl font-bold text-white">Why Did the Model Predict ${b.meanAgbd} Mg/ha?</h3>
          </div>
          <span class="px-3 py-1 rounded-lg text-xs font-mono bg-carbon-900 text-carbon-200 border border-carbon-600/50">
            SHAP Benchmark Weights • Demo Reference
          </span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7 space-y-4">
            ${contributions.map(c => `
              <div>
                <div class="flex justify-between items-center text-xs font-mono mb-1">
                  <span class="text-white font-medium">${c.name}</span>
                  <span class="text-carbon-300 font-bold">${c.importance}% (~${c.mgHaShare} Mg/ha share)</span>
                </div>
                <div class="w-full bg-carbon-950 rounded-full h-2.5 overflow-hidden border border-carbon-800">
                  <div class="bg-gradient-to-r from-carbon-500 to-carbon-300 h-2.5 rounded-full transition-all duration-500" style="width: ${Math.min(100, c.importance * 2.4)}%"></div>
                </div>
                <div class="text-[10px] font-mono text-carbon-400 mt-0.5">${c.category}</div>
              </div>
            `).join('')}
          </div>

          <div class="lg:col-span-5 space-y-4">
            <div class="p-5 rounded-xl bg-carbon-950/80 border border-carbon-700/60">
              <div class="text-xs font-mono uppercase text-satellite-cyan font-bold mb-2">Plain-Language Explanation</div>
              <p class="text-xs sm:text-sm text-emerald-100/85 leading-relaxed mb-3">
                In <strong>${b.name}</strong>, the primary driver is vertical canopy height measured by NASA GEDI (<strong class="text-carbon-300">RH98 = ${fp.rh98} m</strong>, biome avg <strong>${b.canopyAvg}</strong>), which accounts for <strong>38.4%</strong> of global model explanatory weight.
              </p>
              <p class="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                Copernicus Sentinel-2 Red-Edge &amp; vegetation indices (<strong class="text-emerald-300">NDVI = ${fp.ndvi}</strong>) contribute another <strong>33.1%</strong> combined weight to extrapolate across areas between LiDAR tracks, while terrain slope (<strong>${b.slopeDeg}°</strong>) influences uncertainty width (<strong>±${b.uncertaintyHalfWidth} Mg/ha</strong>).
              </p>
            </div>
            <div class="p-3.5 rounded-xl bg-carbon-900/70 border border-carbon-700/50 text-[11px] font-mono text-carbon-300">
              Shot Inspected: <span class="text-white font-bold">${fp.id}</span> • Sensitivity ${fp.sensitivity}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderSimulatorTab() {
    const b = this.selectedBiome;
    const baseAgbd = b.meanAgbd;
    const baseHalf = b.uncertaintyHalfWidth;

    // Simple transparent directional sensitivity formula (strictly labeled as simulation!)
    const coverFactor = 1 + (this.simCoverDelta / 100) * 0.85;
    const heightFactor = 1 + (this.simHeightDelta / b.canopyAvgNum) * 0.9;
    const simAgbd = Math.max(10, +(baseAgbd * coverFactor * heightFactor).toFixed(1));
    const simHalf = Math.max(8, +(baseHalf * (1 + (this.simCloudNoise - 15) / 100)).toFixed(1));
    const deltaPct = (((simAgbd - baseAgbd) / baseAgbd) * 100).toFixed(1);

    return `
      <div>
        <div class="p-4 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs font-mono text-amber-200 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <strong>⚠ HYPOTHETICAL SIMULATION ONLY:</strong> Adjusting sliders produces illustrative directional comparisons — NOT actual satellite predictions or calibrated model outputs.
          </div>
          <button type="button" id="sim-reset-btn" class="px-3 py-1 rounded bg-amber-500/25 hover:bg-amber-500/40 text-amber-100 border border-amber-400/40 shrink-0 cursor-pointer">
            Reset Sliders
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-6 space-y-5">
            <div>
              <div class="flex justify-between text-xs font-mono mb-1.5">
                <span class="text-carbon-200">Hypothetical Canopy Cover Change</span>
                <span class="text-white font-bold">${this.simCoverDelta >= 0 ? '+' : ''}${this.simCoverDelta}%</span>
              </div>
              <input type="range" id="sim-cover-slider" min="-40" max="40" step="5" value="${this.simCoverDelta}" class="w-full accent-[#159875] cursor-pointer">
              <div class="flex justify-between text-[10px] font-mono text-carbon-400 mt-1">
                <span>-40% (Loss)</span><span>0% (Baseline)</span><span>+40% (Restoration)</span>
              </div>
            </div>

            <div>
              <div class="flex justify-between text-xs font-mono mb-1.5">
                <span class="text-carbon-200">Hypothetical Canopy Height Shift</span>
                <span class="text-white font-bold">${this.simHeightDelta >= 0 ? '+' : ''}${this.simHeightDelta} m</span>
              </div>
              <input type="range" id="sim-height-slider" min="-10" max="10" step="1" value="${this.simHeightDelta}" class="w-full accent-[#64CBA5] cursor-pointer">
              <div class="flex justify-between text-[10px] font-mono text-carbon-400 mt-1">
                <span>-10 m</span><span>0 m</span><span>+10 m</span>
              </div>
            </div>

            <div>
              <div class="flex justify-between text-xs font-mono mb-1.5">
                <span class="text-carbon-200">Simulated Cloud / Observation Noise</span>
                <span class="text-satellite-cyan font-bold">${this.simCloudNoise}%</span>
              </div>
              <input type="range" id="sim-cloud-slider" min="0" max="60" step="5" value="${this.simCloudNoise}" class="w-full accent-[#38BDF8] cursor-pointer">
              <div class="flex justify-between text-[10px] font-mono text-carbon-400 mt-1">
                <span>0% (Clear)</span><span>15% (Nominal)</span><span>60% (Heavy Cloud)</span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="p-5 rounded-xl bg-carbon-950/80 border border-carbon-800">
              <div class="text-[11px] font-mono text-carbon-400 uppercase mb-1">Reference Baseline</div>
              <div class="font-display text-3xl font-extrabold text-white mb-1">${baseAgbd} <span class="text-xs font-mono text-carbon-300">Mg/ha</span></div>
              <div class="text-xs font-mono text-carbon-200 mb-3">Carbon: ${(baseAgbd * 0.47).toFixed(1)} tC/ha</div>
              <div class="text-[11px] font-mono text-satellite-cyan">Interval Width: ±${baseHalf} Mg/ha</div>
            </div>

            <div class="p-5 rounded-xl bg-carbon-900/70 border border-amber-500/40">
              <div class="text-[11px] font-mono text-amber-300 uppercase mb-1">Simulated Scenario</div>
              <div class="font-display text-3xl font-extrabold text-white mb-1">${simAgbd} <span class="text-xs font-mono text-carbon-300">Mg/ha</span></div>
              <div class="text-xs font-mono ${parseFloat(deltaPct) >= 0 ? 'text-emerald-300' : 'text-rose-300'} mb-3">
                Change: ${parseFloat(deltaPct) >= 0 ? '+' : ''}${deltaPct}% (${(simAgbd * 0.47).toFixed(1)} tC/ha)
              </div>
              <div class="text-[11px] font-mono text-amber-200">Simulated Width: ±${simHalf} Mg/ha</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderQualityTab() {
    return `
      <div>
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-carbon-700/40">
          <div>
            <div class="text-xs font-mono text-carbon-300 uppercase tracking-wider font-semibold mb-1">H. Data Quality Intelligence</div>
            <h3 class="font-display text-2xl font-bold text-white">NASA GEDI &amp; Sentinel-2 Coverage &amp; Suitability</h3>
          </div>
          <span class="px-3 py-1 rounded-lg text-xs font-mono bg-carbon-900 text-carbon-200 border border-carbon-600/50">
            Reference Quality Audit (Demo)
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr class="border-b border-carbon-700/60 text-carbon-300 uppercase text-[11px]">
                <th class="py-3 pr-4">Forest Region</th>
                <th class="py-3 px-3">GEDI Shots</th>
                <th class="py-3 px-3">GEDI Valid %</th>
                <th class="py-3 px-3">S2 Cloud-Free %</th>
                <th class="py-3 px-3">Missing Data %</th>
                <th class="py-3 pl-3">Prediction Suitability</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-carbon-800/70">
              ${BIOMES.map(b => {
                const dq = b.dataQuality;
                const isSelected = b.id === this.selectedBiome.id;
                return `
                  <tr class="${isSelected ? 'bg-carbon-800/45' : 'hover:bg-carbon-900/40'} transition-colors">
                    <td class="py-3.5 pr-4 font-sans font-bold text-white">${b.name}</td>
                    <td class="py-3.5 px-3 text-carbon-200">${dq.gediShotCount.toLocaleString()}</td>
                    <td class="py-3.5 px-3 text-emerald-300 font-bold">${dq.gediValidRate}%</td>
                    <td class="py-3.5 px-3 text-satellite-cyan">${dq.sentinelCloudFreePct}%</td>
                    <td class="py-3.5 px-3 text-amber-300">${dq.missingDataPct}%</td>
                    <td class="py-3.5 pl-3">
                      <span class="px-2 py-0.5 rounded bg-carbon-900 border border-carbon-600/50 text-carbon-200 font-bold mr-2">${dq.suitabilityGrade}</span>
                      <span class="text-emerald-100/80 font-sans">${dq.suitability}</span>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  renderCompareTab() {
    const regA = BIOMES.find(b => b.id === this.compareAId) || BIOMES[0];
    const regB = BIOMES.find(b => b.id === this.compareBId) || BIOMES[1];
    const maxAgbd = 520;

    const metrics = [
      { label: 'Mean Biomass (Mg/ha)', a: regA.meanAgbd, b: regB.meanAgbd, max: maxAgbd, unit: 'Mg/ha' },
      { label: 'Average Canopy (m)', a: regA.canopyAvgNum, b: regB.canopyAvgNum, max: 60, unit: 'm' },
      { label: 'Forest Cover (%)', a: regA.forestCoverNum, b: regB.forestCoverNum, max: 100, unit: '%' },
      { label: '90% Uncertainty (±Mg/ha)', a: regA.uncertaintyHalfWidth, b: regB.uncertaintyHalfWidth, max: 40, unit: 'Mg/ha' },
      { label: 'GEDI Valid Rate (%)', a: regA.dataQuality.gediValidRate, b: regB.dataQuality.gediValidRate, max: 100, unit: '%' }
    ];

    return `
      <div>
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-carbon-700/40">
          <div>
            <div class="text-xs font-mono text-carbon-300 uppercase tracking-wider font-semibold mb-1">I. Forest Region Comparison</div>
            <h3 class="font-display text-2xl font-bold text-white">Side-by-Side Biomass, Quality &amp; Uncertainty</h3>
          </div>

          <div class="flex flex-wrap items-center gap-3 text-xs font-mono">
            <select id="compare-a-select" class="px-3 py-2 rounded-xl bg-carbon-900 border border-carbon-500/50 text-white">
              ${BIOMES.map(b => `<option value="${b.id}" ${b.id === regA.id ? 'selected' : ''}>Region A: ${b.name}</option>`).join('')}
            </select>
            <span class="text-carbon-400 font-bold">VS</span>
            <select id="compare-b-select" class="px-3 py-2 rounded-xl bg-carbon-900 border border-satellite-cyan/50 text-white">
              ${BIOMES.map(b => `<option value="${b.id}" ${b.id === regB.id ? 'selected' : ''}>Region B: ${b.name}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <!-- Visual Bar Comparisons -->
          <div class="lg:col-span-7 space-y-5">
            ${metrics.map(m => `
              <div>
                <div class="flex justify-between text-xs font-mono mb-1.5">
                  <span class="text-white font-semibold">${m.label}</span>
                  <span class="text-carbon-300">${m.a} ${m.unit} vs ${m.b} ${m.unit}</span>
                </div>
                <div class="space-y-1.5">
                  <div class="flex items-center gap-2">
                    <span class="text-[10px] font-mono text-carbon-300 w-16 truncate">${regA.name.split(' ')[0]}</span>
                    <div class="flex-1 bg-carbon-950 rounded-full h-2.5 overflow-hidden">
                      <div class="bg-carbon-400 h-2.5 rounded-full transition-all duration-500" style="width: ${Math.min(100, (m.a / m.max) * 100)}%"></div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-[10px] font-mono text-satellite-cyan w-16 truncate">${regB.name.split(' ')[0]}</span>
                    <div class="flex-1 bg-carbon-950 rounded-full h-2.5 overflow-hidden">
                      <div class="bg-satellite-cyan h-2.5 rounded-full transition-all duration-500" style="width: ${Math.min(100, (m.b / m.max) * 100)}%"></div>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Comparison Table -->
          <div class="lg:col-span-5 p-5 rounded-xl bg-carbon-950/80 border border-carbon-800 text-xs font-mono space-y-3">
            <div class="text-carbon-300 font-bold uppercase tracking-wider pb-2 border-b border-carbon-800">Summary Comparison</div>
            <div class="flex justify-between py-1 border-b border-carbon-800/60">
              <span class="text-carbon-400">Region A:</span>
              <span class="text-carbon-300 font-bold">${regA.name}</span>
            </div>
            <div class="flex justify-between py-1 border-b border-carbon-800/60">
              <span class="text-carbon-400">Region B:</span>
              <span class="text-satellite-cyan font-bold">${regB.name}</span>
            </div>
            <div class="flex justify-between py-1 border-b border-carbon-800/60">
              <span class="text-carbon-400">Carbon Density:</span>
              <span class="text-white">${regA.carbonDensity} vs ${regB.carbonDensity}</span>
            </div>
            <div class="flex justify-between py-1 border-b border-carbon-800/60">
              <span class="text-carbon-400">Data Quality Grade:</span>
              <span class="text-white">${regA.dataQuality.suitabilityGrade} vs ${regB.dataQuality.suitabilityGrade}</span>
            </div>
            <div class="flex justify-between py-1">
              <span class="text-carbon-400">Terrain Slope:</span>
              <span class="text-white">${regA.slopeDeg}° vs ${regB.slopeDeg}°</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  setupEvents() {
    const tabBtns = this.container.querySelectorAll('.analysis-tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.getAttribute('data-analysis-tab');
        this.render();
      });
    });

    const epochBtns = this.container.querySelectorAll('.epoch-btn');
    epochBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.selectedEpochIdx = parseInt(btn.getAttribute('data-epoch-idx'), 10);
        this.render();
      });
    });

    const covSlider = this.container.querySelector('#sim-cover-slider');
    if (covSlider) covSlider.addEventListener('input', (e) => { this.simCoverDelta = parseInt(e.target.value, 10); this.render(); });

    const hSlider = this.container.querySelector('#sim-height-slider');
    if (hSlider) hSlider.addEventListener('input', (e) => { this.simHeightDelta = parseInt(e.target.value, 10); this.render(); });

    const cldSlider = this.container.querySelector('#sim-cloud-slider');
    if (cldSlider) cldSlider.addEventListener('input', (e) => { this.simCloudNoise = parseInt(e.target.value, 10); this.render(); });

    const simReset = this.container.querySelector('#sim-reset-btn');
    if (simReset) {
      simReset.addEventListener('click', () => {
        this.simCoverDelta = 0;
        this.simHeightDelta = 0;
        this.simCloudNoise = 15;
        this.render();
      });
    }

    const selA = this.container.querySelector('#compare-a-select');
    if (selA) selA.addEventListener('change', (e) => { this.compareAId = e.target.value; this.render(); });

    const selB = this.container.querySelector('#compare-b-select');
    if (selB) selB.addEventListener('change', (e) => { this.compareBId = e.target.value; this.render(); });

    const biomeSel = this.container.querySelector('#analysis-biome-select');
    if (biomeSel) {
      biomeSel.addEventListener('change', (e) => {
        this.setSelection(e.target.value);
        this.onLocationChange(this.selectedBiome.id, this.selectedFootprint.id);
      });
    }
  }
}
