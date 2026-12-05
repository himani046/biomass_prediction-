/**
 * CarbonFusion AI — Dedicated AI Forest Search Page (#/ai-search)
 *
 * Grounded natural-language query explorer over BIOMES, GEDI_FOOTPRINTS,
 * and MODEL_EVALUATION records without fabricating unsupported answers.
 */

import { BIOMES, GEDI_FOOTPRINTS } from '../data/mockData.js';
import { SUGGESTED_SEARCH_PROMPTS, evaluateForestQuery } from '../utils/forestSearch.js';

export class AISearchPage {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.selectedBiome = BIOMES.find(b => b.id === options.selectedBiomeId) || BIOMES[0];
    this.onLocationChange = options.onLocationChange || (() => {});
    this.onNavigateAction = options.onNavigateAction || (() => {});
    this.onQueryChange = options.onQueryChange || (() => {});

    this.query = options.initialQuery || '';
    this.results = this.query ? evaluateForestQuery(this.query, this.selectedBiome) : null;

    this.render();
  }

  runQuery(rawQuery) {
    this.query = (rawQuery || '').trim();
    this.onQueryChange(this.query);
    this.results = evaluateForestQuery(this.query, this.selectedBiome);
    this.render();
  }

  render() {
    this.container.innerHTML = `
      <section id="ai-search-page" class="py-2 relative z-20 space-y-6">

        <!-- Header -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between pb-4 border-b border-carbon-700/40 gap-4">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-2.5">
              <span class="w-2 h-2 rounded-full bg-carbon-400 animate-pulse"></span>
              Grounded Reference Search
            </div>
            <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-white">
              AI Forest Search Assistant
            </h2>
            <p class="text-sm text-emerald-100/75 mt-1 max-w-2xl">
              Ask questions strictly grounded in our 5 reference forest regions, quality-filtered GEDI shots, and conformal evaluation tables.
            </p>
          </div>
          <span class="px-3 py-1.5 rounded-xl bg-carbon-900/80 border border-carbon-700/60 text-[11px] font-mono text-carbon-300 w-max shrink-0">
            Zero Hallucination Policy • Reference Demo Dataset
          </span>
        </div>

        <!-- Main Query Input Panel -->
        <div class="glass-panel rounded-2xl p-5 sm:p-6 border-carbon-500/30">
          <form id="ai-page-search-form" class="flex flex-col sm:flex-row gap-3 mb-4">
            <input
              id="ai-page-search-input"
              type="search"
              value="${this.query.replace(/"/g, '&quot;')}"
              placeholder="Ask e.g. 'Show forests with high biomass', 'Compare Amazon and Congo', 'Explain Western Ghats'..."
              class="flex-1 px-4 py-3 rounded-xl text-sm bg-carbon-950/85 border border-carbon-700/70 text-white placeholder-carbon-400 focus:outline-none focus:border-carbon-400"
            />
            <button type="submit" class="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-carbon-950 bg-gradient-to-r from-carbon-300 to-carbon-200 hover:from-white hover:to-carbon-300 shadow-glow-sm transition-all cursor-pointer shrink-0">
              Search Reference Data
            </button>
            ${this.query ? `
              <button type="button" id="ai-page-clear-btn" class="px-4 py-3 rounded-xl text-xs font-mono border border-carbon-700/60 text-carbon-200 hover:text-white bg-carbon-900/70 cursor-pointer shrink-0">
                Clear
              </button>
            ` : ''}
          </form>

          <!-- Prompt Chips -->
          <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span class="text-carbon-400">Suggested Queries:</span>
            ${SUGGESTED_SEARCH_PROMPTS.map(prompt => `
              <button type="button"
                      data-ai-prompt="${prompt}"
                      class="ai-prompt-chip px-3 py-1.5 rounded-lg bg-carbon-900/75 hover:bg-carbon-800 border border-carbon-700/60 hover:border-carbon-400 text-carbon-200 hover:text-white transition-colors cursor-pointer">
                "${prompt}"
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Query Results or Empty Reference Directory -->
        ${this.results ? `
          <div id="ai-search-results" class="glass-panel rounded-2xl p-5 sm:p-6 border-carbon-400/35 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-carbon-700/40">
              <div>
                <div class="text-xs font-mono uppercase tracking-wider text-satellite-cyan font-semibold">${this.results.intent}</div>
                <p class="text-sm text-emerald-100/90 mt-1">${this.results.summary}</p>
              </div>
              ${this.results.actionLabel ? `
                <button type="button"
                        id="ai-search-action-btn"
                        class="px-4 py-2 rounded-xl text-xs font-mono bg-carbon-500 text-carbon-950 font-bold hover:bg-carbon-300 transition-colors shrink-0 cursor-pointer">
                  ${this.results.actionLabel}
                </button>
              ` : ''}
            </div>

            ${this.results.items.length > 0 ? `
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                ${this.results.items.map(item => `
                  <div class="glass-card p-4 rounded-xl border border-carbon-700/60 flex flex-col justify-between gap-3">
                    <div>
                      <div class="font-display font-bold text-base text-white mb-1.5">${item.title}</div>
                      <div class="text-xs font-mono text-carbon-200 leading-relaxed">${item.subtitle}</div>
                    </div>
                    <div class="flex items-center gap-2 pt-2 border-t border-carbon-700/40">
                      <button type="button"
                              data-open-route="forest-map"
                              data-biome-id="${item.biomeId}"
                              class="ai-open-biome-btn px-2.5 py-1.5 rounded-lg bg-carbon-800/80 hover:bg-carbon-600/80 text-[11px] font-mono text-white transition-colors cursor-pointer">
                        Open Map
                      </button>
                      <button type="button"
                              data-open-route="carbon-passport"
                              data-biome-id="${item.biomeId}"
                              class="ai-open-biome-btn px-2.5 py-1.5 rounded-lg bg-carbon-800/80 hover:bg-carbon-600/80 text-[11px] font-mono text-carbon-200 hover:text-white transition-colors cursor-pointer">
                        Passport (PDF)
                      </button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${BIOMES.map(b => {
              const shots = GEDI_FOOTPRINTS.filter(f => f.biomeId === b.id);
              return `
                <div class="glass-card p-4 rounded-xl border border-carbon-700/50 flex flex-col justify-between gap-3">
                  <div>
                    <div class="flex items-center justify-between text-[10px] font-mono text-carbon-400 mb-1">
                      <span>${b.region}</span>
                      <span class="px-1.5 py-0.5 rounded bg-carbon-800 text-carbon-300">Grade ${b.dataQuality.suitabilityGrade}</span>
                    </div>
                    <div class="font-display font-bold text-base text-white">${b.name}</div>
                    <div class="mt-2 grid grid-cols-2 gap-2 text-xs font-mono">
                      <div class="p-2 rounded-lg bg-carbon-900/70">
                        <div class="text-[10px] text-carbon-400">Mean AGBD</div>
                        <div class="text-white font-bold">${b.meanAgbd} Mg/ha</div>
                      </div>
                      <div class="p-2 rounded-lg bg-carbon-900/70">
                        <div class="text-[10px] text-carbon-400">90% Interval</div>
                        <div class="text-carbon-300 font-bold">±${b.uncertaintyHalfWidth}</div>
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center justify-between text-[11px] font-mono pt-2 border-t border-carbon-700/40">
                    <span class="text-carbon-300">${shots.length} GEDI shots indexed</span>
                    <button type="button"
                            data-ai-prompt="Explain prediction for ${b.name}"
                            class="ai-prompt-chip text-carbon-300 hover:text-white underline cursor-pointer">
                      Explain →
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}

      </section>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const form = this.container.querySelector('#ai-page-search-form');
    const input = this.container.querySelector('#ai-page-search-input');
    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.runQuery(input.value);
      });
    }

    const clearBtn = this.container.querySelector('#ai-page-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        this.runQuery('');
      });
    }

    this.container.querySelectorAll('.ai-prompt-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const prompt = btn.getAttribute('data-ai-prompt');
        this.runQuery(prompt);
      });
    });

    const actionBtn = this.container.querySelector('#ai-search-action-btn');
    if (actionBtn && this.results && this.results.actionType) {
      actionBtn.addEventListener('click', () => {
        this.onNavigateAction(this.results.actionType, this.results.actionPayload);
      });
    }

    this.container.querySelectorAll('.ai-open-biome-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const bId = btn.getAttribute('data-biome-id');
        const route = btn.getAttribute('data-open-route');
        this.onLocationChange(bId, null);
        this.onNavigateAction(route, { biomeId: bId });
      });
    });
  }
}
