# Bi-Directional Mapping of Morphology Metrics and 3D City Blocks

[![Journal](https://img.shields.io/badge/Journal-Sustainable%20Cities%20and%20Society-2E8B57)](https://doi.org/10.1016/j.scs.2025.106441)
[![DOI](https://img.shields.io/badge/DOI-10.1016%2Fj.scs.2025.106441-blue)](https://doi.org/10.1016/j.scs.2025.106441)
[![License: MIT](https://img.shields.io/badge/Code%20License-MIT-sky.svg)](./LICENSE)
[![Data: CC BY-NC 4.0](https://img.shields.io/badge/Data-CC%20BY--NC%204.0-amber.svg)](https://creativecommons.org/licenses/by-nc/4.0/)

Official code, dataset, trained Self-Organising Map (SOM) weights, and interactive **3D SOM Urban Block Retrieval Web Application** for the paper:

> **Bi-directional mapping of morphology metrics and 3D city blocks for enhanced characterisation and generation of urban form**
> **Chenyi Cai**\*, **Biao Li**, **Qiyan Zhang**, **Xiao Wang**, **Filip Biljecki**, **Pieter Herthogs**
> *Sustainable Cities and Society*, Volume 129, 2025, 106441.
> Open Access Article: https://doi.org/10.1016/j.scs.2025.106441

---

## Overview

In performance-driven computational urban design (CUD), form generation typically follows a one-way *metric-to-form* logic (using simplified parametric prototypes), whereas environmental performance evaluation follows the inverse *form-to-metric* logic (on complex existing urban fabrics). Bridging optimised morphology metrics back into realistic, diverse 3D urban block models remains a major bottleneck.

This repository provides a **bi-directional mapping framework** demonstrated on **14,248 real-world 3D city blocks in New York City**:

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

## Interactive Web Application (`web/`)

We provide a zero-backend, browser-native **Interactive SOM × 3D Block Retrieval Explorer** built with **React, TypeScript, Three.js, and Vite** that runs entirely client-side (deployable directly on **GitHub Pages**):

- **Interactive Three.js WebGL 3D Block Studio**: Orbit, zoom, toggle architectural white vs. building height-spectrum colouring, inspect all 15 UMIs, and export **Wavefront `.OBJ`** models (in physical meters) for any of the **14,248 NYC blocks**.
- **10×10 SOM Topology Explorer (Figs. 6, 7, Appendix A)**: Switch among all 4 trained SOM models, toggle *Weight RGB*, *Live `SOMEncoding` Activation*, *Single-UMI Component Planes*, or *Cluster Density*, and display `1×1` or `2×2` (400 blocks) 3D axonometric cells.
- **Visual `SOMEncoding` Pipeline (Fig. 8)**: Inspect the normalised feature vector $\hat{x}$ alongside the `10×10` grayscale `SOMEncoding` distance matrices of the target and Top-K retrieved blocks.
- **Bi-Directional Querying & 4-Set Comparison (Figs. 9–13)**:
  - One-click reproduction of **Paper Benchmark Cases 1–9**;
  - **Metric-to-Form Target Sliders** for real-time retrieval as morphology indicators (`FAR`, `BCR`, `WAH`, `OSR`, etc.) are adjusted;
  - **Side-by-Side 4-Metric-Set Comparison** mode and retrieval method comparison (*`SOMEncoding`* vs. *Direct Feature Euclidean* vs. *Same-BMU Only*).
- **Linked NYC 14,248-Block Spatial Map**: Visualises where the target block and its Top-K morphologically similar blocks are located across New York City, coloured by SOM cluster or any morphological indicator.
- **Bilingual UI**: One-click switch between **English (`EN`)** and **Chinese (`中文`)**.

### Run the Web App Locally

```bash
cd web
npm install
npm run dev
```

To deploy online for free: when the repository is public, move `scripts/github-pages-workflow.yml` to `.github/workflows/deploy-pages.yml` and enable **Settings → Pages → Source: GitHub Actions** to automatically build and publish the live 3D web app.

---

## Repository Structure

```text
.
├── data/
│   ├── metrics/
│   │   ├── block_metrics_15d.json        # 15 UMIs for all 14,248 NYC 3D city blocks
│   │   ├── wholefeatures15.json          # Raw dictionary keyed by AOI ID (backward-compatible)
│   │   ├── block_metadata.json           # Block centroids (lon, lat), building counts, areas & Cases 1-9
│   │   └── metric_sets_config.json       # Indicator definitions, stats, 15x15 PCC matrix & 4 metric sets
│   ├── som_models/
│   │   ├── AllBlockMetric_som_10x10.json # Trained 10x10 SOM weights & normalization stats (15D)
│   │   ├── OneBMC_som_10x10.json         # Trained 10x10 SOM weights & normalization stats (4D)
│   │   ├── Spacemate_som_10x10.json      # Trained 10x10 SOM weights & normalization stats (4D)
│   │   ├── BlockShape_som_10x10.json     # Trained 10x10 SOM weights & normalization stats (4D)
│   │   └── mathematica_raw/              # Original Wolfram Mathematica .m SOM weight exports
│   └── DOWNLOAD_RAW_3D.md                # Guide to bulk raw .obj / .jpg / OSM archives
│
├── notebooks_and_code/
│   ├── step1_data_and_metrics/
│   │   └── 01_NYC_3D_Block_Extraction_and_15_UMIs.ipynb   # OSM slicing, height imputation & 15 UMIs
│   ├── step2_correlation/
│   │   ├── 02_pearson_correlation.py                      # Reproduces 15x15 Pearson correlation (Fig. 5)
│   │   └── 02_Pearson_Correlation_for_Indicators.ipynb
│   ├── step3_som_and_encoding/
│   │   ├── som_encoding.py                                # Python SOM trainer + exact 100D SOMEncoding
│   │   ├── AllBlockMetric_SOM_10x10.nb                    # Original Mathematica SOM notebook (15D)
│   │   └── OneBMC_SOM_10x10.nb                            # Original Mathematica SOM notebook (4D)
│   └── step4_retrieval_eval/
│       ├── retrieve_3d_blocks.py                          # Reproduces Paper Cases 1-9 across all 4 sets
│       └── Case_Retrieval_Evaluation.nb                   # Original Mathematica retrieval notebook
│
├── web/                                  # Interactive React + Three.js SOM 3D Block Explorer
│   └── public/data/                      # High-compression binary 3D shards (20.9 MB for all 14,248 blocks)
│
├── environment.yml                       # Conda environment specification
└── requirements.txt                      # Python pip dependencies
```

---

## Reproducing the Paper Results in Python

No Wolfram Mathematica license is needed to run the Python reproduction scripts:

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Compute the 15x15 Pearson Correlation Matrix (Paper Fig. 5)
python3 notebooks_and_code/step2_correlation/02_pearson_correlation.py

# 3. Verify all 4 trained 10x10 SOM models and 100D SOMEncoding vectors
python3 notebooks_and_code/step3_som_and_encoding/som_encoding.py

# 4. Reproduce 3D block retrievals for Paper Benchmark Cases 1-9 (Figs. 10-13)
python3 notebooks_and_code/step4_retrieval_eval/retrieve_3d_blocks.py --case 1 --topk 5
```

Example output for **Case 1** (matching **Fig. 10** of the published paper):
```text
Case 1: Low-density courtyard/perimeter block  (Sample Index: 12056, OBJ Model: 12265.obj)
----------------------------------------------------------------------------------------
  AllBlockMetric  -> #1 3475.obj (d=0.108), #2 12238.obj (d=0.117), #3 3381.obj (d=0.137), #4 12245.obj (d=0.150), #5 5025.obj (d=0.152)
  OneBMC          -> #1 1287.obj (d=0.052), #2 13901.obj (d=0.062), #3 9563.obj (d=0.071), #4 1997.obj (d=0.094), #5 13894.obj (d=0.109)
  Spacemate       -> #1 9564.obj (d=0.042), #2 9337.obj (d=0.045), #3 5110.obj (d=0.048), #4 13840.obj (d=0.053), #5 8216.obj (d=0.055)
  BlockShape      -> #1 13015.obj (d=0.001), #2 1688.obj (d=0.009), #3 12238.obj (d=0.017), #4 3474.obj (d=0.017), #5 3475.obj (d=0.019)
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
