/**
 * CarbonFusion AI — Multi-Page Dashboard Application Entry Point
 *
 * Manages root-level CinematicIntro (once per browsing session via sessionStorage),
 * hash-based multi-page routing across 11 separate workspace views inside #page-outlet,
 * synced forest/footprint selection across all pages without replaying intro on navigation,
 * ThreeGlobe mount/destroy lifecycle, and Light/Dark theme persistence.
 */

import './main.css';
import { ROUTES, renderSidebar, renderTopbar } from './components/SidebarLayout.js';
import { renderHomeDashboard } from './components/HomeDashboard.js';
import { ThreeGlobe } from './components/ThreeGlobe.js';
import { CinematicIntro } from './components/CinematicIntro.js';
import { GeoExplorer } from './components/GeoExplorer.js';
import { UncertaintyIntelligence } from './components/UncertaintyIntelligence.js';
import { CarbonPassport } from './components/CarbonPassport.js';
import { ForestAnalysis } from './components/ForestAnalysis.js';
import { ResearchLab } from './components/ResearchLab.js';
import { AISearchPage } from './components/AISearchPage.js';
import { GEDI_FOOTPRINTS } from './data/mockData.js';

const VALID_ROUTE_IDS = new Set(ROUTES.map(r => r.id));

const ACTION_TO_ROUTE = {
  home: 'home',
  map: 'forest-map',
  'forest-map': 'forest-map',
  uncertainty: 'uncertainty-explorer',
  'uncertainty-explorer': 'uncertainty-explorer',
  passport: 'carbon-passport',
  'carbon-passport': 'carbon-passport',
  timeline: 'forest-change',
  'forest-change': 'forest-change',
  explain: 'explain-prediction',
  'explain-prediction': 'explain-prediction',
  simulator: 'what-if-simulator',
  'what-if-simulator': 'what-if-simulator',
  quality: 'data-quality',
  'data-quality': 'data-quality',
  compare: 'region-comparison',
  'region-comparison': 'region-comparison',
  research: 'research-lab',
  'research-lab': 'research-lab',
  search: 'ai-search',
  'ai-search': 'ai-search'
};

