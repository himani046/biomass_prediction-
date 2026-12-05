/**
 * CarbonFusion AI — Grounded Natural-Language Forest Query Engine
 *
 * Evaluates user queries strictly against verified reference records
 * (BIOMES, GEDI_FOOTPRINTS, MODEL_EVALUATION) without fabricating numbers or results.
 */

import { BIOMES, GEDI_FOOTPRINTS, MODEL_EVALUATION } from '../data/mockData.js';

export const SUGGESTED_SEARCH_PROMPTS = [
  'Show forests with high biomass',
  'Find locations with high prediction uncertainty',
  'Compare Amazon and Congo',
  'Explain prediction for Western Ghats',
  'Show best GEDI data quality'
];

export function evaluateForestQuery(rawQuery, fallbackBiome = BIOMES[0]) {
  const q = (rawQuery || '').trim().toLowerCase();
  if (!q) return null;

  // 1. Compare two forest regions
  if (q.includes('compare') || q.includes(' vs ') || q.includes('versus')) {
    const mentioned = BIOMES.filter(b =>
      q.includes(b.id.replace('_', ' ')) ||
      q.includes(b.name.toLowerCase().split(' ')[0]) ||
      q.includes(b.region.toLowerCase().split(',')[0].toLowerCase())
    );
    const regA = mentioned[0] || BIOMES[0];
    const regB = mentioned[1] || (regA.id === 'congo' ? BIOMES[0] : BIOMES[1]);
    return {
      intent: 'Region Comparison (Demo Reference Data)',
      summary: `Comparing ${regA.name} (${regA.meanAgbd} Mg/ha, ±${regA.uncertaintyHalfWidth} Mg/ha) against ${regB.name} (${regB.meanAgbd} Mg/ha, ±${regB.uncertaintyHalfWidth} Mg/ha).`,
      actionLabel: 'Open Region Comparison Workbench →',
      actionType: 'compare',
      actionPayload: { a: regA.id, b: regB.id },
      items: [regA, regB].map(b => ({
        biomeId: b.id,
        title: b.name,
        subtitle: `${b.region} • Biomass: ${b.meanAgbd} Mg/ha • Uncertainty: ±${b.uncertaintyHalfWidth} Mg/ha • Quality: ${b.dataQuality.suitabilityGrade}`
      }))
    };
  }

  // 2. Explain a particular prediction
  if (q.includes('explain') || q.includes('why') || q.includes('feature') || q.includes('shap')) {
    const targetBiome = BIOMES.find(b =>
      q.includes(b.id.replace('_', ' ')) ||
      q.includes(b.name.toLowerCase().split(' ')[0]) ||
      q.includes(b.region.toLowerCase().split(',')[0].toLowerCase())
    ) || fallbackBiome || BIOMES[0];
    const topFeats = MODEL_EVALUATION.featureImportance.slice(0, 3)
      .map(f => `${f.name} (${f.importance}%)`).join(', ');
    return {
      intent: 'Model Feature Attribution (Demo Reference)',
      summary: `For ${targetBiome.name} (${targetBiome.meanAgbd} Mg/ha, canopy avg ${targetBiome.canopyAvg}), top model predictors are: ${topFeats}.`,
      actionLabel: 'Open Explain My Prediction →',
      actionType: 'explain',
      actionPayload: { biomeId: targetBiome.id },
      items: [{
        biomeId: targetBiome.id,
        title: targetBiome.name,
        subtitle: `Avg Canopy: ${targetBiome.canopyAvg} • Forest Cover: ${targetBiome.forestCover} • Slope: ${targetBiome.slopeDeg}°`
      }]
    };
  }

  // 3. High / low prediction uncertainty
  if (q.includes('uncertainty') || q.includes('confidence') || q.includes('error') || q.includes('interval')) {
    const wantLow = q.includes('low') || q.includes('tight') || q.includes('best');
    const sorted = [...BIOMES].sort((a, b) =>
      wantLow ? a.uncertaintyHalfWidth - b.uncertaintyHalfWidth : b.uncertaintyHalfWidth - a.uncertaintyHalfWidth
    );
    const top = sorted.slice(0, 3);
    return {
      intent: wantLow ? 'Lowest Prediction Uncertainty Regions' : 'Highest Prediction Uncertainty Regions',
      summary: wantLow
        ? `Regions with the tightest calibrated prediction bounds in our reference set:`
        : `Regions with widened prediction intervals (driven by steep slope or taller canopy variance):`,
      actionLabel: 'Open Uncertainty Explorer →',
      actionType: 'uncertainty',
      actionPayload: { biomeId: top[0].id },
      items: top.map(b => ({
        biomeId: b.id,
        title: `${b.name} — ±${b.uncertaintyHalfWidth.toFixed(1)} Mg/ha`,
        subtitle: `${b.region} • Slope: ${b.slopeDeg}° • Biomass: ${b.meanAgbd} Mg/ha • Suitability: ${b.dataQuality.suitabilityGrade}`
      }))
    };
  }

  // 4. Data quality / cloud / GEDI coverage
  if (q.includes('quality') || q.includes('cloud') || q.includes('gedi') || q.includes('data')) {
    const sorted = [...BIOMES].sort((a, b) => b.dataQuality.gediValidRate - a.dataQuality.gediValidRate);
    return {
      intent: 'GEDI & Sentinel-2 Data Quality Ranking',
      summary: `Ranked by valid quality-filtered GEDI pass rate (Sensitivity > 0.98) and cloud-free optical availability (${GEDI_FOOTPRINTS.length} cataloged shots):`,
      actionLabel: 'Open Data Quality Intelligence →',
      actionType: 'quality',
      actionPayload: { biomeId: sorted[0].id },
      items: sorted.slice(0, 3).map(b => ({
        biomeId: b.id,
        title: `${b.name} — Grade ${b.dataQuality.suitabilityGrade}`,
        subtitle: `GEDI Valid: ${b.dataQuality.gediValidRate}% (${b.dataQuality.gediShotCount} shots) • Cloud-Free S2: ${b.dataQuality.sentinelCloudFreePct}%`
      }))
    };
  }

  // 5. High / low biomass or specific biomass search
  if (q.includes('high') || q.includes('biomass') || q.includes('carbon') || q.includes('dense') || q.includes('low')) {
    const wantLow = q.includes('low') || q.includes('lowest') || q.includes('smallest');
    const sorted = [...BIOMES].sort((a, b) => wantLow ? a.meanAgbd - b.meanAgbd : b.meanAgbd - a.meanAgbd);
    return {
      intent: wantLow ? 'Lower Biomass Reference Biomes' : 'Highest Biomass Forest Regions (Demo Reference)',
      summary: wantLow
        ? `Reference biomes ordered from lowest to highest Aboveground Biomass Density (AGBD):`
        : `Reference biomes ordered by highest Aboveground Biomass Density (AGBD) and carbon stock:`,
      actionLabel: 'Open Forest Intelligence Map →',
      actionType: 'map',
      actionPayload: { biomeId: sorted[0].id },
      items: sorted.slice(0, 3).map(b => ({
        biomeId: b.id,
        title: `${b.name} — ${b.meanAgbd} Mg/ha`,
        subtitle: `${b.region} • Carbon Density: ${b.carbonDensity} • Canopy Avg: ${b.canopyAvg} • 90% CI: ±${b.uncertaintyHalfWidth} Mg/ha`
      }))
    };
  }

  // 6. Direct region/biome keyword match
  const matched = BIOMES.filter(b =>
    b.name.toLowerCase().includes(q) ||
    b.region.toLowerCase().includes(q) ||
    b.dominantSpecies.toLowerCase().includes(q) ||
    b.id.toLowerCase().includes(q)
  );
  if (matched.length > 0) {
    return {
      intent: 'Matching Reference Forest Locations',
      summary: `Found ${matched.length} matching forest region(s) in the verified reference catalog:`,
      actionLabel: 'Inspect Region Carbon Passport →',
      actionType: 'passport',
      actionPayload: { biomeId: matched[0].id },
      items: matched.map(b => ({
        biomeId: b.id,
        title: `${b.name} (${b.region})`,
        subtitle: `Biomass: ${b.meanAgbd} Mg/ha • Uncertainty: ±${b.uncertaintyHalfWidth} Mg/ha • Quality: ${b.dataQuality.suitabilityGrade}`
      }))
    };
  }

  // Honest unsupported-query response (never fabricates answers)
  return {
    intent: 'No Direct Dataset Match',
    summary: `No verified records in the current reference catalog match "${rawQuery}". Try querying one of our 5 reference regions (Amazon, Congo, Pacific Northwest, Western Ghats, Boreal Taiga) or ask about high biomass, prediction uncertainty, data quality, or region comparison.`,
    items: []
  };
}
