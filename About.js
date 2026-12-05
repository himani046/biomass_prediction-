/**
 * CarbonFusion AI — About Component
 */

export function renderAbout(container, state) {
  const html = `
    <section id="about" class="py-20 relative z-20">
      
      <!-- Subtle Glow Orb -->
      <div class="glow-effect-bg w-[500px] h-[500px] bg-carbon-400/10 bottom-10 right-10"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Column: Mission & Vision (7 Cols) -->
          <div class="lg:col-span-7">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-4">
              <span class="w-2 h-2 rounded-full bg-carbon-400"></span>
              Mission & Impact
            </div>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white dark:text-white light:text-carbon-950 tracking-tight mb-6">
              Restoring Integrity to Global Forest Carbon
            </h2>
            <div class="space-y-4 text-emerald-100/80 dark:text-emerald-100/80 light:text-carbon-800 leading-relaxed font-light text-sm sm:text-base">
              <p>
                Forests absorb one-third of global carbon emissions each year, making them our planet's greatest natural defense against climate change. Yet voluntary carbon markets and forest conservation initiatives have been crippled by severe measurement uncertainty and inaccurate point-estimate baselines.
              </p>
              <p>
                <strong class="font-semibold text-carbon-200 dark:text-carbon-200 light:text-carbon-900">CarbonFusion AI</strong> was created to solve this challenge. By fusing spaceborne LiDAR measurements from the International Space Station with Sentinel-2 multi-spectral satellites and pairing them with distribution-free conformal inference, we provide verifiable, uncertainty-bounded carbon estimates that project developers and carbon registries can trust.
              </p>
              <p>
                Our core philosophy is simple: <em class="text-carbon-300 font-normal">No prediction is complete without its calibrated uncertainty bounds.</em>
              </p>
            </div>

            <!-- 3 Core Principles -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-carbon-700/40">
              <div class="p-3.5 rounded-xl bg-carbon-900/60 border border-carbon-800">
                <div class="text-xs font-mono text-carbon-400 mb-1">01 • RIGOR</div>
                <div class="font-bold text-white text-sm mb-1">No Spatial Leakage</div>
                <p class="text-[11px] text-emerald-100/70">Strictly held-out spatial blocks protect real-world generalization.</p>
              </div>

              <div class="p-3.5 rounded-xl bg-carbon-900/60 border border-carbon-800">
                <div class="text-xs font-mono text-satellite-cyan mb-1">02 • BOUNDS</div>
                <div class="font-bold text-white text-sm mb-1">Calibrated Risk</div>
                <p class="text-[11px] text-emerald-100/70">Conformal intervals ensure 90%+ guaranteed coverage.</p>
              </div>

              <div class="p-3.5 rounded-xl bg-carbon-900/60 border border-carbon-800">
                <div class="text-xs font-mono text-emerald-400 mb-1">03 • CLARITY</div>
                <div class="font-bold text-white text-sm mb-1">Open Science</div>
                <p class="text-[11px] text-emerald-100/70">Transparent data pipelines based on NASA and Copernicus standards.</p>
              </div>
            </div>

          </div>

          <!-- Right Column: Carbon Verification Card & Hackathon Callout (5 Cols) -->
          <div class="lg:col-span-5 flex flex-col gap-6">
            
            <div class="glass-panel rounded-2xl p-6 sm:p-8 border-carbon-500/30">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-carbon-500 to-carbon-700 p-0.5 shadow-glow-sm">
                  <div class="w-full h-full bg-carbon-900 rounded-[10px] flex items-center justify-center">
                    <svg class="w-5 h-5 text-carbon-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                      <path d="M2 17l10 5 10-5"/>
                      <path d="M2 12l10 5 10-5"/>
                    </svg>
                  </div>
                </div>
                <div>
                  <h4 class="font-display text-lg font-bold text-white">CarbonFusion AI</h4>
                  <div class="text-xs font-mono text-carbon-300">Hackathon Innovation Initiative</div>
                </div>
              </div>

              <p class="text-xs text-emerald-100/80 leading-relaxed mb-6 font-light">
                Developed as a cutting-edge AI climate-tech demonstration to showcase how spaceborne active sensing and machine learning can modernize planetary carbon monitoring.
              </p>

              <div class="space-y-3 text-xs font-mono">
                <div class="flex justify-between items-center py-1.5 border-b border-carbon-800">
                  <span class="text-carbon-400">Primary Domain:</span>
                  <span class="text-white">Earth Observation & Climate AI</span>
                </div>
                <div class="flex justify-between items-center py-1.5 border-b border-carbon-800">
                  <span class="text-carbon-400">Sensors Supported:</span>
                  <span class="text-white">NASA GEDI L2A/L4A, Sentinel-2 MSI</span>
                </div>
                <div class="flex justify-between items-center py-1.5 border-b border-carbon-800">
                  <span class="text-carbon-400">Inference Mode:</span>
                  <span class="text-emerald-300">Conformal Spatial Process</span>
                </div>
                <div class="flex justify-between items-center py-1.5">
                  <span class="text-carbon-400">Data Designation:</span>
                  <span class="text-satellite-cyan">Reference Demo Data</span>
                </div>
              </div>

              <!-- Scientific Disclaimer Notice -->
              <div class="mt-6 p-3 rounded-xl bg-carbon-950/70 border border-carbon-700/50 text-[11px] font-mono text-carbon-300">
                <div class="font-bold text-white mb-0.5">Scientific Transparency Notice:</div>
                Visualizations in this prototype utilize verified domain reference parameters. All sample metrics are demonstrative for hackathon evaluation and clearly labeled.
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  `;

  container.innerHTML = html;
}
