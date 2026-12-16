# Raw 3D Models & GIS Source Archives

All **14,248 3D city block geometries**, **15 urban morphology indicators**, and **4 trained 10×10 SOM models** are **already bundled in compressed binary form** inside this repository (`data/` and `web/public/data/`):

- **Interactive Web Explorer (`web/`)**: Renders and exports `.obj` 3D models on-the-fly for **all 14,248 NYC city blocks** directly in the browser.
- **Metrics & Metadata (`data/metrics/`)**:
  - `block_metrics_15d.json` & `wholefeatures15.json`: Full 15D morphological indicators for all 14,248 blocks.
  - `block_metadata.json`: Geographic coordinates (`lon`, `lat`), building counts, block footprint area ($\text{m}^2$), and Paper Case 1–9 mappings.
- **Trained SOM Weights (`data/som_models/`)**:
  - `AllBlockMetric_som_10x10.json`, `OneBMC_som_10x10.json`, `Spacemate_som_10x10.json`, `BlockShape_som_10x10.json` + original Wolfram Mathematica `.m` files in `mathematica_raw/`.

## Downloading Individual Raw `.obj` / `.jpg` / Shapefile Archives

Because 14,248 uncompressed ASCII `.obj` files (~519 MB), `.jpg` thumbnails (~448 MB), and intermediate NYC shapefiles (~1.3 GB) exceed GitHub's single-file Git tracking limits, raw bulk archives are distributed via **GitHub Releases**:

1. **`nyc_14248_3d_blocks_obj.zip`**: 14,248 raw Wavefront `.obj` 3D block models (`plot_models/{aoiId}.obj`).
2. **`nyc_14248_2d_previews_jpg.zip`**: 14,248 2D block footprint & height-coded building preview images (`plot_imgs/{aoiId}.jpg`).
3. **`newyorkcity.osm.pbf`**: Raw OpenStreetMap extract used in Step 1 (`01_NYC_3D_Block_Extraction_and_15_UMIs.ipynb`).

*(Maintainer note: run `python3 scripts/package_release_assets.py` locally to generate the release ZIP packages for uploading to GitHub Releases or Zenodo.)*
