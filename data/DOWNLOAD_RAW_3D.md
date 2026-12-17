# Raw 3D Block Models & GIS Source Data (`v1.0.0` Release Assets)

This repository adopts a two-tier data layout so `git clone` stays fast (~32 MB) while 100% of raw 3D meshes and GIS source files remain directly downloadable from **GitHub Releases**:

## 1. Bundled Directly in Git (`data/` & `web/public/data/`)

Cloned automatically with the repository — sufficient for **Option A (Reproducing all paper SOM & retrieval results and running the 3D Web Explorer)**:

- `data/metrics/block_metrics_15d.json` & `wholefeatures15.json`: All 15 urban morphology indicators (UMIs) across 14,248 NYC city blocks.
- `data/metrics/block_metadata.json`: Block centroid coordinates (`lon`, `lat`), building counts, gross block areas ($\text{m}^2$), and Paper Benchmark Case 1–9 mappings.
- `data/metrics/metric_sets_config.json`: Definitions, summary statistics, 15×15 Pearson correlation matrix, and indicator compositions of the 4 metric sets.
- `data/som_models/*_som_10x10.json` & `mathematica_raw/*.m`: Trained `10×10` SOM neuron weights and standardization parameters for `AllBlockMetric`, `OneBMC`, `Spacemate`, and `BlockShape`.
- `web/public/data/`: High-compression binary 3D block shards (`20.9 MB` covering all 14,248 NYC blocks, supporting real-time Three.js rendering and single-block `.OBJ` export in the browser).

---

## 2. Bulk Raw Archives on GitHub Releases (`v1.0.0`)

Download from **[Releases → `v1.0.0`](https://github.com/chenyicai09/bidirectional-morphology-3d-block/releases/tag/v1.0.0)** (needed for **Option B: Running Step 1 GIS preprocessing from scratch** or batch-loading raw `.obj` meshes in external 3D CAD tools):

| Release Asset | Contents | Recommended Extraction Path |
| :--- | :--- | :--- |
| **`nyc_14248_3d_blocks_obj.zip`** | All **14,248** raw Wavefront `.obj` 3D city block models (`plot_models/{aoiId}.obj`, extruded building prisms from `trimesh`). | Unzip into `data/` → `data/plot_models/*.obj` |
| **`nyc_raw_osm_and_shapefiles.zip`** | Raw NYC OpenStreetMap extract (`newyorkcity.osm.pbf`), sliced urban block boundaries (`newyorkaoi.shp/.shx/.dbf/.cpg`), height-imputed building footprints (`buildings_plotindex.shp/.shx/.dbf/.prj/.cpg`), and valid block index list (`aoiindexes.json`). | Unzip into `data/` → `data/raw_gis/*` |

### Quick CLI Download (via GitHub CLI `gh`)

```bash
# Download both archives from Release v1.0.0 and extract into data/
gh release download v1.0.0 -D ./data
unzip ./data/nyc_raw_osm_and_shapefiles.zip -d ./data
unzip ./data/nyc_14248_3d_blocks_obj.zip -d ./data
```
