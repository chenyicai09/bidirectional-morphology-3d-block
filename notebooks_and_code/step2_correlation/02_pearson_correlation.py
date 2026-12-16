"""
Reproduce Fig. 5: Pairwise Pearson Correlation Heatmap of the 15 Urban Morphology Indicators (UMIs).

Reference:
Cai, C., Li, B., Zhang, Q., Wang, X., Biljecki, F., & Herthogs, P. (2025).
Bi-directional mapping of morphology metrics and 3D city blocks for enhanced characterisation
and generation of urban form. Sustainable Cities and Society, 129, 106441.
"""

import json
import os
import numpy as np

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
DATA_PATH = os.path.join(REPO_ROOT, "data/metrics/wholefeatures15.json")

NAMES_SHORT = [
    "MaxH", "BCR", "FAR", "MinH", "AveH",
    "SDH", "WAH", "CAR", "GHWR", "NOB",
    "BA", "AS", "OSR", "BSF", "BSS",
]


def compute_correlation_matrix(use_full_dataset: bool = True, sample_size: int = 2000, seed: int = 42) -> np.ndarray:
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    features = [data[k] for k in data]
    arr = np.array(features, dtype=np.float64)
    if not use_full_dataset and sample_size < len(arr):
        rng = np.random.default_rng(seed)
        idx = rng.choice(len(arr), size=sample_size, replace=False)
        arr = arr[idx]

    return np.corrcoef(arr, rowvar=False)


def plot_heatmap(corr_matrix: np.ndarray, out_path: str | None = None) -> None:
    import matplotlib.pyplot as plt

    corr_rounded = np.round(corr_matrix, 2)
    fig, ax = plt.subplots(figsize=(11, 9))
    im = ax.imshow(corr_rounded, cmap="viridis", vmin=-1.0, vmax=1.0, interpolation="nearest")
    ax.grid(False)

    ax.set_xticks(range(len(NAMES_SHORT)), labels=NAMES_SHORT, rotation=90, ha="right", rotation_mode="anchor")
    ax.set_yticks(range(len(NAMES_SHORT)), labels=NAMES_SHORT)

    for i in range(len(NAMES_SHORT)):
        for j in range(len(NAMES_SHORT)):
            ax.text(j, i, f"{corr_rounded[i, j]:.2f}", ha="center", va="center", color="w", fontsize=8)

    ax.set_title("Pearson Correlation Heatmap of 15 Urban Morphological Indicators (NYC, N = 14,248)")
    fig.colorbar(im, ax=ax, format="%.2f")
    fig.tight_layout()

    if out_path:
        fig.savefig(out_path, dpi=200)
        print(f"Saved heatmap to {out_path}")
    else:
        plt.show()


if __name__ == "__main__":
    corr = compute_correlation_matrix(use_full_dataset=True)
    print("15x15 Pearson Correlation Matrix (N = 14,248 NYC 3D City Blocks):")
    header = "      " + " ".join(f"{n:>6s}" for n in NAMES_SHORT)
    print(header)
    for idx, name in enumerate(NAMES_SHORT):
        row_str = " ".join(f"{corr[idx, j]:6.2f}" for j in range(len(NAMES_SHORT)))
        print(f"{name:>5s} {row_str}")
