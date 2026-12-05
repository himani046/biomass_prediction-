# CarbonFusion AI — Global Forest Explorer

This repository now includes a global satellite-map explorer with a live Sentinel-2 catalogue query. It intentionally does **not** fabricate AGBD predictions.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal.

## What works in this frontend

- Global Esri World Imagery satellite basemap and OpenStreetMap street basemap.
- Click-to-select geographic coordinates and browser geolocation.
- Live STAC search against Element 84 Earth Search for Sentinel-2 L2A items within approximately 5 km of the selected coordinate, over the previous 90 days.
- Displays returned scene IDs, acquisition timestamps, cloud-cover metadata when available, and scene asset/record links.
- Research registry for the documented CarbonFusion experiments, with dataset scopes and validation metrics kept separate.

## Scientific data integrity

The map's satellite imagery is a basemap, not a biomass raster. Sentinel-2 catalogue results are scene metadata, not preprocessed model features. The current repository did not contain exported trained model artifacts or a verified inference API. Therefore no pixel-level AGBD prediction or uncertainty layer is presented as live.

### Documented experiment groups

1. Primary GEDI L4A V3 + Sentinel-2 + terrain baseline: Random Forest and XGBoost; 1,263 quality-filtered GEDI footprints; 22 geographic blocks; held-out RF RMSE 32.09 Mg/ha, MAE 24.03 Mg/ha, R² −0.120.
2. Separate Sentinel-1 VV/VH experiment: Extra Trees spatial CV mean RMSE 30.91 Mg/ha, MAE 23.17 Mg/ha, mean R² −0.040.
3. Alternative model notebook: CatBoost, Extra Trees, SVR, Gaussian Process Regression and HistGradientBoosting. Results must retain their own dataset/split labels.
4. Separate public multimodal patch experiment: Sentinel-2 + ALOS PALSAR-2; not pooled with the primary GEDI sample.
5. Uncertainty: primary split-conformal coverage 88.32% at a nominal 90% target, mean interval width 95.07 Mg/ha; separate geography-pair experiment mean coverage 90.337%, mean width 93.938 Mg/ha.

## To enable real AGBD inference

Export each trained pipeline together with its exact feature schema, preprocessing objects, model version, training dataset identifier and spatial validation report. Deploy a backend inference service. For global operation, also configure authenticated access to the required raster/footprint sources (for example, Google Earth Engine service credentials or an approved public cloud-optimized raster source). Only then should an AGBD prediction or uncertainty layer be enabled.

## Public data references

- [Element 84 Earth Search STAC](https://earth-search.aws.element84.com/v1/)
- [NASA GEDI data products](https://gedi.umd.edu/data/products/)
- [GEDI L4A Earth Engine catalogue](https://developers.google.com/earth-engine/datasets/catalog/LARSE_GEDI_GEDI04_A_002)
- [Copernicus Sentinel-2 SR Harmonized](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED)
- [Esri World Imagery](https://www.esri.com/en-us/arcgis/products/arcgis-living-atlas/overview)

## Current scope

This is a working live-imagery and Sentinel-2 catalogue explorer plus a transparent research registry. It is not yet a production global biomass prediction service or carbon accounting system.
