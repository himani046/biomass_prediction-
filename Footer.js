/**
 * CarbonFusion AI — Footer Component
 */

export function renderFooter(container, state, onStateChange) {
  const html = `
    <footer class="relative z-20 border-t border-carbon-700/40 bg-carbon-950/90 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          <div class="lg:col-span-2">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-carbon-500 to-carbon-700 p-0.5 shadow-glow-sm">
                <div class="w-full h-full bg-carbon-900 rounded-[10px] flex items-center justify-center">
                  <svg class="w-5 h-5 text-carbon-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                  </svg>
                </div>
              </div>
              <span class="font-display font-bold text-lg text-white">
                CARBON<span class="text-carbon-300">FUSION</span> AI
              </span>
            </div>
            
            <p class="text-xs text-emerald-100/70 max-w-sm leading-relaxed mb-6 font-light">
              Uncertainty-Aware Forest Biomass and Carbon Intelligence. Fusing NASA GEDI LiDAR and Sentinel-2 satellite imagery with calibrated conformal inference.
            </p>

            <div class="flex items-center gap-3 text-xs font-mono text-carbon-300">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Demo Reference Interface Active</span>
            </div>
          </div>

          <div>
            <h4 class="text-xs font-mono uppercase tracking-widest text-carbon-300 font-semibold mb-4">Platform</h4>
            <ul class="space-y-2.5 text-xs font-mono">
              <li><a href="#hero" class="text-emerald-100/80 hover:text-white transition-colors">Home</a></li>
              <li><a href="#forest-intelligence" class="text-emerald-100/80 hover:text-white transition-colors">Forest Intelligence</a></li>
              <li><a href="#uncertainty-explorer" class="text-emerald-100/80 hover:text-white transition-colors">Uncertainty Explorer</a></li>
              <li><a href="#carbon-passport" class="text-emerald-100/80 hover:text-white transition-colors">Carbon Passport</a></li>
              <li><a href="#forest-analysis" class="text-emerald-100/80 hover:text-white transition-colors">Forest Analysis</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-xs font-mono uppercase tracking-widest text-carbon-300 font-semibold mb-4">Science &amp; Lab</h4>
            <ul class="space-y-2.5 text-xs font-mono">
              <li><a href="#research-lab" class="text-emerald-100/80 hover:text-white transition-colors">Research Lab</a></li>
              <li><a href="https://gedi.umd.edu/" target="_blank" rel="noopener" class="text-emerald-100/80 hover:text-white transition-colors">NASA GEDI (ISS)</a></li>
              <li><a href="https://sentinels.copernicus.eu/" target="_blank" rel="noopener" class="text-emerald-100/80 hover:text-white transition-colors">Copernicus Sentinel-2</a></li>
              <li><a href="#about" class="text-emerald-100/80 hover:text-white transition-colors">About CarbonFusion AI</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-xs font-mono uppercase tracking-widest text-carbon-300 font-semibold mb-4">Session &amp; Info</h4>
            <ul class="space-y-2.5 text-xs font-mono">
              <li>
                <button id="footer-replay-intro-btn" type="button" class="text-carbon-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer">
                  <span>↻ Replay 3D Intro</span>
                </button>
              </li>
              <li><span class="text-carbon-400">One Intro Per Session</span></li>
              <li><span class="text-carbon-400">Demo Reference Mode</span></li>
            </ul>
          </div>

        </div>

        <div class="pt-8 border-t border-carbon-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-emerald-100/60">
          <div>
            © 2026 CarbonFusion AI. Built for Uncertainty-Aware Forest &amp; Carbon Intelligence.
          </div>
          <div class="text-[11px] text-carbon-400">
            * Reference metrics, predictions, and simulations are clearly marked demo outputs.
          </div>
        </div>

      </div>
    </footer>
  `;

  container.innerHTML = html;
}
