/**
 * CarbonFusion AI — Research & Technology Component
 */

import { RESEARCH_PIPELINE } from '../data/mockData.js';

export function renderResearchTech(container, state) {
  const steps = RESEARCH_PIPELINE;

  const html = `
    <section id="technology" class="py-20 relative z-20">
      
      <!-- Subtle Ambient Glow -->
      <div class="glow-effect-bg w-[500px] h-[500px] bg-carbon-600/10 top-1/2 left-0"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Section Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-4">
            <span class="w-2 h-2 rounded-full bg-carbon-400"></span>
            Scientific Foundations
          </div>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white dark:text-white light:text-carbon-950 tracking-tight mb-4">
            Research & Technology Architecture
          </h2>
          <p class="text-base sm:text-lg text-emerald-100/80 dark:text-emerald-100/80 light:text-carbon-700 leading-relaxed font-light">
            Combining orbital physics, radiative transfer principles, and rigorous statistical learning to deliver the next generation of forest carbon intelligence.
          </p>
        </div>

        <!-- 5-Step Pipeline Deep Dive Cards -->
        <div class="space-y-6 mb-16">
          ${steps.map((s, idx) => `
            <div class="glass-card p-6 sm:p-8 border-carbon-600/30 hover:border-carbon-400 transition-all duration-300">
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-xl bg-carbon-800/80 border border-carbon-500/40 flex items-center justify-center font-display font-extrabold text-xl text-carbon-300 shrink-0">
                    ${s.step}
                  </div>
                  <div>
                    <div class="text-xs font-mono text-carbon-300 uppercase tracking-wider mb-1">${s.subtitle}</div>
                    <h3 class="font-display text-xl sm:text-2xl font-bold text-white mb-2">${s.title}</h3>
                    <p class="text-xs sm:text-sm text-emerald-100/70 leading-relaxed max-w-3xl font-light">
                      ${s.details}
                    </p>
                  </div>
                </div>

                <div class="md:text-right shrink-0">
                  <span class="px-3 py-1 rounded-full text-xs font-mono bg-carbon-900/80 text-carbon-200 border border-carbon-700/60 block md:inline-block">
                    ${s.sensor}
                  </span>
                </div>

              </div>
            </div>
          `).join('')}
        </div>

        <!-- Dual Technical Comparison: NASA GEDI vs Sentinel-2 MSI -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          <!-- NASA GEDI Card -->
          <div class="glass-panel rounded-2xl p-6 sm:p-8 border-carbon-500/30">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl bg-carbon-800 flex items-center justify-center text-carbon-300">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <div>
                <h4 class="font-display text-xl font-bold text-white">NASA GEDI LiDAR (ISS)</h4>
                <div class="text-xs font-mono text-carbon-300">Global Ecosystem Dynamics Investigation</div>
              </div>
            </div>
            <ul class="space-y-2.5 text-xs font-mono text-emerald-100/80">
              <li class="flex items-center justify-between py-1 border-b border-carbon-800">
                <span class="text-carbon-400">Measurement Type:</span>
                <span class="text-white">Active 1064nm Waveform Laser</span>
              </li>
              <li class="flex items-center justify-between py-1 border-b border-carbon-800">
                <span class="text-carbon-400">Footprint Diameter:</span>
                <span class="text-white">~25 meters circular footprint</span>
              </li>
              <li class="flex items-center justify-between py-1 border-b border-carbon-800">
                <span class="text-carbon-400">Canopy Metrics:</span>
                <span class="text-satellite-cyan font-bold">RH50, RH75, RH98 (98th percentile height)</span>
              </li>
              <li class="flex items-center justify-between py-1 border-b border-carbon-800">
                <span class="text-carbon-400">Orbit Inclination:</span>
                <span class="text-white">51.6° (Coverage 51.6° N to 51.6° S)</span>
              </li>
              <li class="flex items-center justify-between py-1">
                <span class="text-carbon-400">Key Quality Gate:</span>
                <span class="text-emerald-300">Beam Sensitivity &gt; 0.98</span>
              </li>
            </ul>
          </div>

          <!-- Sentinel-2 MSI Card -->
          <div class="glass-panel rounded-2xl p-6 sm:p-8 border-carbon-500/30">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl bg-carbon-800 flex items-center justify-center text-satellite-cyan">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"/>
                </svg>
              </div>
              <div>
                <h4 class="font-display text-xl font-bold text-white">Copernicus Sentinel-2 (MSI)</h4>
                <div class="text-xs font-mono text-satellite-cyan">High-Resolution Multi-Spectral Instrument</div>
              </div>
            </div>
            <ul class="space-y-2.5 text-xs font-mono text-emerald-100/80">
              <li class="flex items-center justify-between py-1 border-b border-carbon-800">
                <span class="text-carbon-400">Measurement Type:</span>
                <span class="text-white">Passive Multi-Spectral Reflectance (13 bands)</span>
              </li>
              <li class="flex items-center justify-between py-1 border-b border-carbon-800">
                <span class="text-carbon-400">Spatial Resolution:</span>
                <span class="text-white">10m (B2, B3, B4, B8) / 20m (Red-Edge, SWIR)</span>
              </li>
              <li class="flex items-center justify-between py-1 border-b border-carbon-800">
                <span class="text-carbon-400">Photosynthetic Indices:</span>
                <span class="text-satellite-cyan font-bold">NDVI, EVI, NDRE (Red-Edge Chlorophyll)</span>
              </li>
              <li class="flex items-center justify-between py-1 border-b border-carbon-800">
                <span class="text-carbon-400">Constellation Revisit:</span>
                <span class="text-white">5 days (Sentinel-2A + Sentinel-2B)</span>
              </li>
              <li class="flex items-center justify-between py-1">
                <span class="text-carbon-400">Key Quality Gate:</span>
                <span class="text-emerald-300">Cloud Probability Mask &lt; 15%</span>
              </li>
            </ul>
          </div>

        </div>

        <!-- Scientific Mathematical Formulations Box -->
        <div class="glass-card p-6 sm:p-8 border-carbon-600/30">
          <div class="flex items-center justify-between pb-3 mb-6 border-b border-carbon-700/40">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-carbon-300 font-semibold">Mathematical Foundations</span>
              <h4 class="font-display text-lg font-bold text-white">Conformal Inference & Biomass Allometry</h4>
            </div>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-carbon-800 text-carbon-200">
              Distribution-Free Non-Conformity
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono">
            
            <div class="p-4 rounded-xl bg-carbon-950/70 border border-carbon-800/80">
              <div class="text-carbon-300 font-bold mb-2">01. Conformal Non-Conformity Score</div>
              <div class="p-3 rounded bg-carbon-900/90 text-carbon-200 font-bold text-sm mb-2 text-center border border-carbon-700/40">
                R_i = | y_i - μ̂(X_i) | / σ̂(X_i)
              </div>
              <p class="text-[11px] text-emerald-100/70 leading-relaxed font-sans">
                Normalized residual score accounting for heteroscedastic variance σ̂(X_i) across varying terrain slopes and canopy heights.
              </p>
            </div>

            <div class="p-4 rounded-xl bg-carbon-950/70 border border-carbon-800/80">
              <div class="text-carbon-300 font-bold mb-2">02. Biomass-to-Carbon Conversion</div>
              <div class="p-3 rounded bg-carbon-900/90 text-carbon-200 font-bold text-sm mb-2 text-center border border-carbon-700/40">
                Carbon Stock (tC/ha) = 0.47 × AGBD (Mg/ha)
              </div>
              <p class="text-[11px] text-emerald-100/70 leading-relaxed font-sans">
                Standard IPCC carbon fraction of dry matter in woody biomass (47%), providing direct translation to carbon offsets.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  `;

  container.innerHTML = html;
}
