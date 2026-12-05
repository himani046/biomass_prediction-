/**
 * CarbonFusion AI — Reference & Illustrative Demo Datasets
 *
 * SCIENTIFIC TRANSPARENCY NOTICE:
 * All numeric biomass predictions, interval metrics, footprint records, and
 * timeline/quality attributes in this prototype are clearly designated as
 * demonstrative reference data until connected to a live backend inference API.
 */

export const PLATFORM_METRICS = {
  heldOutObservations: {
    value: "24,850",
    unit: "footprints",
    label: "Held-out observations",
    description: "Quality-filtered GEDI shots evaluated across spatially isolated hold-out geographical blocks (>50km buffer).",
    trend: "+12.4% vs baseline",
    status: "Demo Reference",
    isDemo: true
  },
  meanPredictedBiomass: {
    value: "184.2",
    unit: "Mg/ha",
    label: "Mean predicted biomass",
    description: "Aboveground Biomass Density (AGBD) across global test forest biomes with calibrated error margins.",
    trend: "±21.6 Mg/ha mean 90% CI",
    status: "Demo Reference",
    isDemo: true
  },
  internalCoverage: {
    value: "91.4%",
    unit: "coverage",
    label: "Internal coverage",
    description: "Empirical marginal coverage on spatially held-out test blocks at nominal 90.0% confidence level.",
    trend: "+1.4% conservative margin",
    status: "Demo Reference",
    isDemo: true
  },
  meanIntervalWidth: {
    value: "±21.6",
    unit: "Mg/ha",
    label: "Mean interval width",
    description: "Sharpness of prediction intervals. Tighter intervals in uniform canopies; widened dynamically under high slope/cloud proximity.",
    trend: "Adaptive efficiency",
    status: "Demo Reference",
    isDemo: true
  }
};

