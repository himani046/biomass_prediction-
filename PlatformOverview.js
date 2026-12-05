/**
 * CarbonFusion AI — Platform Overview Component
 */

export function renderPlatformOverview(container, state) {
  const html = `
    <section id="overview" class="py-20 relative z-20">
      
      <!-- Ambient Glow Orb -->
      <div class="glow-effect-bg w-[500px] h-[500px] bg-carbon-600/10 top-1/3 right-10"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Section Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-4">
            <span class="w-2 h-2 rounded-full bg-carbon-400"></span>
            Integrated Remote Sensing & AI
          </div>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white dark:text-white light:text-carbon-950 tracking-tight mb-4">
            Spaceborne LiDAR Meets Multi-Spectral Intelligence
          </h2>
          <p class="text-base sm:text-lg text-emerald-100/80 dark:text-emerald-100/80 light:text-carbon-700 leading-relaxed font-light">
            Traditional optical satellites only capture the top of the canopy, while discrete laser altimetry is spatially sparse. 
            <strong class="font-semibold text-carbon-200 dark:text-carbon-200 light:text-carbon-900">CarbonFusion AI</strong> bridges this fundamental divide through an uncertainty-aware fusion architecture.
          </p>
        </div>

        <!-- 4 Technology Pillar Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          <!-- Pillar 1 -->
          <div class="glass-card p-6 border-carbon-600/30 hover:border-carbon-400 flex flex-col justify-between group">
            <div>
              <div class="w-12 h-12 rounded-xl bg-carbon-800/80 border border-carbon-500/30 flex items-center justify-center mb-5 text-carbon-300 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <div class="text-xs font-mono text-carbon-300 uppercase tracking-wider mb-1">Vertical Profiling</div>
              <h3 class="font-display text-lg font-bold text-white dark:text-white light:text-carbon-950 mb-2">
                NASA GEDI Full-Waveform
              </h3>
              <p class="text-xs text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 leading-relaxed">
                Extracts precise 3D canopy height (RH98, RH75, RH50) and subsurface structural metrics from 25-meter full-waveform LiDAR footprints onboard the ISS.
              </p>
            </div>
            <div class="mt-4 pt-4 border-t border-carbon-700/40 text-[11px] font-mono text-carbon-300">
              Sensor: 1064nm Nd:YAG Laser
            </div>
          </div>

          <!-- Pillar 2 -->
          <div class="glass-card p-6 border-carbon-600/30 hover:border-carbon-400 flex flex-col justify-between group">
            <div>
              <div class="w-12 h-12 rounded-xl bg-carbon-800/80 border border-carbon-500/30 flex items-center justify-center mb-5 text-satellite-cyan group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </div>
              <div class="text-xs font-mono text-satellite-cyan uppercase tracking-wider mb-1">Spatial Continuity</div>
              <h3 class="font-display text-lg font-bold text-white dark:text-white light:text-carbon-950 mb-2">
                Copernicus Sentinel-2 MSI
              </h3>
              <p class="text-xs text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 leading-relaxed">
                Provides continuous 10m/20m surface reflectance, Red-Edge photosynthetic saturation bands, and cloud probability masks for contiguous extrapolation.
              </p>
            </div>
            <div class="mt-4 pt-4 border-t border-carbon-700/40 text-[11px] font-mono text-carbon-300">
              Resolution: 10m Contiguous Grid
            </div>
          </div>

          <!-- Pillar 3 -->
          <div class="glass-card p-6 border-carbon-600/30 hover:border-carbon-400 flex flex-col justify-between group">
            <div>
              <div class="w-12 h-12 rounded-xl bg-carbon-800/80 border border-carbon-500/30 flex items-center justify-center mb-5 text-carbon-200 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
              </div>
              <div class="text-xs font-mono text-carbon-200 uppercase tracking-wider mb-1">Scientific Integrity</div>
              <h3 class="font-display text-lg font-bold text-white dark:text-white light:text-carbon-950 mb-2">
                Spatially Held-Out ML
              </h3>
              <p class="text-xs text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 leading-relaxed">
                Evaluated exclusively across spatially isolated geographical holdout blocks (>50km buffer) to completely prevent the spatial autocorrelation leakage common in random splits.
              </p>
            </div>
            <div class="mt-4 pt-4 border-t border-carbon-700/40 text-[11px] font-mono text-carbon-300">
              Evaluation: Spatial Block CV
            </div>
          </div>

          <!-- Pillar 4 -->
          <div class="glass-card p-6 border-carbon-600/30 hover:border-carbon-400 flex flex-col justify-between group">
            <div>
              <div class="w-12 h-12 rounded-xl bg-carbon-800/80 border border-carbon-500/30 flex items-center justify-center mb-5 text-emerald-400 group-hover:scale-110 transition-transform">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <div class="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1">Verifiable Risk</div>
              <h3 class="font-display text-lg font-bold text-white dark:text-white light:text-carbon-950 mb-2">
                Calibrated Uncertainty
              </h3>
              <p class="text-xs text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 leading-relaxed">
                Every biomass prediction is bounded by distribution-free conformal prediction intervals, outputting guaranteed confidence intervals that adapt to canopy complexity.
              </p>
            </div>
            <div class="mt-4 pt-4 border-t border-carbon-700/40 text-[11px] font-mono text-carbon-300">
              Guarantees: Conformal Inference
            </div>
          </div>

        </div>

        <!-- Interactive Sensor Fusion Pipeline Diagram -->
        <div class="glass-panel rounded-2xl p-6 sm:p-8 border-carbon-500/30">
          <div class="flex flex-col lg:flex-row items-center justify-between gap-6 mb-8">
            <div>
              <span class="text-xs font-mono uppercase tracking-widest text-carbon-300 font-semibold">End-to-End Processing Architecture</span>
              <h3 class="font-display text-xl sm:text-2xl font-bold text-white dark:text-white light:text-carbon-950">
                Data Fusion & Uncertainty Propagation Pipeline
              </h3>
            </div>
            <div class="flex items-center gap-2 text-xs font-mono text-carbon-300">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Fully Auditable Workflow</span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            
            <!-- Step 1 -->
            <div class="bg-carbon-900/60 rounded-xl p-4 border border-carbon-700/60 relative">
              <div class="text-xs font-mono text-carbon-400 mb-1">01 • INGESTION</div>
              <div class="font-bold text-sm text-white mb-1">Raw GEDI & S2 Data</div>
              <p class="text-[11px] text-emerald-100/70 leading-normal">
                Querying NASA Earthdata GEDI L2A/L4A and Copernicus ESA Sentinel-2 L2A tiles.
              </p>
            </div>

            <!-- Step 2 -->
            <div class="bg-carbon-900/60 rounded-xl p-4 border border-carbon-700/60 relative">
              <div class="text-xs font-mono text-carbon-400 mb-1">02 • FILTERING</div>
              <div class="font-bold text-sm text-white mb-1">Quality Screening</div>
              <p class="text-[11px] text-emerald-100/70 leading-normal">
                Filtering solar background noise, beam sensitivity &gt;0.98, cloud probability &lt;15%.
              </p>
            </div>

            <!-- Step 3 -->
            <div class="bg-carbon-900/60 rounded-xl p-4 border border-carbon-700/60 relative">
              <div class="text-xs font-mono text-carbon-400 mb-1">03 • PARTITIONING</div>
              <div class="font-bold text-sm text-white mb-1">Spatial Holdout Blocks</div>
              <p class="text-[11px] text-emerald-100/70 leading-normal">
                Clustering spatial holdout zones with 50km geographical buffer boundaries.
              </p>
            </div>

            <!-- Step 4 -->
            <div class="bg-carbon-900/60 rounded-xl p-4 border border-carbon-700/60 relative">
              <div class="text-xs font-mono text-carbon-400 mb-1">04 • INFERENCE</div>
              <div class="font-bold text-sm text-white mb-1">Gradient Boost Ensemble</div>
              <p class="text-[11px] text-emerald-100/70 leading-normal">
                Predicting Aboveground Biomass Density (AGBD Mg/ha) across contiguous 10m grid.
              </p>
            </div>

            <!-- Step 5 -->
            <div class="bg-carbon-900/60 rounded-xl p-4 border border-emerald-500/40 relative shadow-glow-sm">
              <div class="text-xs font-mono text-emerald-300 mb-1">05 • CALIBRATION</div>
              <div class="font-bold text-sm text-white mb-1">Conformal Interval</div>
              <p class="text-[11px] text-emerald-100/70 leading-normal">
                Generating distribution-free interval bounds [q_lower, q_upper] at target 90% confidence.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  `;

  container.innerHTML = html;
}
