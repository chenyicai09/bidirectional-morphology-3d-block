"""
Step 3: Self-Organising Map (SOM) Clustering & Context-Based SOMEncoding in Python.

Provides:
1. Exact loading of the published 10x10 SOM models (`AllBlockMetric`, `OneBMC`, `Spacemate`, `BlockShape`)
   and exact calculation of the 100-dimensional `SOMEncoding` feature vectors (Eqs. 3-4 of the paper).
2. Pure-NumPy Kohonen 10x10 SOM trainer (Gaussian neighborhood, decaying learning rate & radius)
   for training new SOM models on custom urban block datasets without requiring Wolfram Mathematica.
"""

from __future__ import annotations
import json
import os
import numpy as np

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))


def normalize_features(
    X: np.ndarray,
    means: np.ndarray | None = None,
    stds: np.ndarray | None = None,
) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """
    Two-stage feature normalization matching the published pipeline:
    1. Column-wise Z-score standardization (ddof=1): z = (x - mean) / std
    2. Row-wise L2 unit normalization: x_hat = z / ||z||_2
    """
    X = np.asarray(X, dtype=np.float64)
    if means is None:
        means = X.mean(axis=0)
    if stds is None:
        stds = X.std(axis=0, ddof=1)
    Z = (X - means) / np.where(stds == 0, 1.0, stds)
    norms = np.linalg.norm(Z, axis=1, keepdims=True)
    X_norm = Z / np.where(norms == 0, 1.0, norms)
    return X_norm, means, stds


def compute_som_encoding(X_norm: np.ndarray, weights: np.ndarray) -> np.ndarray:
    """
    Compute K-dimensional SOMEncoding vectors (Eqs. 3 & 4):
        s_i = [ d(x_i, w_1), d(x_i, w_2), ..., d(x_i, w_K) ]
    where d(x, w_j) is the Euclidean distance between normalized feature vector x and neuron j weight w_j.
    """
    X_norm = np.asarray(X_norm, dtype=np.float64)
    W = np.asarray(weights, dtype=np.float64)
    if X_norm.ndim == 1:
        return np.linalg.norm(W - X_norm[None, :], axis=1)
    return np.linalg.norm(X_norm[:, None, :] - W[None, :, :], axis=2)


def load_published_som(metric_set: str = "AllBlockMetric") -> dict:
    """Load one of the 4 published 10x10 SOM models ('AllBlockMetric', 'OneBMC', 'Spacemate', 'BlockShape')."""
    som_path = os.path.join(REPO_ROOT, f"data/som_models/{metric_set}_som_10x10.json")
    with open(som_path, "r", encoding="utf-8") as f:
        return json.load(f)


def train_kohonen_som(
    X_norm: np.ndarray,
    grid_w: int = 10,
    grid_h: int = 10,
    iterations: int = 1000,
    lr_init: float = 0.5,
    sigma_init: float | None = None,
    seed: int = 42,
) -> np.ndarray:
    """
    Train a 2D Kohonen Self-Organising Map with Euclidean distance and Gaussian neighborhood
    (Section 3.3 of Cai et al., 2025) on custom datasets in pure NumPy.
    """
    rng = np.random.default_rng(seed)
    N, D = X_norm.shape
    K = grid_w * grid_h
    if sigma_init is None:
        sigma_init = max(grid_w, grid_h) / 2.0

    # Grid coordinates (K, 2)
    coords = np.array([(r, c) for r in range(grid_h) for c in range(grid_w)], dtype=np.float64)
    grid_dist_sq = np.sum((coords[:, None, :] - coords[None, :, :]) ** 2, axis=2)

    # Random unit-normalized weight initialization
    W = rng.random((K, D))
    W /= np.linalg.norm(W, axis=1, keepdims=True)

    tau_sigma = iterations / np.log(max(sigma_init, 1.0001))
    for it in range(iterations):
        lr = lr_init * np.exp(-it / iterations)
        sigma = max(0.5, sigma_init * np.exp(-it / tau_sigma))
        two_sigma_sq = 2.0 * (sigma ** 2)

        # Permute samples per epoch
        order = rng.permutation(N)
        for idx in order:
            x = X_norm[idx]
            bmu = int(np.argmin(np.sum((W - x) ** 2, axis=1)))
            h = np.exp(-grid_dist_sq[bmu] / two_sigma_sq)[:, None]
            W += lr * h * (x - W)

    return W


if __name__ == "__main__":
    with open(os.path.join(REPO_ROOT, "data/metrics/block_metrics_15d.json"), "r", encoding="utf-8") as f:
        records = json.load(f)
    X15 = np.array([r["metrics"] for r in records], dtype=np.float64)

    for mset in ["AllBlockMetric", "OneBMC", "Spacemate", "BlockShape"]:
        som = load_published_som(mset)
        cols = som["featureIndices"]
        W = np.array(som["weights"], dtype=np.float64)
        means = np.array(som["means"], dtype=np.float64)
        stds = np.array(som["stds"], dtype=np.float64)

        X_norm, _, _ = normalize_features(X15[:, cols], means=means, stds=stds)
        S = compute_som_encoding(X_norm, W)
        bmus = np.argmin(S, axis=1)
        print(
            f"[{mset:<14s}] Input dim = {len(cols):2d}D -> SOMEncoding shape = {S.shape}, "
            f"active BMUs = {len(np.unique(bmus)):3d}/100"
        )