export const BIOMES = [
  {
    id: "amazon",
    name: "Amazon Tropical Rainforest",
    region: "Pará, Brazil",
    coordinates: [-3.4653, -62.2159],
    zoom: 7,
    elevation: "112 m",
    slopeDeg: 3.2,
    canopyAvg: "38.4 m",
    canopyAvgNum: 38.4,
    meanAgbd: 299.3,
    biomassRange: "240 – 380 Mg/ha",
    carbonDensity: "148.5 tC/ha",
    description: "Multi-layered tropical canopy with dense understory. Primary challenge: persistent cloud cover and solar background noise.",
    forestCover: "94.2%",
    forestCoverNum: 94.2,
    uncertaintyIndex: "Medium (±24.0 Mg/ha)",
    uncertaintyHalfWidth: 24.0,
    uncertaintyLevel: "Medium",
    dominantSpecies: "Bertholletia excelsa, Hevea brasiliensis, Cedrela odorata",
    dataQuality: {
      gediShotCount: 6140,
      gediValidRate: 88.4,
      sentinelCloudFreePct: 68.5,
      missingDataPct: 11.6,
      meanSensitivity: 0.990,
      suitability: "Good (Seasonal Cloud Filtering Applied)",
      suitabilityGrade: "B+",
      notes: "High GEDI beam sensitivity in dry-season acquisitions; Sentinel-2 cloud masking required during wet season."
    },
    timelineEpochs: [
      { year: "2019", type: "Observed Reference (Demo)", ndvi: 0.85, coverPct: 95.1, estAgbd: 304.2, note: "Sentinel-2 L2A & initial GEDI L2A baseline." },
      { year: "2021", type: "Observed Reference (Demo)", ndvi: 0.84, coverPct: 94.6, estAgbd: 301.5, note: "Minor edge clearing detected near southern corridor." },
      { year: "2023", type: "Observed Reference (Demo)", ndvi: 0.83, coverPct: 94.2, estAgbd: 299.3, note: "Latest harmonized GEDI + Sentinel-2 composite." },
      { year: "2025", type: "Simulated Projection", ndvi: 0.84, coverPct: 94.8, estAgbd: 302.8, note: "Illustrative scenario assuming canopy protection." }
    ]
  },
  {
    id: "congo",
    name: "Congo Basin Dense Forest",
    region: "Ogooué-Ivindo, Gabon",
    coordinates: [0.3904, 12.3557],
    zoom: 7,
    elevation: "340 m",
    slopeDeg: 4.1,
    canopyAvg: "42.1 m",
    canopyAvgNum: 42.1,
    meanAgbd: 363.6,
    biomassRange: "280 – 410 Mg/ha",
    carbonDensity: "164.2 tC/ha",
    description: "Structurally complex central African moist forest with massive emergent trees. High GEDI waveform penetration capability.",
    forestCover: "96.8%",
    forestCoverNum: 96.8,
    uncertaintyIndex: "Low-Medium (±19.0 Mg/ha)",
    uncertaintyHalfWidth: 19.0,
    uncertaintyLevel: "Low-Medium",
    dominantSpecies: "Aucoumea klaineana, Entandrophragma cylindricum",
    dataQuality: {
      gediShotCount: 5420,
      gediValidRate: 92.1,
      sentinelCloudFreePct: 62.0,
      missingDataPct: 7.9,
      meanSensitivity: 0.994,
      suitability: "High Suitability (Strong LiDAR Penetration)",
      suitabilityGrade: "A",
      notes: "Consistent high-sensitivity GEDI power beams; multi-date Sentinel-2 composites compensate for equatorial cloudiness."
    },
    timelineEpochs: [
      { year: "2019", type: "Observed Reference (Demo)", ndvi: 0.87, coverPct: 97.1, estAgbd: 365.0, note: "Intact closed-canopy old-growth reference." },
      { year: "2021", type: "Observed Reference (Demo)", ndvi: 0.87, coverPct: 96.9, estAgbd: 364.2, note: "Stable canopy structure across GEDI tracks." },
      { year: "2023", type: "Observed Reference (Demo)", ndvi: 0.87, coverPct: 96.8, estAgbd: 363.6, note: "Latest harmonized GEDI + Sentinel-2 composite." },
      { year: "2025", type: "Simulated Projection", ndvi: 0.87, coverPct: 96.9, estAgbd: 364.8, note: "Illustrative baseline under sustained intactness." }
    ]
  },
  {
    id: "pacific_nw",
    name: "Pacific Northwest Conifer",
    region: "Cascade Range, Oregon, USA",
    coordinates: [44.2442, -122.1557],
    zoom: 8,
    elevation: "780 m",
    slopeDeg: 18.6,
    canopyAvg: "54.8 m",
    canopyAvgNum: 54.8,
    meanAgbd: 495.2,
    biomassRange: "350 – 580 Mg/ha",
    carbonDensity: "235.0 tC/ha",
    description: "Temperate conifer rainforest featuring towering Douglas firs. High slope terrain requiring terrain slope waveform correction.",
    forestCover: "91.5%",
    forestCoverNum: 91.5,
    uncertaintyIndex: "High (±31.0 Mg/ha)",
    uncertaintyHalfWidth: 31.0,
    uncertaintyLevel: "High",
    dominantSpecies: "Pseudotsuga menziesii, Tsuga heterophylla, Thuja plicata",
    dataQuality: {
      gediShotCount: 4890,
      gediValidRate: 79.5,
      sentinelCloudFreePct: 78.4,
      missingDataPct: 20.5,
      meanSensitivity: 0.991,
      suitability: "Moderate (Steep Terrain Widens Prediction Bounds)",
      suitabilityGrade: "B",
      notes: "Terrain slopes >15° broaden GEDI ground returns; conformal interval dynamically expands to preserve 90% coverage."
    },
    timelineEpochs: [
      { year: "2019", type: "Observed Reference (Demo)", ndvi: 0.83, coverPct: 92.8, estAgbd: 504.0, note: "Pre-fire-season conifer dense stand." },
      { year: "2021", type: "Observed Reference (Demo)", ndvi: 0.81, coverPct: 91.2, estAgbd: 491.5, note: "Localized disturbance patches visible in SWIR." },
      { year: "2023", type: "Observed Reference (Demo)", ndvi: 0.82, coverPct: 91.5, estAgbd: 495.2, note: "Post-disturbance recovery & tall stand retention." },
      { year: "2025", type: "Simulated Projection", ndvi: 0.83, coverPct: 92.1, estAgbd: 499.6, note: "Illustrative natural regrowth trajectory." }
    ]
  },
  {
    id: "western_ghats",
    name: "Western Ghats Wet Evergreen",
    region: "Karnataka, India",
    coordinates: [13.2500, 75.2500],
    zoom: 8,
    elevation: "890 m",
    slopeDeg: 14.2,
    canopyAvg: "32.6 m",
    canopyAvgNum: 32.6,
    meanAgbd: 275.6,
    biomassRange: "180 – 320 Mg/ha",
    carbonDensity: "125.8 tC/ha",
    description: "Global biodiversity hotspot characterized by steep escarpments and high seasonal monsoon cloud cover.",
    forestCover: "88.7%",
    forestCoverNum: 88.7,
    uncertaintyIndex: "Medium (±22.0 Mg/ha)",
    uncertaintyHalfWidth: 22.0,
    uncertaintyLevel: "Medium",
    dominantSpecies: "Dipterocarpus indicus, Vateria indica, Syzygium gardneri",
    dataQuality: {
      gediShotCount: 4120,
      gediValidRate: 83.2,
      sentinelCloudFreePct: 71.8,
      missingDataPct: 16.8,
      meanSensitivity: 0.991,
      suitability: "Good (Dry-Window Sentinel-2 Recommended)",
      suitabilityGrade: "B+",
      notes: "Monsoon months (June–Sept) masked out; winter-spring imagery provides crisp Red-Edge signal."
    },
    timelineEpochs: [
      { year: "2019", type: "Observed Reference (Demo)", ndvi: 0.82, coverPct: 88.1, estAgbd: 271.4, note: "Baseline wet evergreen corridor." },
      { year: "2021", type: "Observed Reference (Demo)", ndvi: 0.83, coverPct: 88.4, estAgbd: 273.8, note: "Stable protected reserve canopy." },
      { year: "2023", type: "Observed Reference (Demo)", ndvi: 0.83, coverPct: 88.7, estAgbd: 275.6, note: "Latest harmonized GEDI + Sentinel-2 composite." },
      { year: "2025", type: "Simulated Projection", ndvi: 0.84, coverPct: 89.2, estAgbd: 279.0, note: "Illustrative restoration corridor scenario." }
    ]
  },
  {
    id: "boreal_taiga",
    name: "Boreal Taiga Forest",
    region: "Yukon Territory, Canada",
    coordinates: [61.1234, -135.5432],
    zoom: 6,
    elevation: "620 m",
    slopeDeg: 5.4,
    canopyAvg: "16.4 m",
    canopyAvgNum: 16.4,
    meanAgbd: 69.8,
    biomassRange: "45 – 95 Mg/ha",
    carbonDensity: "38.2 tC/ha",
    description: "Cold boreal biome with open black spruce canopy and high seasonal snow surface reflectance dynamics.",
    forestCover: "82.1%",
    forestCoverNum: 82.1,
    uncertaintyIndex: "Low (±11.0 Mg/ha)",
    uncertaintyHalfWidth: 11.0,
    uncertaintyLevel: "Low",
    dominantSpecies: "Picea mariana, Larix laricina, Betula papyrifera",
    dataQuality: {
      gediShotCount: 4280,
      gediValidRate: 90.8,
      sentinelCloudFreePct: 84.5,
      missingDataPct: 9.2,
      meanSensitivity: 0.988,
      suitability: "High Suitability (Summer Snow-Free Window)",
      suitabilityGrade: "A-",
      notes: "Restricted to June–August snow-free optical composites; uniform low-stature canopy produces tight intervals."
    },
    timelineEpochs: [
      { year: "2019", type: "Observed Reference (Demo)", ndvi: 0.68, coverPct: 82.5, estAgbd: 71.2, note: "Summer snow-free boreal reference." },
      { year: "2021", type: "Observed Reference (Demo)", ndvi: 0.67, coverPct: 82.3, estAgbd: 70.4, note: "Consistent open spruce canopy." },
      { year: "2023", type: "Observed Reference (Demo)", ndvi: 0.67, coverPct: 82.1, estAgbd: 69.8, note: "Latest summer GEDI + Sentinel-2 composite." },
      { year: "2025", type: "Simulated Projection", ndvi: 0.68, coverPct: 82.4, estAgbd: 70.6, note: "Illustrative steady-state boreal trajectory." }
    ]
  }
];

