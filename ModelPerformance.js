/**
 * CarbonFusion AI — Model Performance & Spatially Held-Out Evaluation
 */

import { MODEL_EVALUATION } from '../data/mockData.js';

export function renderModelPerformance(container, state) {
  const evalData = MODEL_EVALUATION;
  const metrics = evalData.metrics.spatiallyHeldOut;
  const benchmark = evalData.metrics.randomSplitBenchmark;

  const html = `
    <section id="performance" class="py-20 relative z-20">
      
      <!-- Subtle Glow Orb -->
      <div class="glow-effect-bg w-[500px] h-[500px] bg-carbon-500/10 top-10 left-10"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Section Header -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-12 pb-4 border-b border-carbon-700/40 gap-4">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-3">
              <span class="w-2 h-2 rounded-full bg-carbon-400"></span>
              Rigorous Machine Learning Validation
            </div>
            <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-white dark:text-white light:text-carbon-950">
              Model Performance & Spatial Generalization
            </h2>
            <p class="text-sm text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 mt-1 max-w-2xl">
              Evaluating climate AI models on spatially held-out test blocks eliminates the illusion of high R² caused by spatial autocorrelation.
            </p>
          </div>

          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-lg text-xs font-mono bg-carbon-800/80 text-carbon-200 border border-carbon-600/40">
              * Reference / Demo Validation Data
            </span>
          </div>
        </div>

        <!-- Spatial Hold-out vs Random Split Comparison Banner -->
        <div class="glass-panel rounded-2xl p-6 sm:p-8 border-carbon-500/30 mb-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div class="lg:col-span-7">
              <div class="flex items-center gap-2 text-xs font-mono text-satellite-cyan uppercase tracking-wider mb-2 font-semibold">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
                The Spatial Autocorrelation Fallacy in Remote Sensing
              </div>
              <h3 class="font-display text-xl sm:text-2xl font-bold text-white mb-3">
                Why Conventional Random CV Produces False Confidence
              </h3>
              <p class="text-xs sm:text-sm text-emerald-100/80 leading-relaxed font-light mb-4">
                In environmental data, neighboring pixels share nearly identical canopy, soil, and climate. When using traditional random train/test splits, test pixels sit immediately adjacent to training pixels, leaking geographical context and falsely reporting inflated accuracy. 
                <strong class="font-semibold text-carbon-200">CarbonFusion AI</strong> strictly evaluates on geographically disjoint blocks (>50km buffer).
              </p>
              
              <div class="grid grid-cols-2 gap-4 text-xs font-mono">
                <div class="p-3 rounded-xl bg-carbon-900/80 border border-carbon-700/60">
                  <span class="text-carbon-400 block text-[11px]">Spatially Held-Out R²</span>
                  <span class="text-carbon-300 font-extrabold text-xl">0.742</span>
                  <span class="text-[10px] text-emerald-300 block mt-0.5">True Generalization</span>
                </div>
                <div class="p-3 rounded-xl bg-carbon-900/80 border border-rose-900/40">
                  <span class="text-rose-400 block text-[11px]">Naïve Random Split R²</span>
                  <span class="text-rose-300 font-extrabold text-xl">0.918</span>
                  <span class="text-[10px] text-rose-400 block mt-0.5">Artificially Inflated</span>
                </div>
              </div>
            </div>

            <div class="lg:col-span-5 flex flex-col gap-3">
              <div class="glass-card p-4 border-carbon-700/60">
                <div class="flex justify-between items-center text-xs font-mono mb-1">
                  <span class="text-carbon-300">Root Mean Square Error (RMSE)</span>
                  <span class="text-white font-bold">${metrics.rmse} Mg/ha</span>
                </div>
                <div class="w-full bg-carbon-900 rounded-full h-1.5 overflow-hidden">
                  <div class="bg-carbon-400 h-1.5 rounded-full" style="width: 76%"></div>
                </div>
              </div>

              <div class="glass-card p-4 border-carbon-700/60">
                <div class="flex justify-between items-center text-xs font-mono mb-1">
                  <span class="text-carbon-300">Mean Absolute Error (MAE)</span>
                  <span class="text-white font-bold">${metrics.mae} Mg/ha</span>
                </div>
                <div class="w-full bg-carbon-900 rounded-full h-1.5 overflow-hidden">
                  <div class="bg-carbon-300 h-1.5 rounded-full" style="width: 68%"></div>
                </div>
              </div>

              <div class="glass-card p-4 border-carbon-700/60">
                <div class="flex justify-between items-center text-xs font-mono mb-1">
                  <span class="text-carbon-300">90% Coverage Accuracy</span>
                  <span class="text-emerald-300 font-bold">${metrics.coverage90}%</span>
                </div>
                <div class="w-full bg-carbon-900 rounded-full h-1.5 overflow-hidden">
                  <div class="bg-emerald-400 h-1.5 rounded-full" style="width: 91.4%"></div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <!-- Interactive Charts: Scatter Plot & Feature Importance -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <!-- Left: Scatter Plot (Observed vs Predicted Biomass) (7 Cols) -->
          <div class="lg:col-span-7 glass-card p-6 border-carbon-600/30">
            <div class="flex items-center justify-between mb-4 pb-3 border-b border-carbon-700/40">
              <div>
                <span class="text-xs font-mono uppercase tracking-wider text-carbon-300 font-semibold">Validation Calibration Plot</span>
                <h4 class="font-display text-lg font-bold text-white">Observed vs Predicted Biomass (Mg/ha)</h4>
              </div>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-carbon-800 text-carbon-200">
                1:1 Line & 90% Bounds
              </span>
            </div>

            <!-- SVG Scatter Chart -->
            <div class="relative w-full aspect-[4/3] max-h-[360px] bg-carbon-950/70 rounded-xl p-4 border border-carbon-800/80">
              <svg class="w-full h-full" viewBox="0 0 500 380">
                <!-- Grid Lines -->
                <line x1="60" y1="320" x2="460" y2="320" stroke="rgba(21, 152, 117, 0.2)" stroke-width="1"/>
                <line x1="60" y1="240" x2="460" y2="240" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="60" y1="160" x2="460" y2="160" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="60" y1="80" x2="460" y2="80" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>

                <line x1="60" y1="40" x2="60" y2="320" stroke="rgba(21, 152, 117, 0.2)" stroke-width="1"/>
                <line x1="160" y1="40" x2="160" y2="320" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="260" y1="40" x2="260" y2="320" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="360" y1="40" x2="360" y2="320" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="460" y1="40" x2="460" y2="320" stroke="rgba(21, 152, 117, 0.15)" stroke-width="1" stroke-dasharray="3,3"/>

                <!-- 1:1 Identity Reference Line (Ideal Fit) -->
                <line x1="60" y1="320" x2="460" y2="40" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5,5"/>

                <!-- 90% Confidence Interval Envelope -->
                <polygon points="60,320 460,10 460,70 60,320" fill="rgba(100, 203, 165, 0.08)"/>

                <!-- Data Scatter Points with Vertical Error Bars -->
                ${evalData.scatterData.map(pt => {
                  const x = 60 + (pt.observed / 550) * 400;
                  const y = 320 - (pt.predicted / 550) * 280;
                  const yLower = 320 - (pt.lower / 550) * 280;
                  const yUpper = 320 - (pt.upper / 550) * 280;

                  return `
                    <!-- Error Bar -->
                    <line x1="${x}" y1="${yLower}" x2="${x}" y2="${yUpper}" stroke="rgba(100, 203, 165, 0.4)" stroke-width="1.5"/>
                    <line x1="${x - 3}" y1="${yLower}" x2="${x + 3}" y2="${yLower}" stroke="rgba(100, 203, 165, 0.5)" stroke-width="1"/>
                    <line x1="${x - 3}" y1="${yUpper}" x2="${x + 3}" y2="${yUpper}" stroke="rgba(100, 203, 165, 0.5)" stroke-width="1"/>
                    
                    <!-- Center Point -->
                    <circle cx="${x}" cy="${y}" r="4" fill="#64cba5" stroke="#040e0d" stroke-width="1.5" class="hover:r-6 cursor-pointer transition-all">
                      <title>Observed: ${pt.observed} Mg/ha\nPredicted: ${pt.predicted} Mg/ha\n90% CI: [${pt.lower} – ${pt.upper}]</title>
                    </circle>
                  `;
                }).join('')}

                <!-- Axis Labels -->
                <text x="260" y="355" fill="#a7f3d0" font-size="11" font-family="JetBrains Mono" text-anchor="middle">Observed GEDI Biomass (Mg/ha)</text>
                <text x="20" y="180" fill="#a7f3d0" font-size="11" font-family="JetBrains Mono" text-anchor="middle" transform="rotate(-90 20 180)">Predicted Biomass (Mg/ha)</text>

                <!-- Axis Tick Numbers -->
                <text x="60" y="335" fill="#6ee7b7" font-size="9" font-family="JetBrains Mono" text-anchor="middle">0</text>
                <text x="160" y="335" fill="#6ee7b7" font-size="9" font-family="JetBrains Mono" text-anchor="middle">150</text>
                <text x="260" y="335" fill="#6ee7b7" font-size="9" font-family="JetBrains Mono" text-anchor="middle">300</text>
                <text x="360" y="335" fill="#6ee7b7" font-size="9" font-family="JetBrains Mono" text-anchor="middle">450</text>
                <text x="460" y="335" fill="#6ee7b7" font-size="9" font-family="JetBrains Mono" text-anchor="middle">600</text>
              </svg>
            </div>
            
            <div class="mt-3 flex items-center justify-between text-xs font-mono text-carbon-300">
              <span class="flex items-center gap-2">
                <span class="w-3 h-0.5 bg-satellite-cyan inline-block"></span> 1:1 Reference Line
              </span>
              <span class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-carbon-300 inline-block"></span> Validation Footprint
              </span>
              <span class="flex items-center gap-2">
                <span class="w-3 h-2 bg-carbon-400/20 inline-block"></span> 90% Confidence Band
              </span>
            </div>
          </div>

          <!-- Right: Feature Importance (5 Cols) -->
          <div class="lg:col-span-5 glass-card p-6 border-carbon-600/30 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4 pb-3 border-b border-carbon-700/40">
                <div>
                  <span class="text-xs font-mono uppercase tracking-wider text-carbon-300 font-semibold">Feature Contribution</span>
                  <h4 class="font-display text-lg font-bold text-white">Sensor Predictor Importance</h4>
                </div>
                <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-carbon-800 text-carbon-200">
                  SHAP Weights
                </span>
              </div>

              <div class="space-y-4">
                ${evalData.featureImportance.map(feat => `
                  <div>
                    <div class="flex justify-between items-center text-xs font-mono mb-1">
                      <span class="text-white font-medium">${feat.name}</span>
                      <span class="text-carbon-300 font-bold">${feat.importance}%</span>
                    </div>
                    <div class="w-full bg-carbon-900 rounded-full h-2 overflow-hidden">
                      <div class="bg-gradient-to-r from-carbon-500 to-carbon-300 h-2 rounded-full" style="width: ${feat.importance * 2.5}%"></div>
                    </div>
                    <div class="text-[10px] font-mono text-carbon-400 mt-0.5">${feat.category}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="mt-6 pt-4 border-t border-carbon-700/40 text-[11px] font-mono text-emerald-100/70">
              Waveform canopy metrics (RH98 & RH50) provide the highest structural predictive power, complemented by Sentinel-2 Red Edge chlorophyll absorption.
            </div>
          </div>

        </div>

      </div>
    </section>
  `;

  container.innerHTML = html;
}
