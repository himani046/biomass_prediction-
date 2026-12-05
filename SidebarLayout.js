/**
 * CarbonFusion AI — Multi-Page Dashboard Sidebar & Topbar Layout
 *
 * Fixed left navigation rail grouped into OVERVIEW, FOREST INTELLIGENCE,
 * ANALYSIS TOOLS, and RESEARCH, plus a compact top bar with active route title,
 * quick AI search -> #/ai-search, synced region switcher, notifications, and theme toggle.
 */

import { BIOMES } from '../data/mockData.js';

export const ROUTES = [
  {
    id: 'home',
    hash: '#/home',
    group: 'OVERVIEW',
    label: 'Home',
    title: 'Home Dashboard',
    subtitle: 'Platform overview, demo metrics & 3D mission view',
    badge: '3D',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>'
  },
  {
    id: 'forest-map',
    hash: '#/forest-map',
    group: 'FOREST INTELLIGENCE',
    label: 'Forest Map',
    title: 'Forest Intelligence Map',
    subtitle: 'Interactive GEDI footprints & Sentinel-2 region viewer',
    badge: null,
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 20l-5.447-2.724A2 2 0 012 15.488V5.512a2 2 0 011.553-1.956L9 2l6 3 5.447-1.724A2 2 0 0122 5.236v9.976a2 2 0 01-1.553 1.956L15 20l-6-3z"/>'
  },
  {
    id: 'uncertainty-explorer',
    hash: '#/uncertainty-explorer',
    group: 'FOREST INTELLIGENCE',
    label: 'Uncertainty Explorer',
    title: 'Uncertainty Explorer',
    subtitle: 'Conformal confidence intervals & 6×4 spatial uncertainty grid',
    badge: null,
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>'
  },
  {
    id: 'carbon-passport',
    hash: '#/carbon-passport',
    group: 'FOREST INTELLIGENCE',
    label: 'Carbon Passport',
    title: 'Forest Carbon Passport',
    subtitle: 'Verified site ledger & downloadable PDF audit report',
    badge: 'PDF',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>'
  },
  {
    id: 'forest-change',
    hash: '#/forest-change',
    group: 'ANALYSIS TOOLS',
    label: 'Forest Change',
    title: 'Forest Change Timeline',
    subtitle: 'Multi-epoch imagery & canopy comparison (2019–2025 demo)',
    badge: null,
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>'
  },
  {
    id: 'explain-prediction',
    hash: '#/explain-prediction',
    group: 'ANALYSIS TOOLS',
    label: 'Explain Prediction',
    title: 'Explain My Prediction',
    subtitle: 'SHAP feature drivers & canopy structural attribution',
    badge: null,
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/>'
  },
  {
    id: 'what-if-simulator',
    hash: '#/what-if-simulator',
    group: 'ANALYSIS TOOLS',
    label: 'What-if Simulator',
    title: 'What-if Climate Simulator',
    subtitle: 'Hypothetical canopy, cover & terrain sensitivity testing',
    badge: null,
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>'
  },
  {
    id: 'data-quality',
    hash: '#/data-quality',
    group: 'ANALYSIS TOOLS',
    label: 'Data Quality',
    title: 'Data Quality & Confidence',
    subtitle: 'GEDI sensitivity filters, beam quality & Sentinel cloud screening',
    badge: null,
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>'
  },
  {
    id: 'region-comparison',
    hash: '#/region-comparison',
    group: 'ANALYSIS TOOLS',
    label: 'Region Comparison',
    title: 'Region Comparison',
    subtitle: 'Side-by-side AGBD, canopy structure & confidence intervals',
    badge: null,
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>'
  },
  {
    id: 'research-lab',
    hash: '#/research-lab',
    group: 'RESEARCH',
    label: 'Research Lab',
    title: 'Research & Model Evaluation',
    subtitle: 'Spatial block hold-out validation vs naive random split',
    badge: null,
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>'
  },
  {
    id: 'ai-search',
    hash: '#/ai-search',
    group: 'RESEARCH',
    label: 'AI Forest Search',
    title: 'AI Forest Search',
    subtitle: 'Grounded query assistant over reference sites & metrics',
    badge: 'AI',
    icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>'
  }
];

