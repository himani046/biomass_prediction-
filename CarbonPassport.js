/**
 * CarbonFusion AI — Forest Carbon Passport & Real PDF Report Generator
 */

import { BIOMES, GEDI_FOOTPRINTS } from '../data/mockData.js';

function escapePdfText(str) {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

/**
 * Generates a valid, self-contained PDF 1.4 binary Uint8Array in pure JavaScript
 * so users can download a real .pdf report offline without external libraries.
 */
export function buildCarbonPassportPdf(biome, footprint) {
  const qLow = (biome.meanAgbd - biome.uncertaintyHalfWidth).toFixed(1);
  const qHigh = (biome.meanAgbd + biome.uncertaintyHalfWidth).toFixed(1);
  const carbonFloor = (parseFloat(qLow) * 0.47).toFixed(1);
  const carbonMean = (biome.meanAgbd * 0.47).toFixed(1);
  const issuedDate = new Date().toISOString().slice(0, 10);

  const lines = [
    { text: 'CARBONFUSION AI - FOREST CARBON PASSPORT', size: 16, bold: true, y: 742, color: '0.027 0.122 0.125' },
    { text: 'Uncertainty-Aware Forest Biomass & Carbon Intelligence (Demo Reference Report)', size: 9, bold: false, y: 724, color: '0.082 0.596 0.459' },

    { text: '1. LOCATION & SITE IDENTITY', size: 11, bold: true, y: 690, color: '0.063 0.282 0.231' },
    { text: `Forest Biome: ${biome.name}`, size: 10, bold: false, y: 672 },
    { text: `Region: ${biome.region}`, size: 10, bold: false, y: 657 },
    { text: `Coordinates: ${biome.coordinates[0]} deg, ${biome.coordinates[1]} deg  |  Elevation: ${biome.elevation}  |  Slope: ${biome.slopeDeg} deg`, size: 10, bold: false, y: 642 },
    { text: `Dominant Species: ${biome.dominantSpecies}`, size: 9, bold: false, y: 627 },

    { text: '2. BIOMASS PREDICTION & CALIBRATED UNCERTAINTY (DEMO DATA)', size: 11, bold: true, y: 594, color: '0.063 0.282 0.231' },
    { text: `Mean Predicted Biomass (AGBD): ${biome.meanAgbd} Mg/ha (Range: ${biome.biomassRange})`, size: 10, bold: false, y: 576 },
    { text: `Mean Carbon Stock (0.47 x AGBD): ${carbonMean} tC/ha  |  Reference Density: ${biome.carbonDensity}`, size: 10, bold: false, y: 561 },
    { text: `90% Conformal Prediction Interval: [${qLow} - ${qHigh}] Mg/ha (+/- ${biome.uncertaintyHalfWidth} Mg/ha)`, size: 10, bold: true, y: 546 },
    { text: `Conservative Carbon Crediting Floor (q_lower): ${carbonFloor} tC/ha`, size: 10, bold: false, y: 531 },
    { text: `Uncertainty Classification: ${biome.uncertaintyIndex}`, size: 10, bold: false, y: 516 },

    { text: '3. NASA GEDI & SENTINEL-2 OBSERVATION TELEMETRY', size: 11, bold: true, y: 483, color: '0.063 0.282 0.231' },
    { text: `Representative GEDI Shot ID: ${footprint.id} (${footprint.beamType})`, size: 10, bold: false, y: 465 },
    { text: `Canopy Height (RH98 / RH75 / RH50): ${footprint.rh98} m / ${footprint.rh75} m / ${footprint.rh50} m`, size: 10, bold: false, y: 450 },
    { text: `Sentinel-2 Vegetation Indices: NDVI = ${footprint.ndvi}  |  EVI = ${footprint.evi}`, size: 10, bold: false, y: 435 },
    { text: `GEDI Beam Sensitivity: ${footprint.sensitivity} (Threshold > 0.98)  |  Quality Flag: ${footprint.qualityFlag}`, size: 10, bold: false, y: 420 },

    { text: '4. DATA QUALITY & SUITABILITY AUDIT', size: 11, bold: true, y: 387, color: '0.063 0.282 0.231' },
    { text: `Suitability Grade: ${biome.dataQuality.suitabilityGrade} - ${biome.dataQuality.suitability}`, size: 10, bold: false, y: 369 },
    { text: `Quality-Filtered GEDI Shots: ${biome.dataQuality.gediShotCount} (${biome.dataQuality.gediValidRate}% valid pass rate)`, size: 10, bold: false, y: 354 },
    { text: `Sentinel-2 Cloud-Free Coverage: ${biome.dataQuality.sentinelCloudFreePct}%  |  Missing/Masked: ${biome.dataQuality.missingDataPct}%`, size: 10, bold: false, y: 339 },
    { text: `Sensor Notes: ${biome.dataQuality.notes}`, size: 9, bold: false, y: 322 },

    { text: '5. TRANSPARENCY & VERIFICATION METADATA', size: 11, bold: true, y: 288, color: '0.063 0.282 0.231' },
    { text: `Passport ID: CF-${biome.id.toUpperCase()}-${issuedDate.replace(/-/g, '')}  |  Issued: ${issuedDate}`, size: 9, bold: false, y: 270 },
    { text: 'NOTICE: This report contains illustrative hackathon demonstration reference data and is not an official', size: 8.5, bold: false, y: 250 },
    { text: 'satellite audit until connected to live verified CarbonFusion AI pipeline inference outputs.', size: 8.5, bold: false, y: 238 }
  ];

  // Build PDF content stream
  let stream = '0.96 0.99 0.97 rg 36 708 540 54 re f\n';
  stream += '0.082 0.596 0.459 RG 1.2 w 36 708 540 54 re S\n';
  stream += '0.78 0.90 0.85 RG 0.6 w 36 606 540 0 m S 36 495 540 0 m S 36 399 540 0 m S 36 300 540 0 m S\n';

  lines.forEach(line => {
    const font = line.bold ? '/F2' : '/F1';
    const col = line.color || '0.05 0.12 0.11';
    stream += `BT ${font} ${line.size} Tf ${col} rg 44 ${line.y} Td (${escapePdfText(line.text)}) Tj ET\n`;
  });

  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >> endobj\n',
    `4 0 obj << /Length ${stream.length} >> stream\n${stream}endstream endobj\n`,
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n',
    '6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj\n'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach(obj => {
    offsets.push(pdf.length);
    pdf += obj;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export class CarbonPassport {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.onLocationChange = options.onLocationChange || (() => {});
    this.selectedBiome = BIOMES.find(b => b.id === options.selectedBiomeId) || BIOMES[0];
    this.selectedFootprint =
      GEDI_FOOTPRINTS.find(f => f.id === options.selectedFootprintId) ||
      GEDI_FOOTPRINTS.find(f => f.biomeId === this.selectedBiome.id) ||
      GEDI_FOOTPRINTS[0];
    this.downloadNotice = '';

    this.render();
  }

  setSelection(biomeId, footprintId = null) {
    const biome = BIOMES.find(b => b.id === biomeId);
    if (!biome) return;
    this.selectedBiome = biome;
    this.selectedFootprint =
      (footprintId && GEDI_FOOTPRINTS.find(f => f.id === footprintId)) ||
      GEDI_FOOTPRINTS.find(f => f.biomeId === biomeId) ||
      GEDI_FOOTPRINTS[0];
    this.downloadNotice = '';
    this.render();
  }

  render() {
    const b = this.selectedBiome;
    const fp = this.selectedFootprint;
    const qLow = (b.meanAgbd - b.uncertaintyHalfWidth).toFixed(1);
    const qHigh = (b.meanAgbd + b.uncertaintyHalfWidth).toFixed(1);
    const carbonMean = (b.meanAgbd * 0.47).toFixed(1);
    const carbonFloor = (parseFloat(qLow) * 0.47).toFixed(1);

    this.container.innerHTML = `
      <section id="carbon-passport" class="py-2 relative z-20">
        <div class="glow-effect-bg w-[480px] h-[480px] bg-carbon-500/10 top-10 left-10"></div>

        <div class="max-w-7xl mx-auto relative z-10">
          
          <!-- Section Header -->
          <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-6 pb-4 border-b border-carbon-700/40 gap-4">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-carbon-500/30 bg-carbon-850/60 text-xs font-mono text-carbon-300 uppercase tracking-widest mb-2.5">
                <span class="w-2 h-2 rounded-full bg-carbon-400"></span>
                Verified Digital Audit Record
              </div>
              <h2 class="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-carbon-950">
                Forest Carbon Passport
              </h2>
              <p class="text-sm text-emerald-100/70 dark:text-emerald-100/70 light:text-carbon-700 mt-1 max-w-2xl">
                Generate a structured digital passport summarizing location coordinates, biomass predictions, satellite observation quality, and calibrated uncertainty with instant PDF export.
              </p>
            </div>

            <!-- Region Selector -->
            <div class="flex items-center gap-3">
              <label for="passport-biome-select" class="text-xs font-mono text-carbon-300">Location:</label>
              <select id="passport-biome-select" class="px-3.5 py-2 rounded-xl text-xs font-mono bg-carbon-900 border border-carbon-600/50 text-white focus:outline-none focus:border-carbon-400">
                ${BIOMES.map(item => `
                  <option value="${item.id}" ${item.id === b.id ? 'selected' : ''}>${item.name} (${item.region})</option>
                `).join('')}
              </select>
            </div>
          </div>

          <!-- Digital Passport Card -->
          <div class="glass-panel rounded-2xl p-6 sm:p-10 border-carbon-500/40 shadow-glow-sm">
            
            <!-- Passport Top Banner -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-carbon-700/50">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-carbon-500 to-carbon-700 p-0.5 shadow-glow-sm shrink-0">
                  <div class="w-full h-full bg-carbon-950 rounded-[14px] flex items-center justify-center">
                    <svg class="w-6 h-6 text-carbon-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                    </svg>
                  </div>
                </div>
                <div>
                  <div class="flex flex-wrap items-center gap-2 mb-1">
                    <span class="text-xs font-mono uppercase tracking-widest text-carbon-300 font-bold">Passport ID: CF-${b.id.toUpperCase()}-2026</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">Demo Reference Report</span>
                  </div>
                  <h3 class="font-display text-2xl sm:text-3xl font-extrabold text-white">${b.name}</h3>
                  <div class="text-xs font-mono text-carbon-200 mt-0.5">${b.region} • ${b.coordinates[0]}°, ${b.coordinates[1]}° • Elev ${b.elevation}</div>
                </div>
              </div>

              <!-- Download PDF CTA -->
              <div class="flex flex-wrap items-center gap-3">
                <button type="button" id="passport-download-pdf-btn" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-carbon-950 bg-gradient-to-r from-carbon-300 via-carbon-200 to-carbon-100 hover:from-white hover:to-carbon-300 shadow-glow-sm hover:shadow-glow transition-all cursor-pointer">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                  <span>Download PDF Report</span>
                </button>
                <button type="button" id="passport-print-btn" class="px-4 py-3 rounded-xl text-xs font-mono text-carbon-200 hover:text-white border border-carbon-600/50 bg-carbon-900/70 hover:bg-carbon-800 transition-colors cursor-pointer">
                  Print View
                </button>
              </div>
            </div>

            ${this.downloadNotice ? `
              <div class="mb-6 px-4 py-2.5 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-xs font-mono text-emerald-200 flex items-center justify-between">
                <span>${this.downloadNotice}</span>
              </div>
            ` : ''}

            <!-- 4-Block Passport Summary Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              
              <div class="glass-card p-5 border-carbon-600/30">
                <div class="text-[11px] font-mono uppercase text-carbon-400 mb-1">Biomass Prediction</div>
                <div class="font-display text-2xl font-extrabold text-white mb-1">${b.meanAgbd} <span class="text-xs font-mono text-carbon-300 font-normal">Mg/ha</span></div>
                <div class="text-[11px] font-mono text-emerald-200/80">Carbon Stock: ${carbonMean} tC/ha</div>
                <div class="text-[10px] font-mono text-carbon-400 mt-1">Biome Range: ${b.biomassRange}</div>
              </div>

              <div class="glass-card p-5 border-carbon-600/30">
                <div class="text-[11px] font-mono uppercase text-satellite-cyan mb-1">Prediction Uncertainty</div>
                <div class="font-display text-2xl font-extrabold text-white mb-1">±${b.uncertaintyHalfWidth} <span class="text-xs font-mono text-carbon-300 font-normal">Mg/ha</span></div>
                <div class="text-[11px] font-mono text-satellite-cyan">90% CI: [${qLow} – ${qHigh}]</div>
                <div class="text-[10px] font-mono text-carbon-300 mt-1">Conservative Floor: ${carbonFloor} tC/ha</div>
              </div>

              <div class="glass-card p-5 border-carbon-600/30">
                <div class="text-[11px] font-mono uppercase text-carbon-400 mb-1">GEDI & S2 Observations</div>
                <div class="font-display text-2xl font-extrabold text-white mb-1">${b.dataQuality.gediShotCount.toLocaleString()} <span class="text-xs font-mono text-carbon-300 font-normal">shots</span></div>
                <div class="text-[11px] font-mono text-emerald-300">RH98: ${fp.rh98} m • NDVI: ${fp.ndvi}</div>
                <div class="text-[10px] font-mono text-carbon-400 mt-1">Sensitivity: ${b.dataQuality.meanSensitivity}</div>
              </div>

              <div class="glass-card p-5 border-carbon-600/30">
                <div class="text-[11px] font-mono uppercase text-emerald-300 mb-1">Data Quality Audit</div>
                <div class="font-display text-2xl font-extrabold text-carbon-300 mb-1">Grade ${b.dataQuality.suitabilityGrade}</div>
                <div class="text-[11px] font-mono text-white">GEDI Valid: ${b.dataQuality.gediValidRate}%</div>
                <div class="text-[10px] font-mono text-carbon-300 mt-1">S2 Cloud-Free: ${b.dataQuality.sentinelCloudFreePct}%</div>
              </div>

            </div>

            <!-- Detailed Technical Specification Table -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs font-mono">
              <div class="p-5 rounded-xl bg-carbon-950/75 border border-carbon-800 space-y-2.5">
                <div class="text-carbon-300 font-bold uppercase tracking-wider mb-2">Geophysical & Footprint Metadata</div>
                <div class="flex justify-between py-1 border-b border-carbon-800/70">
                  <span class="text-carbon-400">Representative GEDI Shot:</span>
                  <span class="text-white">${fp.id}</span>
                </div>
                <div class="flex justify-between py-1 border-b border-carbon-800/70">
                  <span class="text-carbon-400">Laser Beam Configuration:</span>
                  <span class="text-white">${fp.beamType}</span>
                </div>
                <div class="flex justify-between py-1 border-b border-carbon-800/70">
                  <span class="text-carbon-400">Average Canopy / Terrain Slope:</span>
                  <span class="text-white">${b.canopyAvg} / ${b.slopeDeg}°</span>
                </div>
                <div class="flex justify-between py-1">
                  <span class="text-carbon-400">Dominant Species:</span>
                  <span class="text-carbon-200 text-right">${b.dominantSpecies}</span>
                </div>
              </div>

              <div class="p-5 rounded-xl bg-carbon-950/75 border border-carbon-800 space-y-2.5">
                <div class="text-carbon-300 font-bold uppercase tracking-wider mb-2">Quality & Suitability Verdict</div>
                <div class="flex justify-between py-1 border-b border-carbon-800/70">
                  <span class="text-carbon-400">Overall Suitability:</span>
                  <span class="text-emerald-300 font-bold text-right">${b.dataQuality.suitability}</span>
                </div>
                <div class="flex justify-between py-1 border-b border-carbon-800/70">
                  <span class="text-carbon-400">Missing / Masked Fraction:</span>
                  <span class="text-white">${b.dataQuality.missingDataPct}%</span>
                </div>
                <p class="text-[11px] font-sans text-emerald-100/75 leading-relaxed pt-1">
                  ${b.dataQuality.notes}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    `;

    this.setupEvents();
  }

  setupEvents() {
    const select = this.container.querySelector('#passport-biome-select');
    if (select) {
      select.addEventListener('change', (e) => {
        this.setSelection(e.target.value);
        this.onLocationChange(this.selectedBiome.id, this.selectedFootprint.id);
      });
    }

    const pdfBtn = this.container.querySelector('#passport-download-pdf-btn');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => {
        const blob = buildCarbonPassportPdf(this.selectedBiome, this.selectedFootprint);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CarbonFusion_Passport_${this.selectedBiome.id}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        this.downloadNotice = `Downloaded CarbonFusion_Passport_${this.selectedBiome.id}.pdf (Demo Reference Report).`;
        this.render();
      });
    }

    const printBtn = this.container.querySelector('#passport-print-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
  }
}
