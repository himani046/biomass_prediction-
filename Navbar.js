/**
 * CarbonFusion AI — Navigation Header with Clean 7-Item Structure & Light/Dark Mode
 */

export function renderNavbar(container, state, onStateChange) {
  const isDark = state.theme === 'dark';

  const navItems = [
    { href: '#hero', label: 'Home', id: 'hero' },
    { href: '#forest-intelligence', label: 'Forest Intelligence', id: 'forest-intelligence', pulse: true },
    { href: '#uncertainty-explorer', label: 'Uncertainty Explorer', id: 'uncertainty-explorer' },
    { href: '#carbon-passport', label: 'Carbon Passport', id: 'carbon-passport' },
    { href: '#forest-analysis', label: 'Forest Analysis', id: 'forest-analysis' },
    { href: '#research-lab', label: 'Research Lab', id: 'research-lab' },
    { href: '#about', label: 'About', id: 'about' }
  ];

  const html = `
    <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${state.isScrolled ? 'bg-carbon-900/85 dark:bg-carbon-950/90 backdrop-blur-md border-b border-carbon-700/40 shadow-glow-sm' : 'bg-transparent'}">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          
          <!-- Logo & Brand -->
          <a href="#hero" class="flex items-center gap-3 group focus:outline-none shrink-0">
            <div class="relative w-10 h-10 rounded-xl bg-gradient-to-br from-carbon-500 to-carbon-700 p-0.5 shadow-glow-sm group-hover:shadow-glow transition-all duration-300">
              <div class="w-full h-full bg-carbon-900 rounded-[10px] flex items-center justify-center overflow-hidden">
                <svg class="w-6 h-6 text-carbon-300 transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#64cba5"/>
                  <path d="M2 17l10 5 10-5" stroke="#159875"/>
                  <path d="M2 12l10 5 10-5" stroke="#38bdf8"/>
                </svg>
              </div>
            </div>
            <div class="flex flex-col">
              <span class="font-display font-bold text-lg tracking-wider text-white dark:text-white light:text-carbon-900 group-hover:text-carbon-300 transition-colors">
                CARBON<span class="text-carbon-300 font-extrabold">FUSION</span><span class="text-xs ml-1 px-1.5 py-0.5 rounded bg-carbon-700/60 text-carbon-200 border border-carbon-500/30">AI</span>
              </span>
              <span class="text-[10px] tracking-widest text-carbon-300 uppercase font-mono">Forest Carbon Intelligence</span>
            </div>
          </a>

          <!-- Desktop Navigation Links -->
          <nav class="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary Navigation">
            ${navItems.map(item => `
              <a href="${item.href}"
                 class="nav-link px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-[13px] font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                   state.activeSection === item.id
                     ? 'text-white bg-carbon-800/70 border border-carbon-500/30'
                     : 'text-emerald-100/85 hover:text-white hover:bg-carbon-800/40'
                 }">
                ${item.pulse ? '<span class="w-1.5 h-1.5 rounded-full bg-carbon-400 animate-pulse"></span>' : ''}
                <span>${item.label}</span>
              </a>
            `).join('')}
          </nav>

          <!-- Right Action Area: Theme Toggle & Launch CTA -->
          <div class="flex items-center gap-2.5">
            
            <!-- Light/Dark Mode Toggle -->
            <button id="theme-toggle-btn" type="button" class="p-2.5 rounded-xl border border-carbon-700/60 bg-carbon-850/60 hover:bg-carbon-700/60 text-carbon-200 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-carbon-400" title="Toggle Light/Dark Theme" aria-label="Toggle Light or Dark Theme">
              ${isDark ? `
                <svg class="w-5 h-5 text-amber-300 hover:rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
                </svg>
              ` : `
                <svg class="w-5 h-5 text-carbon-800 hover:-rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
                </svg>
              `}
            </button>

            <!-- Launch Platform CTA -->
            <a href="#forest-intelligence" class="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-carbon-950 bg-gradient-to-r from-carbon-300 via-carbon-200 to-carbon-100 hover:from-white hover:to-carbon-300 shadow-glow-sm hover:shadow-glow transition-all duration-200 transform hover:-translate-y-0.5 whitespace-nowrap">
              <span>Explore Map</span>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
            </a>

            <!-- Mobile / Tablet Menu Toggle Button -->
            <button id="mobile-menu-btn" type="button" class="lg:hidden p-2 rounded-lg text-carbon-200 hover:text-white bg-carbon-850/60 border border-carbon-700/60" aria-label="Toggle Navigation Menu">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile / Tablet Navigation Menu -->
        <div id="mobile-menu" class="${state.mobileMenuOpen ? 'block' : 'hidden'} lg:hidden py-4 border-t border-carbon-700/40 bg-carbon-900/95 backdrop-blur-xl rounded-b-2xl px-4 space-y-1.5">
          ${navItems.map(item => `
            <a href="${item.href}" class="mobile-nav-link block px-3 py-2 rounded-lg text-sm font-medium text-emerald-100 hover:bg-carbon-800/60">${item.label}</a>
          `).join('')}
        </div>
      </div>
    </header>
  `;

  container.innerHTML = html;

  const themeBtn = container.querySelector('#theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const newTheme = state.theme === 'dark' ? 'light' : 'dark';
      onStateChange({ theme: newTheme });
    });
  }

  const mobileBtn = container.querySelector('#mobile-menu-btn');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      onStateChange({ mobileMenuOpen: !state.mobileMenuOpen });
    });
  }

  const mobileLinks = container.querySelectorAll('.mobile-nav-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      onStateChange({ mobileMenuOpen: false });
    });
  });
}
