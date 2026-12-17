# Bi-Directional Mapping of Morphology Metrics and 3D City Blocks

[![Live Web Explorer](https://img.shields.io/badge/Live%203D%20Explorer-GitHub%20Pages-0ea5e9?logo=github)](https://chenyicai09.github.io/bidirectional-morphology-3d-block/)
[![Journal](https://img.shields.io/badge/Journal-Sustainable%20Cities%20and%20Society-2E8B57)](https://doi.org/10.1016/j.scs.2025.106441)
[![DOI](https://img.shields.io/badge/DOI-10.1016%2Fj.scs.2025.106441-blue)](https://doi.org/10.1016/j.scs.2025.106441)
[![License: MIT](https://img.shields.io/badge/Code%20License-MIT-sky.svg)](./LICENSE)
[![Data: CC BY-NC 4.0](https://img.shields.io/badge/Data-CC%20BY--NC%204.0-amber.svg)](https://creativecommons.org/licenses/by-nc/4.0/)

Official code, full New York City 3D block dataset (14,248 city blocks), trained Self-Organising Map (SOM) models, and interactive **3D SOM Urban Block Retrieval Web Application** for the published article:

> **Bi-directional mapping of morphology metrics and 3D city blocks for enhanced characterisation and generation of urban form**
> **Chenyi Cai**\*, **Biao Li**, **Qiyan Zhang**, **Xiao Wang**, **Filip Biljecki**, **Pieter Herthogs**
> *Sustainable Cities and Society*, Volume 129, 2025, 106441.
> Open Access Article: https://doi.org/10.1016/j.scs.2025.106441

### Live Interactive 3D SOM Retrieval Platform

Explore all **14,248 3D NYC city blocks**, `10×10` SOM topological clusters, `100D SOMEncoding` context vectors, and real-time bi-directional retrieval directly in your browser:

**https://chenyicai09.github.io/bidirectional-morphology-3d-block/**

---

## Overview

In performance-driven computational urban design (CUD), form generation typically follows a one-way *metric-to-form* logic (using simplified parametric prototypes), whereas environmental performance evaluation follows the inverse *form-to-metric* logic (on complex existing urban fabrics). Bridging optimised morphology metrics back into realistic, diverse 3D urban block models remains a major bottleneck.

This repository implements our **four-step bi-directional mapping framework** across **14,248 real-world 3D city blocks in New York City**:

1. **Step 1 — 3D Blocks & 15 Urban Morphology Indicators (UMIs)**: Quantifies 3D block morphology across four characteristic categories (*Height*, *SurfaceRatio*, *BlockContent*, *Block2DShape*).
2. **Step 2 — Topological Clustering via 10×10 Self-Organising Maps (SOMs)**: Evaluates and compares four distinct morphology metric sets:
   - **`AllBlockMetric` (15 UMIs, Proposed)**: `MaxH, BCR, FAR, MinH, AveH, SDH, WAH, CAR, GHWR, NOB, BA, AS, OSR, BSF, BSS`
   - **`OneBMC` (4 UMIs, Proposed streamlined set)**: `BCR, WAH, NOB, BA` (one representative indicator per characteristic category)
   - **`Spacemate` (4 UMIs, Berghauser Pont & Haupt, 2005/2021)**: `AS, BCR, FAR, OSR`
   - **`BlockShape` (4 UMIs, Xu & Li, 2019)**: `BA, BSF, FAR, BSS`
3. **Step 3 — Context-Based `SOMEncoding` (100D)**: Re-encodes normalised feature vectors $\hat{x}$ by computing their Euclidean distance field across all $K = 100$ trained SOM neurons:
   $$s(\hat{x}) = \big[\,\|\hat{x} - w_1\|_2,\; \|\hat{x} - w_2\|_2,\; \dots,\; \|\hat{x} - w_{100}\|_2\,\big] \in \mathbb{R}^{100}$$
4. **Step 4 — Flexible Bi-Directional 3D Block Retrieval**: Retrieves diverse, morphologically consistent 3D city block models from either a target 3D block (*Form → Metric → Form*) or target performance/design metrics (*Metric → Form*).

---

## Reproduction Guide: Choose Your Workflow

Depending on your goal, we provide **two separate step-by-step reproduction paths**:

- **[Workflow A — Directly Reproduce Paper Results & Run 3D Web App (Fastest)](#workflow-a--directly-reproduce-paper-results--run-3d-web-app)**: Uses the pre-computed 15D indicator tables, trained 10×10 SOM weights, and compressed 3D block shards already bundled in this Git repository. **No large GIS download or Mathematica license required.**
- **[Workflow B — Run Full Pipeline from Raw OSM / Shapefile Data Processing](#workflow-b--run-full-pipeline-from-raw-osm--shapefile-data-processing)**: Downloads the raw NYC OpenStreetMap `.osm.pbf`, Shapefiles, and 14,248 raw `.obj` meshes from **[GitHub Releases (`v1.0.0`)](https://github.com/chenyicai09/bidirectional-morphology-3d-block/releases/tag/v1.0.0)** to execute everything from road-network block slicing and height imputation to 3D `.obj` generation, indicator calculation, SOM training, and retrieval.

---

### Workflow A — Directly Reproduce Paper Results & Run 3D Web App

Recommended if you want to immediately verify the paper's correlation analysis, `SOMEncoding` vectors, and 3D case retrieval rankings, or run the interactive 3D web platform locally.

#### A1. Clone the Repository

```bash
git clone https://github.com/chenyicai09/bidirectional-morphology-3d-block.git
cd bidirectional-morphology-3d-block
```

#### A2. Reproduce Correlation, SOMEncoding & Case 1–9 Retrievals in Python

```bash
# 1. Install lightweight Python dependencies (only numpy & matplotlib needed for Workflow A)
pip install numpy matplotlib

# 2. Reproduce the 15x15 Pearson Correlation Matrix (Paper Fig. 5)
python3 notebooks_and_code/step2_correlation/02_pearson_correlation.py

# 3. Verify all 4 trained 10x10 SOM models & 100D SOMEncoding vectors (Paper Section 3.3–3.4)
python3 notebooks_and_code/step3_som_and_encoding/som_encoding.py

# 4. Reproduce 3D block retrievals across all 4 metric sets for Paper Cases 1–9 (Paper Figs. 10–13)
python3 notebooks_and_code/step4_retrieval_eval/retrieve_3d_blocks.py --case 1 --topk 5
python3 notebooks_and_code/step4_retrieval_eval/retrieve_3d_blocks.py          # Run all 9 benchmark cases
```

Example output for **Case 1** (exact match with **Paper Fig. 10**):
```text
Case 1: Low-density courtyard/perimeter block  (Sample Index: 12056, OBJ Model: 12265.obj)
----------------------------------------------------------------------------------------
  AllBlockMetric  -> #1 3475.obj (d=0.108), #2 12238.obj (d=0.117), #3 3381.obj (d=0.137), #4 12245.obj (d=0.150), #5 5025.obj (d=0.152)
  OneBMC          -> #1 1287.obj (d=0.052), #2 13901.obj (d=0.062), #3 9563.obj (d=0.071), #4 1997.obj (d=0.094), #5 13894.obj (d=0.109)
  Spacemate       -> #1 9564.obj (d=0.042), #2 9337.obj (d=0.045), #3 5110.obj (d=0.048), #4 13840.obj (d=0.053), #5 8216.obj (d=0.055)
  BlockShape      -> #1 13015.obj (d=0.001), #2 1688.obj (d=0.009), #3 12238.obj (d=0.017), #4 3474.obj (d=0.017), #5 3475.obj (d=0.019)
```

*(Optional: If you prefer Wolfram Mathematica, open `notebooks_and_code/step4_retrieval_eval/Case_Retrieval_Evaluation.nb` directly with the raw `.m` weights in `data/som_models/mathematica_raw/`.)*

#### A3. Run the Interactive 3D SOM Retrieval Web Application Locally

The web platform is already hosted live at **https://chenyicai09.github.io/bidirectional-morphology-3d-block/**. To run or customize it locally:

```bash
cd web
npm install
npm run dev
```

Open `http://localhost:5173/` to explore all **14,248 NYC 3D blocks** interactively in Three.js, inspect the `10×10` SOM topology & `100D SOMEncoding` grayscale matrices, drag **15 morphology metric sliders** for real-time *Metric-to-Form* synthesis, compare all 4 metric sets side-by-side, and export `.OBJ` models.

---

### Workflow B — Run Full Pipeline from Raw OSM / Shapefile Data Processing

Recommended if you want to reproduce the entire geospatial data pipeline from raw OpenStreetMap road slicing, missing height imputation, and batch 3D `.obj` mesh extrusion through SOM training, or adapt the pipeline to a new city dataset.

#### B1. Create the Full Geospatial Python Environment

```bash
conda env create -f environment.yml
conda activate urban-morphology-som
```

#### B2. Download Raw GIS & Bulk 3D `.OBJ` Archives from GitHub Releases

Download both assets attached to **[Release `v1.0.0`](https://github.com/chenyicai09/bidirectional-morphology-3d-block/releases/tag/v1.0.0)** (`nyc_raw_osm_and_shapefiles.zip` and `nyc_14248_3d_blocks_obj.zip`) and extract them into `data/`:

```bash
# Using GitHub CLI (or download manually from the Releases tab on GitHub):
gh release download v1.0.0 -D ./data

# Extract raw GIS inputs -> ./data/raw_gis/ (newyorkcity.osm.pbf, newyorkaoi.*, buildings_plotindex.*)
unzip ./data/nyc_raw_osm_and_shapefiles.zip -d ./data

# Extract all 14,248 raw Wavefront .obj 3D block models -> ./data/plot_models/*.obj
unzip ./data/nyc_14248_3d_blocks_obj.zip -d ./data
```

#### B3. Step 1 — OSM Road Slicing, Height Imputation, 3D Mesh Generation & 15 UMIs

Launch JupyterLab and open `notebooks_and_code/step1_data_and_metrics/01_NYC_3D_Block_Extraction_and_15_UMIs.ipynb`:

```bash
jupyter lab notebooks_and_code/step1_data_and_metrics/01_NYC_3D_Block_Extraction_and_15_UMIs.ipynb
```

Inside the notebook, you can either:
1. **Start from raw OpenStreetMap (`Cell 5`)**: Reads `../../data/raw_gis/newyorkcity.osm.pbf` via `pyrosm`, extracts building footprints and road networks (`Primary`, `Secondary`, `Residential`), slices urban block polygons (`newyorkaoi.shp`), imputes missing building heights using surrounding building averages, and spatially joins buildings to blocks (`buildings_plotindex.shp`).
2. **Or resume from the pre-sliced Shapefile checkpoint (`Cell 54`)**: Directly loads `../../data/raw_gis/newyorkaoi.shp` and `../../data/raw_gis/buildings_plotindex.shp`, extrudes 3D `.obj` block models via `trimesh`, and computes all **15 Urban Morphology Indicators** (`MaxH, BCR, FAR, MinH, AveH, SDH, WAH, CAR, GHWR, NOB, BA, AS, OSR, BSF, BSS` → `wholefeatures15.json`).

#### B4. Step 2 — Indicator Correlation Analysis & Metric Set Formulation

Run `notebooks_and_code/step2_correlation/02_pearson_correlation.py` (or `02_Pearson_Correlation_for_Indicators.ipynb`) on the extracted 15D feature table to evaluate pairwise linear correlations (Fig. 5) and formulate streamlined metric sets (such as `OneBMC`).

#### B5. Step 3 — Train 10×10 Self-Organising Maps & Generate 100D `SOMEncoding`

- **Option 1 (Python / NumPy)**: Call `normalize_features()` and `train_kohonen_som(X_norm, grid_w=10, grid_h=10, iterations=1000)` in `notebooks_and_code/step3_som_and_encoding/som_encoding.py` to train a new `10×10` SOM with Euclidean distance and Gaussian neighbourhood decay, then call `compute_som_encoding(X_norm, W)` to obtain the 100D context-encoded vectors.
- **Option 2 (Wolfram Mathematica — Exact Paper Training Setup)**: Run `AllBlockMetric_SOM_10x10.nb` (15D) and `OneBMC_SOM_10x10.nb` (4D) in `notebooks_and_code/step3_som_and_encoding/`.

#### B6. Step 4 — Bi-Directional Case Retrieval & Comparative Metric Set Evaluation

Run `notebooks_and_code/step4_retrieval_eval/retrieve_3d_blocks.py` (or `Case_Retrieval_Evaluation.nb` in Mathematica) to rank candidate 3D blocks by Euclidean distance in 100D `SOMEncoding` space and compare retrieval fidelity across metric sets.

---

## Repository Directory Structure

```text
.
├── data/
│   ├── metrics/                          # Bundled in Git: 15 UMIs, coordinates & 4 metric set configs
│   │   ├── block_metrics_15d.json
│   │   ├── wholefeatures15.json
│   │   ├── block_metadata.json
│   │   └── metric_sets_config.json
│   ├── som_models/                       # Bundled in Git: 4 trained 10x10 SOM weights (.json + raw .m)
│   │   ├── AllBlockMetric_som_10x10.json
│   │   ├── OneBMC_som_10x10.json
│   │   ├── Spacemate_som_10x10.json
│   │   ├── BlockShape_som_10x10.json
│   │   └── mathematica_raw/
│   ├── raw_gis/                          # (Unzipped from Release v1.0.0 for Workflow B)
│   ├── plot_models/                      # (Unzipped from Release v1.0.0: 14,248 raw .obj meshes)
│   └── DOWNLOAD_RAW_3D.md                # Release data dictionary & extraction instructions
│
├── notebooks_and_code/
│   ├── step1_data_and_metrics/           # Step 1: OSM slicing, 3D extrusion & 15 UMIs calculation
│   ├── step2_correlation/                # Step 2: 15x15 Pearson correlation analysis (Fig. 5)
│   ├── step3_som_and_encoding/           # Step 3: 10x10 SOM clustering & 100D SOMEncoding (.py + .nb)
│   └── step4_retrieval_eval/             # Step 4: Bi-directional 3D block retrieval (.py + .nb)
│
├── web/                                  # Interactive React + Three.js SOM 3D Block Explorer
│   └── public/data/                      # Compressed binary 3D shards (20.9 MB for all 14,248 blocks)
│
├── scripts/
│   ├── deploy_gh_pages.sh                # Standard build & deploy script to gh-pages branch
│   ├── github-pages-workflow.yml         # GitHub Actions workflow template for GitHub Pages
│   └── package_release_assets.py         # Maintainer script to package raw .obj and GIS release ZIPs
├── environment.yml                       # Full geospatial Conda environment (for Workflow B)
└── requirements.txt                      # Python pip dependencies
```

---

## Citation

If you find our methodology, dataset, or interactive SOM 3D visualisation helpful in your research, please cite:

```bibtex
@article{cai2025bidirectional,
  title   = {Bi-directional mapping of morphology metrics and 3D city blocks for enhanced characterisation and generation of urban form},
  author  = {Cai, Chenyi and Li, Biao and Zhang, Qiyan and Wang, Xiao and Biljecki, Filip and Herthogs, Pieter},
  journal = {Sustainable Cities and Society},
  volume  = {129},
  pages   = {106441},
  year    = {2025},
  doi     = {10.1016/j.scs.2025.106441}
}
```

## Acknowledgements

Part of this research was conducted at the Future Cities Lab Global at Singapore-ETH Centre (supported by the National Research Foundation, Prime Minister's Office, Singapore under its CREATE programme and ETH Zürich, with contributions from NUS, NTU, and SUTD), and funded in part by the National Natural Science Foundation of China (NSFC No. 52378008). Map data © OpenStreetMap contributors.