export const GEDI_FOOTPRINTS = [
  {
    id: "GEDI02_A_2023150_03_01",
    lat: -3.4521,
    lon: -62.2045,
    biomeId: "amazon",
    rh98: 39.8,
    rh75: 32.1,
    rh50: 21.4,
    agbd: 312.4,
    uncertaintyLower: 288.1,
    uncertaintyUpper: 336.7,
    intervalWidth: 48.6,
    beamType: "Power (Full Beam)",
    solarElevation: -24.5,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.992,
    ndvi: 0.84,
    evi: 0.61,
    cloudProximityKm: 14.2,
    confidenceLevel: 94
  },
  {
    id: "GEDI02_A_2023150_03_02",
    lat: -3.4588,
    lon: -62.2110,
    biomeId: "amazon",
    rh98: 42.1,
    rh75: 34.8,
    rh50: 24.0,
    agbd: 345.8,
    uncertaintyLower: 318.5,
    uncertaintyUpper: 373.1,
    intervalWidth: 54.6,
    beamType: "Power (Full Beam)",
    solarElevation: -24.4,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.995,
    ndvi: 0.86,
    evi: 0.64,
    cloudProximityKm: 12.8,
    confidenceLevel: 92
  },
  {
    id: "GEDI02_A_2023150_03_03",
    lat: -3.4650,
    lon: -62.2185,
    biomeId: "amazon",
    rh98: 34.2,
    rh75: 27.6,
    rh50: 18.2,
    agbd: 268.0,
    uncertaintyLower: 246.2,
    uncertaintyUpper: 289.8,
    intervalWidth: 43.6,
    beamType: "Coverage",
    solarElevation: -24.3,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.984,
    ndvi: 0.81,
    evi: 0.58,
    cloudProximityKm: 18.5,
    confidenceLevel: 95
  },
  {
    id: "GEDI02_A_2023150_03_04",
    lat: -3.4720,
    lon: -62.2240,
    biomeId: "amazon",
    rh98: 26.5,
    rh75: 20.3,
    rh50: 12.5,
    agbd: 198.3,
    uncertaintyLower: 172.9,
    uncertaintyUpper: 223.7,
    intervalWidth: 50.8,
    beamType: "Coverage",
    solarElevation: -24.2,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.981,
    ndvi: 0.74,
    evi: 0.49,
    cloudProximityKm: 22.0,
    confidenceLevel: 89
  },
  {
    id: "GEDI02_A_2023150_03_05",
    lat: -3.4800,
    lon: -62.2300,
    biomeId: "amazon",
    rh98: 44.9,
    rh75: 37.2,
    rh50: 26.1,
    agbd: 372.1,
    uncertaintyLower: 341.0,
    uncertaintyUpper: 403.2,
    intervalWidth: 62.2,
    beamType: "Power (Full Beam)",
    solarElevation: -24.1,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.997,
    ndvi: 0.88,
    evi: 0.67,
    cloudProximityKm: 9.4,
    confidenceLevel: 91
  },
  {
    id: "GEDI02_A_2023180_05_01",
    lat: 0.3980,
    lon: 12.3620,
    biomeId: "congo",
    rh98: 46.2,
    rh75: 38.5,
    rh50: 28.0,
    agbd: 389.2,
    uncertaintyLower: 362.0,
    uncertaintyUpper: 416.4,
    intervalWidth: 54.4,
    beamType: "Power (Full Beam)",
    solarElevation: -31.2,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.998,
    ndvi: 0.89,
    evi: 0.68,
    cloudProximityKm: 35.0,
    confidenceLevel: 96
  },
  {
    id: "GEDI02_A_2023180_05_02",
    lat: 0.3840,
    lon: 12.3480,
    biomeId: "congo",
    rh98: 41.5,
    rh75: 33.7,
    rh50: 23.4,
    agbd: 338.0,
    uncertaintyLower: 312.4,
    uncertaintyUpper: 363.6,
    intervalWidth: 51.2,
    beamType: "Coverage",
    solarElevation: -31.1,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.989,
    ndvi: 0.85,
    evi: 0.62,
    cloudProximityKm: 31.0,
    confidenceLevel: 93
  },
  {
    id: "GEDI02_A_2023210_01_01",
    lat: 44.2510,
    lon: -122.1480,
    biomeId: "pacific_nw",
    rh98: 58.4,
    rh75: 47.9,
    rh50: 34.2,
    agbd: 495.2,
    uncertaintyLower: 452.1,
    uncertaintyUpper: 538.3,
    intervalWidth: 86.2,
    beamType: "Power (Full Beam)",
    solarElevation: 42.1,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.994,
    ndvi: 0.82,
    evi: 0.59,
    cloudProximityKm: 48.0,
    confidenceLevel: 90
  },
  {
    id: "GEDI02_A_2023240_04_01",
    lat: 13.2580,
    lon: 75.2580,
    biomeId: "western_ghats",
    rh98: 35.1,
    rh75: 28.4,
    rh50: 19.5,
    agbd: 275.6,
    uncertaintyLower: 251.2,
    uncertaintyUpper: 300.0,
    intervalWidth: 48.8,
    beamType: "Power (Full Beam)",
    solarElevation: -18.5,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.991,
    ndvi: 0.83,
    evi: 0.60,
    cloudProximityKm: 25.0,
    confidenceLevel: 94
  },
  {
    id: "GEDI02_A_2023205_02_01",
    lat: 61.1290,
    lon: -135.5380,
    biomeId: "boreal_taiga",
    rh98: 17.2,
    rh75: 13.1,
    rh50: 8.6,
    agbd: 69.8,
    uncertaintyLower: 58.8,
    uncertaintyUpper: 80.8,
    intervalWidth: 22.0,
    beamType: "Coverage",
    solarElevation: 38.4,
    qualityFlag: 1,
    degradeFlag: 0,
    sensitivity: 0.988,
    ndvi: 0.67,
    evi: 0.44,
    cloudProximityKm: 42.0,
    confidenceLevel: 95
  }
];

