/**
 * CarbonFusion AI — Key Platform Statistics & Performance Metrics
 */

import { PLATFORM_METRICS } from '../data/mockData.js';

export function renderKeyStats(container, state) {
  const m = PLATFORM_METRICS;

  const html = `
    <section id="stats" class="py-12 relative z-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header & Demo Data Disclosure -->
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-carbon-700/40">
          <div>
            <div class="inline-flex items-center gap-2 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-1">
              <span class="w-2 h-2 rounded-full bg-carbon-400"></span>
              Core System Telemetry
            </div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-white dark:text-white light:text-carbon-950">
              Spatially Validated Model Benchmarks
            </h2>
          </div>
          <div class="mt-3 md:mt-0 flex items-center gap-2">
            <span class="px-2.5 py-1 rounded-md text-[11px] font-mono bg-carbon-800/80 text-carbon-200 border border-carbon-600/40">
              * Reference / Demo Benchmark Metrics
            </span>
          </div>
        </div>

        <!-- 4 Metric Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <!-- Card 1: Held-out Observations -->
          <div class="glass-card p-6 flex flex-col justify-between group hover:border-carbon-400 transition-all duration-300">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono uppercase tracking-wider text-emerald-200/80 font-medium">Held-out Observations</span>
                <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-carbon-700/60 text-carbon-300 border border-carbon-500/30">
                  Spatial Block
                </span>
              </div>
              <div class="flex items-baseline gap-2 mb-2">
                <span class="font-display text-3xl sm:text-4xl font-extrabold text-white dark:text-white light:text-carbon-950 tracking-tight">
                  ${m.heldOutObservations.value}
                </span>
                <span class="text-sm font-mono text-carbon-300">${m.heldOutObservations.unit}</span>
              </div>
              <p class="text-xs text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 leading-relaxed">
                ${m.heldOutObservations.description}
              </p>
            </div>
            
            <div class="mt-5 pt-4 border-t border-carbon-700/40 flex items-center justify-between text-xs">
              <span class="text-carbon-300 font-mono text-[11px] flex items-center gap-1">
                <svg class="w-3.5 h-3.5 text-carbon-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                </svg>
                ${m.heldOutObservations.trend}
              </span>
              <span class="text-carbon-400 font-mono text-[10px]">${m.heldOutObservations.status}</span>
            </div>
          </div>

          <!-- Card 2: Mean Predicted Biomass -->
          <div class="glass-card p-6 flex flex-col justify-between group hover:border-carbon-400 transition-all duration-300">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono uppercase tracking-wider text-emerald-200/80 font-medium">Mean Predicted Biomass</span>
                <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-carbon-700/60 text-carbon-300 border border-carbon-500/30">
                  AGBD Density
                </span>
              </div>
              <div class="flex items-baseline gap-2 mb-2">
                <span class="font-display text-3xl sm:text-4xl font-extrabold text-white dark:text-white light:text-carbon-950 tracking-tight">
                  ${m.meanPredictedBiomass.value}
                </span>
                <span class="text-sm font-mono text-carbon-300">${m.meanPredictedBiomass.unit}</span>
              </div>
              <p class="text-xs text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 leading-relaxed">
                ${m.meanPredictedBiomass.description}
              </p>
            </div>
            
            <div class="mt-5 pt-4 border-t border-carbon-700/40 flex items-center justify-between text-xs">
              <span class="text-carbon-300 font-mono text-[11px] flex items-center gap-1">
                <svg class="w-3.5 h-3.5 text-carbon-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                ${m.meanPredictedBiomass.trend}
              </span>
              <span class="text-carbon-400 font-mono text-[10px]">${m.meanPredictedBiomass.status}</span>
            </div>
          </div>

          <!-- Card 3: Internal Coverage -->
          <div class="glass-card p-6 flex flex-col justify-between group hover:border-carbon-400 transition-all duration-300">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono uppercase tracking-wider text-emerald-200/80 font-medium">Internal Coverage</span>
                <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                  Target: 90%
                </span>
              </div>
              <div class="flex items-baseline gap-2 mb-2">
                <span class="font-display text-3xl sm:text-4xl font-extrabold text-carbon-300 tracking-tight">
                  ${m.internalCoverage.value}
                </span>
                <span class="text-xs font-mono text-emerald-200/80">empirical rate</span>
              </div>
              <p class="text-xs text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 leading-relaxed">
                ${m.internalCoverage.description}
              </p>
            </div>
            
            <!-- Progress Bar Visualizer -->
            <div class="mt-4">
              <div class="w-full bg-carbon-800 rounded-full h-1.5 overflow-hidden">
                <div class="bg-gradient-to-r from-carbon-500 to-carbon-300 h-1.5 rounded-full" style="width: 91.4%"></div>
              </div>
            </div>

            <div class="mt-3 pt-3 border-t border-carbon-700/40 flex items-center justify-between text-xs">
              <span class="text-carbon-300 font-mono text-[11px]">${m.internalCoverage.trend}</span>
              <span class="text-carbon-400 font-mono text-[10px]">${m.internalCoverage.status}</span>
            </div>
          </div>

          <!-- Card 4: Mean Interval Width -->
          <div class="glass-card p-6 flex flex-col justify-between group hover:border-carbon-400 transition-all duration-300">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono uppercase tracking-wider text-emerald-200/80 font-medium">Mean Interval Width</span>
                <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-satellite-cyan/15 text-satellite-cyan border border-satellite-cyan/30">
                  Sharpness
                </span>
              </div>
              <div class="flex items-baseline gap-2 mb-2">
                <span class="font-display text-3xl sm:text-4xl font-extrabold text-white dark:text-white light:text-carbon-950 tracking-tight">
                  ${m.meanIntervalWidth.value}
                </span>
                <span class="text-sm font-mono text-carbon-300">${m.meanIntervalWidth.unit}</span>
              </div>
              <p class="text-xs text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 leading-relaxed">
                ${m.meanIntervalWidth.description}
              </p>
            </div>
            
            <div class="mt-5 pt-4 border-t border-carbon-700/40 flex items-center justify-between text-xs">
              <span class="text-satellite-cyan font-mono text-[11px] flex items-center gap-1">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                ${m.meanIntervalWidth.trend}
              </span>
              <span class="text-carbon-400 font-mono text-[10px]">${m.meanIntervalWidth.status}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  `;

  container.innerHTML = html;
}
