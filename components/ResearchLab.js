/**
 * CarbonFusion AI — Research Lab & Model Testing Playground
 * Combines interactive Spatial vs Random split evaluation, observed vs predicted
 * scatter visualizations, and the 5-stage GEDI + Sentinel-2 technology pipeline.
 */

import { MODEL_EVALUATION, RESEARCH_PIPELINE } from '../data/mockData.js';

export class ResearchLab {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.evalMode = 'spatial'; // 'spatial' | 'random'
    this.showTechPipeline = false;
    this.render();
  }

  render() {
    const evalData = MODEL_EVALUATION;
    const isSpatial = this.evalMode === 'spatial';
    const activeMetrics = isSpatial ? evalData.metrics.spatiallyHeldOut : evalData.metrics.randomSplitBenchmark;
    const steps = RESEARCH_PIPELINE;

    this.container.innerHTML = `
      <section id="research-lab" class="py-2 relative z-20">
        <div class="glow-effect-bg w-[500px] h-[500px] bg-carbon-500/10 top-10 left-10"></div>

        <div class="max-w-7xl mx-auto relative z-10">
          
          <!-- Section Header -->
          <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-6 pb-4 border-b border-carbon-700/40 gap-4">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-2.5">
                <span class="w-2 h-2 rounded-full bg-carbon-400"></span>
                Research Lab — Model Testing Playground
              </div>
              <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-carbon-950">
                Model Evaluation &amp; Spatial Validation
              </h2>
              <p class="text-sm text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 mt-1 max-w-2xl">
                Test how spatially held-out evaluation (>50 km block buffer) protects against inflated accuracy from spatial autocorrelation.
              </p>
            </div>

            <!-- Interactive Evaluation Mode Switcher -->
            <div class="flex items-center gap-1.5 bg-carbon-900/80 p-1.5 rounded-xl border border-carbon-700/60">
              <button type="button" data-eval-mode="spatial" class="eval-mode-btn px-3.5 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                isSpatial
                  ? 'bg-carbon-500 text-carbon-950 font-extrabold shadow-glow-sm'
                  : 'text-carbon-200 hover:text-white'
              }">
                Spatial Block Hold-Out
              </button>
              <button type="button" data-eval-mode="random" class="eval-mode-btn px-3.5 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                !isSpatial
                  ? 'bg-rose-500/85 text-white font-extrabold'
                  : 'text-carbon-200 hover:text-white'
              }">
                Naïve Random Split
              </button>
            </div>
          </div>

          <!-- Active Evaluation Mode Readout Banner -->
          <div class="glass-panel rounded-2xl p-6 sm:p-8 border-carbon-500/30 mb-10">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div class="lg:col-span-7">
                <div class="text-xs font-mono ${isSpatial ? 'text-satellite-cyan' : 'text-rose-300'} uppercase tracking-wider mb-2 font-semibold">
                  ${isSpatial ? '✓ Spatially Held-Out Validation Active (Recommended)' : '⚠ Spatial Leakage Benchmark (Over-Optimistic)'}
                </div>
                <h3 class="font-display text-xl sm:text-2xl font-bold text-white mb-3">
                  ${isSpatial ? 'True Geographic Generalization Across Unseen Blocks' : 'Why Random Train/Test Splits Inflate R² in Forestry'}
                </h3>
                <p class="text-xs sm:text-sm text-emerald-100/80 leading-relaxed font-light mb-4">
                  ${isSpatial
                    ? 'By isolating evaluation tiles with a >50 km geographic buffer, CarbonFusion AI reports honest generalization performance rather than memorizing neighboring forest pixels.'
                    : evalData.metrics.randomSplitBenchmark.note}
                </p>
                <div class="grid grid-cols-3 gap-3 text-xs font-mono">
                  <div class="p-3 rounded-xl bg-carbon-900/80 border border-carbon-700/60">
                    <span class="text-carbon-400 block text-[10px]">R² Score (Demo)</span>
                    <span class="${isSpatial ? 'text-carbon-300' : 'text-rose-300'} font-extrabold text-xl">${activeMetrics.r2}</span>
                  </div>
                  <div class="p-3 rounded-xl bg-carbon-900/80 border border-carbon-700/60">
                    <span class="text-carbon-400 block text-[10px]">RMSE (Demo)</span>
                    <span class="text-white font-extrabold text-xl">${activeMetrics.rmse}</span>
                  </div>
                  <div class="p-3 rounded-xl bg-carbon-900/80 border border-carbon-700/60">
                    <span class="text-carbon-400 block text-[10px]">MAE (Demo)</span>
                    <span class="text-white font-extrabold text-xl">${activeMetrics.mae}</span>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-5 space-y-3">
                <div class="glass-card p-4 border-carbon-700/60">
                  <div class="flex justify-between text-xs font-mono mb-1">
                    <span class="text-carbon-300">90% Conformal Coverage</span>
                    <span class="text-emerald-300 font-bold">${evalData.metrics.spatiallyHeldOut.coverage90}%</span>
                  </div>
                  <div class="w-full bg-carbon-900 rounded-full h-1.5 overflow-hidden">
                    <div class="bg-emerald-400 h-1.5 rounded-full" style="width: 91.4%"></div>
                  </div>
                </div>
                <div class="glass-card p-4 border-carbon-700/60">
                  <div class="flex justify-between text-xs font-mono mb-1">
                    <span class="text-carbon-300">Mean Interval Width (Demo)</span>
                    <span class="text-satellite-cyan font-bold">${evalData.metrics.spatiallyHeldOut.meanWidth} Mg/ha</span>
                  </div>
                  <div class="w-full bg-carbon-900 rounded-full h-1.5 overflow-hidden">
                    <div class="bg-satellite-cyan h-1.5 rounded-full" style="width: 64%"></div>
                  </div>
                </div>
                <button type="button" id="toggle-tech-pipeline-btn" class="w-full px-4 py-2.5 rounded-xl text-xs font-mono text-carbon-200 hover:text-white bg-carbon-900/80 hover:bg-carbon-800 border border-carbon-600/50 transition-colors cursor-pointer">
                  ${this.showTechPipeline ? 'Hide Sensor & Pipeline Specs ▲' : 'Inspect GEDI + Sentinel-2 Architecture ▼'}
                </button>
              </div>

            </div>
          </div>

          <!-- Scatter Plot & Feature Importance -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
            
            <div class="lg:col-span-7 glass-card p-6 border-carbon-600/30">
              <div class="flex items-center justify-between mb-4 pb-3 border-b border-carbon-700/40">
                <div>
                  <span class="text-xs font-mono uppercase tracking-wider text-carbon-300 font-semibold">Observed vs Predicted</span>
                  <h4 class="font-display text-lg font-bold text-white">Biomass Calibration Scatter (Demo Reference)</h4>
                </div>
                <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-carbon-800 text-carbon-200">1:1 Line &amp; 90% Bounds</span>
              </div>

              <div class="relative w-full aspect-[4/3] max-h-[350px] bg-carbon-950/70 rounded-xl p-4 border border-carbon-800/80">
                <svg class="w-full h-full" viewBox="0 0 500 380">
                  <line x1="60" y1="320" x2="460" y2="320" stroke="rgba(21, 152, 117, 0.25)" stroke-width="1"/>
                  <line x1="60" y1="240" x2="460" y2="240" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>
                  <line x1="60" y1="160" x2="460" y2="160" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>
                  <line x1="60" y1="80" x2="460" y2="80" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>
                  <line x1="60" y1="40" x2="60" y2="320" stroke="rgba(21, 152, 117, 0.25)" stroke-width="1"/>
                  <line x1="60" y1="320" x2="460" y2="40" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5,5"/>
                  <polygon points="60,320 460,10 460,70 60,320" fill="rgba(100, 203, 165, 0.08)"/>
                  ${evalData.scatterData.map(pt => {
                    const x = 60 + (pt.observed / 550) * 400;
                    const y = 320 - (pt.predicted / 550) * 280;
                    const yLower = 320 - (pt.lower / 550) * 280;
                    const yUpper = 320 - (pt.upper / 550) * 280;
                    return `
                      <line x1="${x}" y1="${yLower}" x2="${x}" y2="${yUpper}" stroke="rgba(100, 203, 165, 0.45)" stroke-width="1.5"/>
                      <circle cx="${x}" cy="${y}" r="4.5" fill="#64cba5" stroke="#040e0d" stroke-width="1.5">
                        <title>Observed: ${pt.observed} Mg/ha | Predicted: ${pt.predicted} Mg/ha | 90% CI: [${pt.lower} - ${pt.upper}]</title>
                      </circle>
                    `;
                  }).join('')}
                  <text x="260" y="355" fill="#a7f3d0" font-size="11" font-family="JetBrains Mono" text-anchor="middle">Observed Reference Biomass (Mg/ha)</text>
                  <text x="20" y="180" fill="#a7f3d0" font-size="11" font-family="JetBrains Mono" text-anchor="middle" transform="rotate(-90 20 180)">Predicted Biomass (Mg/ha)</text>
                </svg>
              </div>
            </div>

            <div class="lg:col-span-5 glass-card p-6 border-carbon-600/30 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-4 pb-3 border-b border-carbon-700/40">
                  <div>
                    <span class="text-xs font-mono uppercase tracking-wider text-carbon-300 font-semibold">Feature Contribution</span>
                    <h4 class="font-display text-lg font-bold text-white">Model Feature Importance</h4>
                  </div>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-carbon-800 text-carbon-200">SHAP Weights</span>
                </div>
                <div class="space-y-4">
                  ${evalData.featureImportance.map(feat => `
                    <div>
                      <div class="flex justify-between items-center text-xs font-mono mb-1">
                        <span class="text-white font-medium">${feat.name}</span>
                        <span class="text-carbon-300 font-bold">${feat.importance}%</span>
                      </div>
                      <div class="w-full bg-carbon-900 rounded-full h-2 overflow-hidden">
                        <div class="bg-gradient-to-r from-carbon-500 to-carbon-300 h-2 rounded-full" style="width: ${feat.importance * 2.4}%"></div>
                      </div>
                      <div class="text-[10px] font-mono text-carbon-400 mt-0.5">${feat.category}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="mt-6 pt-4 border-t border-carbon-700/40 text-[11px] font-mono text-emerald-100/70">
                GEDI waveform canopy height (RH98 &amp; RH50) combined with Sentinel-2 Red-Edge bands drives global predictions.
              </div>
            </div>

          </div>

          <!-- Collapsible 5-Step Scientific Pipeline & Sensor Comparison -->
          ${this.showTechPipeline ? `
            <div class="space-y-4">
              ${steps.map(s => `
                <div class="glass-card p-5 border-carbon-600/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div class="flex items-start gap-4">
                    <div class="w-10 h-10 rounded-xl bg-carbon-800 border border-carbon-500/40 flex items-center justify-center font-display font-bold text-lg text-carbon-300 shrink-0">
                      ${s.step}
                    </div>
                    <div>
                      <div class="text-[10px] font-mono text-carbon-300 uppercase">${s.subtitle}</div>
                      <h4 class="font-display text-base font-bold text-white">${s.title}</h4>
                      <p class="text-xs text-emerald-100/75 mt-1">${s.details}</p>
                    </div>
                  </div>
                  <span class="px-3 py-1 rounded-full text-xs font-mono bg-carbon-900 text-carbon-200 border border-carbon-700/60 shrink-0">${s.sensor}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}

        </div>
      </section>
    `;

    this.setupEvents();
  }

  setupEvents() {
    const modeBtns = this.container.querySelectorAll('.eval-mode-btn');
    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.evalMode = btn.getAttribute('data-eval-mode');
        this.render();
      });
    });

    const toggleTech = this.container.querySelector('#toggle-tech-pipeline-btn');
    if (toggleTech) {
      toggleTech.addEventListener('click', () => {
        this.showTechPipeline = !this.showTechPipeline;
        this.render();
      });
    }
  }
}