export const MODEL_EVALUATION = {
  metrics: {
    spatiallyHeldOut: {
      r2: 0.742,
      rmse: 32.4,
      mae: 24.1,
      coverage90: 91.4,
      meanWidth: 43.2
    },
    randomSplitBenchmark: {
      r2: 0.918,
      rmse: 18.2,
      mae: 13.5,
      note: "Random split yields artificially inflated metrics due to geographic proximity leakage between neighboring train/test pixels."
    }
  },
  scatterData: [
    { observed: 48, predicted: 52, lower: 38, upper: 66, uncertainty: 28 },
    { observed: 75, predicted: 71, lower: 58, upper: 84, uncertainty: 26 },
    { observed: 110, predicted: 104, lower: 88, upper: 120, uncertainty: 32 },
    { observed: 135, predicted: 142, lower: 124, upper: 160, uncertainty: 36 },
    { observed: 162, predicted: 158, lower: 140, upper: 176, uncertainty: 36 },
    { observed: 184, predicted: 190, lower: 170, upper: 210, uncertainty: 40 },
    { observed: 210, predicted: 202, lower: 180, upper: 224, uncertainty: 44 },
    { observed: 235, predicted: 245, lower: 221, upper: 269, uncertainty: 48 },
    { observed: 265, predicted: 258, lower: 232, upper: 284, uncertainty: 52 },
    { observed: 290, predicted: 302, lower: 274, upper: 330, uncertainty: 56 },
    { observed: 320, predicted: 312, lower: 282, upper: 342, uncertainty: 60 },
    { observed: 350, predicted: 364, lower: 331, upper: 397, uncertainty: 66 },
    { observed: 385, predicted: 375, lower: 339, upper: 411, uncertainty: 72 },
    { observed: 420, predicted: 438, lower: 398, upper: 478, uncertainty: 80 },
    { observed: 460, predicted: 448, lower: 404, upper: 492, uncertainty: 88 },
    { observed: 510, predicted: 495, lower: 445, upper: 545, uncertainty: 100 }
  ],
  featureImportance: [
    { name: "GEDI RH98 (Canopy Height)", importance: 38.4, category: "LiDAR Waveform" },
    { name: "Sentinel-2 Red Edge (B8A/B5)", importance: 21.6, category: "Optical Multispectral" },
    { name: "GEDI RH50 (Median Return)", importance: 14.2, category: "LiDAR Waveform" },
    { name: "Sentinel-2 NDVI & EVI", importance: 11.5, category: "Vegetation Index" },
    { name: "Sentinel-2 SWIR B11/B12", importance: 7.8, category: "Optical Multispectral" },
    { name: "SRTM Elevation & Terrain Slope", importance: 6.5, category: "Geomorphology" }
  ]
};