export function parseRouteFromHash(rawHash = window.location.hash) {
  const cleaned = (rawHash || '')
    .replace(/^#\/?/, '')
    .split('?')[0]
    .trim()
    .toLowerCase();

  if (!cleaned || cleaned === 'hero') return 'home';
  if (cleaned === 'forest-intelligence') return 'forest-map';
  if (cleaned === 'forest-analysis') return 'forest-change';
  if (VALID_ROUTE_IDS.has(cleaned)) return cleaned;
  return 'home';
}

class App {
  constructor() {
    this.state = {
      theme: localStorage.getItem('carbonfusion_theme') || 'light',
      mobileMenuOpen: false,
      activeRoute: parseRouteFromHash(window.location.hash),
      selectedBiomeId: 'amazon',
      selectedFootprintId: 'GEDI02_A_2023150_03_02',
      searchQuery: '',
      comparePair: { a: 'amazon', b: 'congo' }
    };

    this.threeGlobe = null;
    this.cinematicIntro = null;
    this.activePageInstance = null;

    this.init();
  }

  init() {
    this.applyTheme(this.state.theme);
    this.setupHashListener();

    const playIntro = CinematicIntro.shouldPlay(false);
    if (playIntro) {
      window.scrollTo(0, 0);
      document.body.classList.add('intro-active');
      this.renderShell();
      this.renderCurrentPage({ deferGlobeMount: true });
      this.startSessionIntro();
      return;
    }

    this.renderShell();
    this.renderCurrentPage({ deferGlobeMount: false });
  }

  applyTheme(theme) {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    localStorage.setItem('carbonfusion_theme', theme);
  }

  toggleTheme() {
    const next = this.state.theme === 'light' ? 'dark' : 'light';
    this.state.theme = next;
    this.applyTheme(next);
    this.renderShell();
  }

  setupHashListener() {
    window.addEventListener('hashchange', () => {
      const nextRoute = parseRouteFromHash(window.location.hash);
      this.state.mobileMenuOpen = false;
      if (nextRoute !== this.state.activeRoute) {
        this.state.activeRoute = nextRoute;
        window.scrollTo(0, 0);
        this.renderShell();
        this.renderCurrentPage({ deferGlobeMount: false });
      } else {
        this.renderShell();
      }
    });
  }

  navigateTo(routeId) {
    const targetRoute = ACTION_TO_ROUTE[routeId] || 'home';
    const targetHash = `#/${targetRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      this.state.activeRoute = targetRoute;
      this.state.mobileMenuOpen = false;
      window.scrollTo(0, 0);
      this.renderShell();
      this.renderCurrentPage({ deferGlobeMount: false });
    }
  }

  handleActionNavigation(actionType, payload = {}) {
    if (payload && payload.biomeId) {
      this.syncLocation(payload.biomeId, null, 'action');
    }
    if (payload && payload.a && payload.b) {
      this.state.comparePair = { a: payload.a, b: payload.b };
      this.syncLocation(payload.a, null, 'action');
    }
    const targetRoute = ACTION_TO_ROUTE[actionType] || 'home';
    this.navigateTo(targetRoute);
  }

  syncLocation(biomeId, footprintId = null, source = '') {
    if (!biomeId) return;
    this.state.selectedBiomeId = biomeId;
    if (footprintId) {
      this.state.selectedFootprintId = footprintId;
    } else {
      const matchFp = GEDI_FOOTPRINTS.find(f => f.biomeId === biomeId);
      if (matchFp) this.state.selectedFootprintId = matchFp.id;
    }

    // Always keep sidebar active region readout & topbar selector synced
    this.renderShell();

    // Update current active page component if change came from sidebar/topbar/globe
    if (source === 'topbar' || source === 'globe' || source === 'action') {
      if (this.state.activeRoute === 'home') {
        this.renderHomeSelectedReadout();
      } else if (this.activePageInstance && typeof this.activePageInstance.setSelection === 'function') {
        this.activePageInstance.setSelection(this.state.selectedBiomeId, this.state.selectedFootprintId);
      } else if (this.activePageInstance && typeof this.activePageInstance.setBiome === 'function') {
        this.activePageInstance.setBiome(this.state.selectedBiomeId);
      }
    }
  }

  renderHomeSelectedReadout() {
    if (this.state.activeRoute !== 'home') return;
    const outlet = document.getElementById('page-outlet');
    if (!outlet) return;
    // Update only text readout on Home without tearing down live WebGL canvas
    const isGlobeRunning = Boolean(this.threeGlobe && this.threeGlobe.animFrameId !== null);
    if (!isGlobeRunning) {
      this.renderCurrentPage({ deferGlobeMount: false });
      return;
    }
    const existingCanvas = document.getElementById('hero-globe-canvas');
    const canvasChild = existingCanvas ? existingCanvas.firstElementChild : null;
    this.renderHomeMarkupOnly(outlet);
    if (canvasChild) {
      const newHost = document.getElementById('hero-globe-canvas');
      if (newHost) {
        newHost.innerHTML = '';
        newHost.appendChild(canvasChild);
        if (this.threeGlobe) this.threeGlobe.activeContainer = newHost;
      }
    }
  }

  renderShell() {
    const callbacks = {
      onCloseMobileMenu: () => {
        this.state.mobileMenuOpen = false;
        this.renderSidebarOnly();
      },
      onToggleMobileMenu: () => {
        this.state.mobileMenuOpen = !this.state.mobileMenuOpen;
        this.renderSidebarOnly();
      },
      onReplayIntro: () => this.replayIntro(),
      onToggleTheme: () => this.toggleTheme(),
      onBiomeChange: (biomeId) => this.syncLocation(biomeId, null, 'topbar'),
      onSearch: (query) => {
        this.state.searchQuery = query;
        if (this.state.activeRoute === 'ai-search' && this.activePageInstance instanceof AISearchPage) {
          this.activePageInstance.runQuery(query);
          this.renderTopbarOnly();
        } else {
          this.navigateTo('ai-search');
        }
      }
    };

    this._shellCallbacks = callbacks;
    this.renderSidebarOnly();
    this.renderTopbarOnly();
  }

  renderSidebarOnly() {
    const sidebarMount = document.getElementById('sidebar-mount');
    if (sidebarMount) {
      renderSidebar(sidebarMount, this.state, this._shellCallbacks);
    }
  }

  renderTopbarOnly() {
    const topbarMount = document.getElementById('topbar-mount');
    if (topbarMount) {
      renderTopbar(topbarMount, this.state, this._shellCallbacks);
    }
  }

  destroyGlobe() {
    if (this.threeGlobe && !this.threeGlobe.introActive) {
      this.threeGlobe.destroy();
      this.threeGlobe = null;
    }
  }

  renderHomeMarkupOnly(outlet) {
    renderHomeDashboard(outlet, this.state, {
      onMissionFocus: (mode) => {
        if (this.threeGlobe) this.threeGlobe.setMissionFocus(mode);
      },
      onReplayIntro: () => this.replayIntro()
    });
  }

  renderCurrentPage({ deferGlobeMount = false } = {}) {
    const outlet = document.getElementById('page-outlet');
    if (!outlet) return;

    const route = this.state.activeRoute;
    this.activePageInstance = null;

    if (route !== 'home') {
      this.destroyGlobe();
    }

    switch (route) {
      case 'home': {
        this.renderHomeMarkupOnly(outlet);
        if (!deferGlobeMount) {
          if (this.threeGlobe && this.threeGlobe.introActive) {
            return;
          }
          requestAnimationFrame(() => {
            if (this.state.activeRoute !== 'home') return;
            const host = document.getElementById('hero-globe-canvas');
            if (!host) return;
            this.threeGlobe = new ThreeGlobe('hero-globe-canvas', {
              autoRotate: true,
              introMode: false,
              onBiomeSelect: (biome) => {
                if (biome && biome.id) this.syncLocation(biome.id, null, 'globe');
              }
            });
          });
        }
        break;
      }

      case 'forest-map': {
        this.activePageInstance = new GeoExplorer('page-outlet', {
          standaloneMapOnly: true,
          selectedBiomeId: this.state.selectedBiomeId,
          selectedFootprintId: this.state.selectedFootprintId,
          onLocationChange: (bId, fpId) => this.syncLocation(bId, fpId, 'geo'),
          onNavigateAction: (actionType, payload) => this.handleActionNavigation(actionType, payload)
        });
        break;
      }

      case 'uncertainty-explorer': {
        this.activePageInstance = new UncertaintyIntelligence('page-outlet', {
          selectedBiomeId: this.state.selectedBiomeId,
          onLocationChange: (bId) => this.syncLocation(bId, null, 'uncertainty')
        });
        break;
      }

      case 'carbon-passport': {
        this.activePageInstance = new CarbonPassport('page-outlet', {
          selectedBiomeId: this.state.selectedBiomeId,
          selectedFootprintId: this.state.selectedFootprintId,
          onLocationChange: (bId, fpId) => this.syncLocation(bId, fpId, 'passport')
        });
        break;
      }

      case 'forest-change':
      case 'explain-prediction':
      case 'what-if-simulator':
      case 'data-quality':
      case 'region-comparison': {
        const routeToTab = {
          'forest-change': 'timeline',
          'explain-prediction': 'explain',
          'what-if-simulator': 'simulator',
          'data-quality': 'quality',
          'region-comparison': 'compare'
        };
        this.activePageInstance = new ForestAnalysis('page-outlet', {
          singleFeature: true,
          activeTab: routeToTab[route],
          selectedBiomeId: this.state.selectedBiomeId,
          selectedFootprintId: this.state.selectedFootprintId,
          onLocationChange: (bId, fpId) => this.syncLocation(bId, fpId, 'analysis')
        });
        if (route === 'region-comparison' && this.state.comparePair) {
          this.activePageInstance.openTab('compare', this.state.comparePair);
        }
        break;
      }

      case 'research-lab': {
        this.activePageInstance = new ResearchLab('page-outlet');
        break;
      }

      case 'ai-search': {
        this.activePageInstance = new AISearchPage('page-outlet', {
          selectedBiomeId: this.state.selectedBiomeId,
          initialQuery: this.state.searchQuery,
          onQueryChange: (q) => {
            this.state.searchQuery = q;
          },
          onLocationChange: (bId, fpId) => this.syncLocation(bId, fpId, 'search'),
          onNavigateAction: (actionType, payload) => this.handleActionNavigation(actionType, payload)
        });
        break;
      }

      default: {
        this.state.activeRoute = 'home';
        this.renderHomeMarkupOnly(outlet);
        break;
      }
    }
  }

  startSessionIntro() {
    this.cinematicIntro = new CinematicIntro({
      onBiomeSelect: (biome) => {
        if (biome && biome.id) this.syncLocation(biome.id, null, 'globe');
      }
    });
    this.threeGlobe = this.cinematicIntro.start('hero-globe-canvas');
  }

  replayIntro() {
    if (this.threeGlobe && this.threeGlobe.introActive) return;

    const launchReplay = () => {
      if (!this.threeGlobe) return;
      if (!this.cinematicIntro) {
        this.cinematicIntro = new CinematicIntro({
          onBiomeSelect: (biome) => {
            if (biome && biome.id) this.syncLocation(biome.id, null, 'globe');
          }
        });
      }
      this.cinematicIntro.replay(this.threeGlobe);
    };

    if (this.state.activeRoute !== 'home') {
      window.location.hash = '#/home';
      // Wait for hashchange -> home render -> ThreeGlobe async mount
      requestAnimationFrame(() => {
        setTimeout(launchReplay, 80);
      });
    } else if (this.threeGlobe) {
      launchReplay();
    } else {
      this.renderCurrentPage({ deferGlobeMount: false });
      requestAnimationFrame(() => setTimeout(launchReplay, 80));
    }
  }
}

function bootstrapApp() {
  if (!window.carbonApp) {
    window.carbonApp = new App();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapApp);
} else {
  bootstrapApp();
}