export const ROUTE_GROUPS = ['OVERVIEW', 'FOREST INTELLIGENCE', 'ANALYSIS TOOLS', 'RESEARCH'];

export function getRouteMeta(routeId) {
  return ROUTES.find(r => r.id === routeId) || ROUTES[0];
}

export function renderSidebar(container, state, callbacks = {}) {
  const activeRoute = state.activeRoute || 'home';
  const selectedBiome = BIOMES.find(b => b.id === state.selectedBiomeId) || BIOMES[0];

  const groupHtml = ROUTE_GROUPS.map(groupName => {
    const items = ROUTES.filter(r => r.group === groupName);
    return `
      <div class="mb-4">
        <div class="px-3 mb-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-carbon-400/80">
          ${groupName}
        </div>
        <div class="space-y-0.5">
          ${items.map(route => {
            const isActive = route.id === activeRoute;
            return `
              <a href="${route.hash}"
                 data-route="${route.id}"
                 class="sidebar-nav-link group flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all duration-150 ${
                   isActive
                     ? 'bg-carbon-500/20 text-white border-carbon-400/50 shadow-glow-sm font-semibold'
                     : 'border-transparent text-carbon-200 hover:text-white hover:bg-carbon-800/60'
                 }">
                <span class="flex items-center gap-2.5 min-w-0">
                  <svg class="w-4 h-4 shrink-0 ${isActive ? 'text-carbon-300' : 'text-carbon-400 group-hover:text-carbon-200'}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    ${route.icon}
                  </svg>
                  <span class="truncate">${route.label}</span>
                </span>
                ${route.badge ? `
                  <span class="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold shrink-0 ${
                    isActive
                      ? 'bg-carbon-400 text-carbon-950'
                      : 'bg-carbon-800 text-carbon-300 border border-carbon-700/60'
                  }">${route.badge}</span>
                ` : ''}
              </a>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    ${state.mobileMenuOpen ? `
      <div id="sidebar-mobile-backdrop" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"></div>
    ` : ''}

    <aside id="app-sidebar"
           aria-label="Primary Sidebar Navigation"
           class="fixed inset-y-0 left-0 z-50 w-64 flex flex-col border-r border-carbon-700/40 bg-carbon-950/95 backdrop-blur-xl transition-transform duration-200 ${
             state.mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
           }">

      <!-- Brand Header -->
      <div class="h-16 px-4 flex items-center justify-between border-b border-carbon-700/40 shrink-0">
        <a href="#/home" class="flex items-center gap-2.5 min-w-0 group">
          <div class="relative w-9 h-9 rounded-xl bg-gradient-to-br from-carbon-500 to-carbon-700 flex items-center justify-center shadow-glow-sm border border-carbon-400/40 shrink-0">
            <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 2L4 7v10l8 5 8-5V7l-8-5z"/>
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 22V12m0 0l8-5m-8 5L4 7" opacity="0.6"/>
              <circle cx="12" cy="12" r="2.2" fill="#B5F0D7"/>
            </svg>
          </div>
          <div class="min-w-0">
            <div class="font-display font-bold text-base tracking-tight text-white leading-tight truncate">
              CarbonFusion <span class="text-carbon-400 font-extrabold">AI</span>
            </div>
            <div class="text-[9px] font-mono text-carbon-400 uppercase tracking-widest truncate">
              Biomass Intelligence
            </div>
          </div>
        </a>

        <button id="sidebar-mobile-close"
                type="button"
                aria-label="Close navigation menu"
                class="lg:hidden p-1.5 rounded-lg text-carbon-300 hover:text-white hover:bg-carbon-800/70">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Navigation List -->
      <nav class="flex-1 overflow-y-auto px-3 py-4">
        ${groupHtml}
      </nav>

      <!-- Active Forest Context & Replay Intro Footer -->
      <div class="p-3 border-t border-carbon-700/40 space-y-2.5 shrink-0">
        <div class="rounded-xl bg-carbon-900/80 border border-carbon-700/50 p-2.5">
          <div class="flex items-center justify-between text-[9px] font-mono uppercase tracking-wider text-carbon-400 mb-1">
            <span>Active Study Region</span>
            <span class="px-1.5 py-0.2 rounded bg-carbon-500/20 text-carbon-300">Demo</span>
          </div>
          <div class="text-xs font-semibold text-white truncate">${selectedBiome.name}</div>
          <div class="flex items-center justify-between mt-1 text-[10px] font-mono text-carbon-300">
            <span class="truncate">${selectedBiome.region}</span>
            <span class="text-carbon-400 font-bold shrink-0 ml-1">${selectedBiome.meanAgbd} Mg/ha</span>
          </div>
        </div>

        <button id="sidebar-replay-intro-btn"
                type="button"
                class="w-full px-3 py-2 rounded-xl border border-carbon-500/35 bg-carbon-900/70 hover:bg-carbon-800/80 hover:border-carbon-400 text-xs font-mono text-carbon-200 hover:text-white flex items-center justify-center gap-2 transition-colors cursor-pointer">
          <svg class="w-3.5 h-3.5 text-carbon-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
          </svg>
          <span>Replay 3D Intro</span>
        </button>
      </div>

    </aside>
  `;

  const closeMenu = () => callbacks.onCloseMobileMenu && callbacks.onCloseMobileMenu();
  const backdrop = container.querySelector('#sidebar-mobile-backdrop');
  if (backdrop) backdrop.addEventListener('click', closeMenu);
  const closeBtn = container.querySelector('#sidebar-mobile-close');
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  container.querySelectorAll('.sidebar-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (state.mobileMenuOpen && callbacks.onCloseMobileMenu) {
        callbacks.onCloseMobileMenu();
      }
    });
  });

  const replayBtn = container.querySelector('#sidebar-replay-intro-btn');
  if (replayBtn && callbacks.onReplayIntro) {
    replayBtn.addEventListener('click', () => callbacks.onReplayIntro());
  }
}

export function renderTopbar(container, state, callbacks = {}) {
  const route = getRouteMeta(state.activeRoute || 'home');
  const isLight = state.theme === 'light';

  container.innerHTML = `
    <header class="sticky top-0 z-30 h-16 px-4 sm:px-6 flex items-center justify-between gap-3 border-b border-carbon-700/40 bg-carbon-950/88 backdrop-blur-xl">

      <!-- Left: Mobile Toggle + Page Title -->
      <div class="flex items-center gap-3 min-w-0">
        <button id="mobile-sidebar-toggle-btn"
                type="button"
                aria-label="Open navigation menu"
                class="lg:hidden p-2 rounded-xl border border-carbon-700/60 bg-carbon-900/70 text-carbon-200 hover:text-white hover:border-carbon-400">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>

        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span class="hidden sm:inline-block text-[10px] font-mono uppercase tracking-widest text-carbon-400">${route.group}</span>
            <span class="hidden sm:inline-block text-carbon-600">/</span>
            <h1 id="topbar-page-title" class="font-display font-bold text-sm sm:text-base text-white truncate">
              ${route.title}
            </h1>
          </div>
          <p class="hidden md:block text-[11px] text-carbon-300 truncate">${route.subtitle}</p>
        </div>
      </div>

      <!-- Right: Quick Search, Biome Sync Selector, Notifications, Theme Toggle -->
      <div class="flex items-center gap-2 shrink-0">

        <!-- Compact Search -> routes to #/ai-search -->
        <form id="topbar-search-form" class="hidden md:flex items-center relative">
          <svg class="w-3.5 h-3.5 text-carbon-400 absolute left-3 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input id="topbar-search-input"
                 type="search"
                 placeholder="Search forests, GEDI, uncertainty..."
                 aria-label="Search forest intelligence"
                 value="${(state.searchQuery || '').replace(/"/g, '&quot;')}"
                 class="w-48 xl:w-64 pl-8 pr-3 py-1.5 rounded-xl bg-carbon-900/80 border border-carbon-700/60 focus:border-carbon-400 focus:outline-none text-xs text-white placeholder-carbon-400/70 transition-colors"/>
        </form>

        <!-- Active Region Quick Switcher -->
        <select id="topbar-biome-select"
                aria-label="Select active study forest region"
                class="hidden sm:block max-w-[165px] px-2.5 py-1.5 rounded-xl bg-carbon-900/80 border border-carbon-700/60 text-xs font-medium text-carbon-100 focus:border-carbon-400 focus:outline-none cursor-pointer">
          ${BIOMES.map(b => `
            <option value="${b.id}" ${b.id === state.selectedBiomeId ? 'selected' : ''}>${b.name}</option>
          `).join('')}
        </select>

        <!-- Notifications Popover Trigger -->
        <div class="relative">
          <button id="topbar-notif-btn"
                  type="button"
                  title="System Telemetry & Demo Notices"
                  aria-label="Notifications"
                  class="p-2 rounded-xl border border-carbon-700/60 bg-carbon-900/70 hover:bg-carbon-800/80 hover:border-carbon-400 text-carbon-200 hover:text-white transition-colors relative cursor-pointer">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
            <span class="w-2 h-2 rounded-full bg-carbon-400 absolute top-1.5 right-1.5"></span>
          </button>

          <div id="topbar-notif-popover"
               class="hidden absolute right-0 mt-2 w-72 rounded-2xl border border-carbon-700/70 bg-carbon-950/95 backdrop-blur-xl shadow-2xl p-3.5 z-50">
            <div class="flex items-center justify-between mb-2 pb-2 border-b border-carbon-700/40">
              <span class="text-xs font-bold text-white">Platform Notices</span>
              <span class="px-1.5 py-0.5 rounded bg-carbon-500/20 text-[10px] font-mono text-carbon-300">Demo Mode</span>
            </div>
            <div class="space-y-2 text-[11px]">
              <div class="p-2 rounded-lg bg-carbon-900/80 border border-carbon-700/40">
                <div class="font-semibold text-carbon-200">Reference Data Mode</div>
                <div class="text-carbon-400 mt-0.5">All biomass figures & GEDI/Sentinel-2 metrics shown are illustrative demo references.</div>
              </div>
              <div class="p-2 rounded-lg bg-carbon-900/80 border border-carbon-700/40">
                <div class="font-semibold text-carbon-200">Spatial Hold-Out Active</div>
                <div class="text-carbon-400 mt-0.5">Conformal bounds reflect spatially separated evaluation protocol.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Light/Dark Theme Toggle -->
        <button id="topbar-theme-toggle"
                type="button"
                aria-label="Toggle Light/Dark Mode"
                title="Switch Light / Dark Theme"
                class="p-2 rounded-xl border border-carbon-700/60 bg-carbon-900/70 hover:bg-carbon-800/80 hover:border-carbon-400 text-carbon-200 hover:text-white transition-colors cursor-pointer">
          ${isLight ? `
            <svg class="w-4 h-4 text-carbon-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
            </svg>
          ` : `
            <svg class="w-4 h-4 text-carbon-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
          `}
        </button>

      </div>
    </header>
  `;

  const menuToggle = container.querySelector('#mobile-sidebar-toggle-btn');
  if (menuToggle && callbacks.onToggleMobileMenu) {
    menuToggle.addEventListener('click', () => callbacks.onToggleMobileMenu());
  }

  const searchForm = container.querySelector('#topbar-search-form');
  const searchInput = container.querySelector('#topbar-search-input');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (callbacks.onSearch) {
        callbacks.onSearch(searchInput.value.trim());
      }
    });
  }

  const biomeSelect = container.querySelector('#topbar-biome-select');
  if (biomeSelect && callbacks.onBiomeChange) {
    biomeSelect.addEventListener('change', () => {
      callbacks.onBiomeChange(biomeSelect.value);
    });
  }

  const notifBtn = container.querySelector('#topbar-notif-btn');
  const notifPopover = container.querySelector('#topbar-notif-popover');
  if (notifBtn && notifPopover) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifPopover.classList.toggle('hidden');
    });
    if (!window._carbonNotifDocBound) {
      window._carbonNotifDocBound = true;
      document.addEventListener('click', (e) => {
        const pop = document.getElementById('topbar-notif-popover');
        const btn = document.getElementById('topbar-notif-btn');
        if (pop && !pop.classList.contains('hidden') && !pop.contains(e.target) && (!btn || !btn.contains(e.target))) {
          pop.classList.add('hidden');
        }
      });
    }
  }

  const themeBtn = container.querySelector('#topbar-theme-toggle');
  if (themeBtn && callbacks.onToggleTheme) {
    themeBtn.addEventListener('click', () => callbacks.onToggleTheme());
  }
}