export const UNCERTAINTY_CALIBRATION = {
  levels: [
    { nominal: 50, empirical: 51.2, widthMgHa: 19.4, coverageDelta: "+1.2%" },
    { nominal: 60, empirical: 60.8, widthMgHa: 24.8, coverageDelta: "+0.8%" },
    { nominal: 70, empirical: 70.5, widthMgHa: 30.2, coverageDelta: "+0.5%" },
    { nominal: 80, empirical: 81.1, widthMgHa: 36.4, coverageDelta: "+1.1%" },
    { nominal: 90, empirical: 91.4, widthMgHa: 43.2, coverageDelta: "+1.4%" },
    { nominal: 95, empirical: 95.8, widthMgHa: 52.6, coverageDelta: "+0.8%" },
    { nominal: 99, empirical: 99.1, widthMgHa: 68.5, coverageDelta: "+0.1%" }
  ],
  epistemicVsAleatoric: {
    inDistribution: { epistemic: 18, aleatoric: 82, totalUncertainty: "±18.4 Mg/ha", label: "Homogeneous Mature Canopy" },
    edgeDistribution: { epistemic: 46, aleatoric: 54, totalUncertainty: "±34.2 Mg/ha", label: "Degraded Secondary Forest" },
    outOfDistribution: { epistemic: 78, aleatoric: 22, totalUncertainty: "±62.8 Mg/ha", label: "Steep Topography / High Cloud Proximity" }
  }
};

