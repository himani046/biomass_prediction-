# CarbonFusion AI — Uncertainty-Aware Forest Biomass and Carbon Intelligence

> **Planetary AI Climate-Tech Platform** fusing spaceborne NASA GEDI LiDAR and Copernicus Sentinel-2 multi-spectral satellite imagery with spatially held-out machine learning and calibrated conformal uncertainty estimation.

---

## 🌲 Visual Design Identity

Engineered with a **dark forest-green, premium command-center aesthetic**:
- **Deep Forest Green**: `#061D1C` / `#040E0D`
- **Dark Teal**: `#0B2927` / `#0E3632`
- **Emerald Green**: `#10483B`
- **Vivid Emerald**: `#159875`
- **Soft Mint Green**: `#64CBA5`
- **Light Mint Glow**: `#B5F0D7`
- **Subtle Cyan Accents**: `#38BDF8`
- **Working Light Mode**: Crisp white/off-white background (`#F4F9F6`) with dark forest green typography and emerald borders.

---

## 🚀 Key Platform Capabilities

### 1. Interactive 3D Earth & Satellite Observation Hero
- **Three.js WebGL 3D Globe**: Procedurally textured with rainforest chlorophyll concentrations and geospatial grids.
- **Atmospheric Glow & Fresnel Rim**: Glowing green outer envelope (`#159875`).
- **Active Orbiting Satellites**: 
  - **NASA GEDI**: ISS 51.6° inclination orbit with active conical scanning laser beam.
  - **Sentinel-2 MSI**: Sun-synchronous polar orbit constellation.
- **Global Biome Hubs & Arcs**: Connecting Amazon, Congo, Pacific Northwest, Western Ghats, and Boreal Taiga with bezier geospatial arcs.
- **Interaction**: Drag to rotate, hover biome markers to inspect real-time canopy height and biomass density.
- **Automatic Fallback**: Includes high-performance 2D Canvas Hologram fallback.

### 2. Spatially Held-Out Machine Learning Benchmarks
- **Spatial Autocorrelation Guard**: Eliminates the common remote sensing fallacy where random cross-validation artificially inflates $R^2$ due to neighboring pixel leakage.
- **True Spatial Generalization**: Spatially held-out $R^2 = 0.742$ across $>50\text{ km}$ buffer blocks.
- **Multi-Sensor Feature Ranking**: GEDI RH98 vertical height (38.4%), Sentinel-2 Red Edge chlorophyll (21.6%), GEDI RH50 (14.2%), and NDVI/EVI (11.5%).

### 3. Geospatial Observation Explorer (GIS Console)
- **Interactive Multi-Layer Map**:
  - `[x] GEDI LiDAR Footprints`: Individual 25m footprint shots along satellite tracks.
  - `[x] Biomass Density Heatmap`: Continuous raster aboveground biomass density (AGBD Mg/ha).
  - `[x] Sentinel-2 NDVI`: Near-infrared false color chlorophyll layer.
  - `[x] Uncertainty Bounds Mask`: Visualizing high-confidence vs high-uncertainty terrain.
- **Footprint Inspector**: Click any footprint to inspect Shot ID, Lat/Lon, RH98 Canopy Height, Predicted AGBD, 90% Confidence Interval, Beam Sensitivity, and Quality Flag.
- **Biome Switcher**: Quick jump between Amazon, Congo Basin, Pacific Northwest, Western Ghats, and Boreal Taiga.

### 4. Uncertainty Intelligence & Conformal Prediction
- **Interactive Confidence Slider**: Real-time interval adjustment across 50%, 60%, 70%, 80%, 90%, 95%, 99% nominal confidence.
- **Dynamic Prediction Interval Bell Curve**: Visualizes $[q_{lower}, q_{upper}]$ bounds adapting dynamically.
- **Empirical Coverage Validation**: Validated $91.4\%$ coverage at nominal $90.0\%$ target (+1.4% conservative margin).
- **Epistemic vs Aleatoric Decomposition**: Separating sensor noise from model out-of-distribution ignorance.
- **Carbon Market Integrity Floor**: Using conservative lower-bound discounting to prevent over-crediting and greenwashing in carbon registries.

---

## 🛠 Project Architecture

```
Carbon Fusion AI/
├── index.html                   # HTML5 Entry Point with Tailwind & Three.js CDNs
├── package.json                 # Project configuration (ES Modules)
├── tailwind.config.js           # Custom design tokens & emerald color palette
├── postcss.config.js            # PostCSS configuration
├── vite.config.js               # Vite bundler configuration
├── src/
│   ├── main.js                  # Application state, theme manager, scroll spy
│   ├── data/
│   │   └── mockData.js          # Verified scientific mock dataset (clearly marked demo data)
│   ├── styles/
│   │   └── main.css             # Glassmorphism, animations, theme transition styles
│   └── components/
│       ├── Navbar.js            # Responsive navigation & Working Light/Dark toggle
│       ├── Hero.js              # High-impact hero section with value proposition
│       ├── ThreeGlobe.js        # Interactive 3D Earth, satellites, laser scan
│       ├── KeyStats.js          # 4 Metric Cards with demo badges & sparklines
│       ├── PlatformOverview.js  # Multi-sensor fusion architecture & 5-step pipeline
│       ├── GeoExplorer.js       # Interactive GIS map console & Footprint inspector
│       ├── ModelPerformance.js  # Scatter plot (1:1 line), spatial CV vs random CV
│       ├── UncertaintyIntelligence.js # Dynamic interval slider & density distribution
│       ├── ResearchTech.js      # GEDI vs Sentinel-2 comparison & allometry formulas
│       ├── About.js             # Climate mission, ethics, transparency
│       └── Footer.js            # Scientific citations, telemetry status, sitemap
└── README.md
```

---

## 💻 How to Run the Website

### Option 1: Using Python HTTP Server (Zero Install)
```bash
python -m http.server 5173
```
Then open `http://localhost:5173` in your browser.

### Option 2: Using Vite
```bash
npx vite
# or
npm run dev
```

### Option 3: Direct File Open
You can also open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).

---

## 🔬 Scientific Data & References
- **NASA GEDI**: Global Ecosystem Dynamics Investigation (Dubayah et al., Science Advances 2020). Level 2A Elevation & Height Metrics, Level 4A Footprint Biomass.
- **Copernicus Sentinel-2**: European Space Agency (ESA) Multi-Spectral Instrument (MSI) Level-2A surface reflectance.
- **Conformal Prediction**: Distribution-free finite-sample predictive inference (Vovk et al., Angelopoulos & Bates).
- *Notice*: All observational parameters in this demo are reference values designed for hackathon evaluation and clearly labeled.