export const RESEARCH_PIPELINE = [
  {
    step: "01",
    title: "NASA GEDI Waveform Extraction & Quality Filtering",
    subtitle: "LiDAR Footprint Screening",
    details: "Extracts RH98, RH75, and RH50 from full-waveform LiDAR footprints. Filters out degraded shots, low beam sensitivity (<0.98), and daytime solar noise.",
    sensor: "NASA GEDI L2A/L4A (ISS)"
  },
  {
    step: "02",
    title: "Sentinel-2 L2A Surface Reflectance & Indices",
    subtitle: "Harmonized Multispectral Imagery",
    details: "Ingests 10m/20m multispectral bands (B2, B3, B4, B8, B11, B12). Computes cloud-masked cloud probability, NDVI, EVI, and Red-Edge vegetation indices.",
    sensor: "Copernicus Sentinel-2 MSI"
  },
  {
    step: "03",
    title: "Spatially Held-Out Block Partitioning",
    subtitle: "Spatial Autocorrelation Guard",
    details: "Partitions training and evaluation sites into spatial blocks with a mandatory >50km spatial buffer, preventing the artificial over-optimism of random cross-validation.",
    sensor: "Spatial Grid Clustering"
  },
  {
    step: "04",
    title: "Machine Learning Biomass Estimation",
    subtitle: "Ensemble Gradient Boosting & Deep Features",
    details: "Fuses vertical LiDAR metrics and spectral texture to estimate Aboveground Biomass Density (AGBD) across contiguous forest landscapes.",
    sensor: "XGBoost + Spatial Neural Process"
  },
  {
    step: "05",
    title: "Conformal Uncertainty Quantification",
    subtitle: "Finite-Sample Calibrated Intervals",
    details: "Calculates mathematically calibrated prediction intervals [q_lower, q_upper] at targeted coverage rates without Gaussian distribution assumptions.",
    sensor: "Conformal Inference Engine"
  }
];
