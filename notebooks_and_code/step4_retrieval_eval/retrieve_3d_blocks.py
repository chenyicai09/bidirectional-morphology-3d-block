"""
Step 4: Bi-Directional 3D City Block Retrieval & Comparative Evaluation of Metric Sets.

Reproduces the 9 NYC Benchmark Case Retrievals across all 4 morphology metric sets
(`AllBlockMetric`, `OneBMC`, `Spacemate`, `BlockShape`) presented in Section 4 (Figs. 10-13)
of Cai et al. (2025), and supports querying similar 3D city blocks by custom target metrics.

Usage examples:
  python3 retrieve_3d_blocks.py                     # Reproduce Paper Cases 1-9 across all 4 metric sets
  python3 retrieve_3d_blocks.py --case 1 --topk 5   # Detailed comparison for Case 1 (Fig. 10)
  python3 retrieve_3d_blocks.py --aoi 702 --topk 5  # Query by NYC block AOI ID
"""

from __future__ import annotations
import argparse
import json
import os
import sys
import numpy as np

STEP3_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "../step3_som_and_encoding"))
sys.path.insert(0, STEP3_DIR)
from som_encoding import compute_som_encoding, load_published_som, normalize_features  # noqa: E402

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))


def load_dataset():
    with open(os.path.join(REPO_ROOT, "data/metrics/block_metrics_15d.json"), "r", encoding="utf-8") as f:
        records = json.load(f)
    with open(os.path.join(REPO_ROOT, "data/metrics/metric_sets_config.json"), "r", encoding="utf-8") as f:
        config = json.load(f)
    X15 = np.array([r["metrics"] for r in records], dtype=np.float64)
    aoi_ids = [r["aoiId"] for r in records]
    return X15, aoi_ids, config


def retrieve_for_sample(
    X15: np.ndarray,
    aoi_ids: list[int],
    sample_index: int,
    metric_set: str = "AllBlockMetric",
    top_k: int = 5,
) -> list[dict]:
    som = load_published_som(metric_set)
    cols = som["featureIndices"]
    W = np.array(som["weights"], dtype=np.float64)
    means = np.array(som["means"], dtype=np.float64)
    stds = np.array(som["stds"], dtype=np.float64)

    X_norm, _, _ = normalize_features(X15[:, cols], means=means, stds=stds)
    S = compute_som_encoding(X_norm, W)

    target_vec = S[sample_index]
    dists = np.linalg.norm(S - target_vec[None, :], axis=1)
    ranked = np.argsort(dists)

    results = []
    for idx in ranked:
        if int(idx) == sample_index:
            continue
        results.append({
            "rank": len(results) + 1,
            "sampleIndex": int(idx),
            "aoiId": aoi_ids[int(idx)],
            "objFile": f"{aoi_ids[int(idx)]}.obj",
            "somEncodingDistance": float(dists[idx]),
            "bmu": int(np.argmin(S[idx])),
        })
        if len(results) >= top_k:
            break
    return results


def main():
    parser = argparse.ArgumentParser(description="SOMEncoding 3D City Block Retrieval")
    parser.add_argument("--case", type=int, choices=range(1, 10), help="Benchmark Case number (1-9) from paper")
    parser.add_argument("--aoi", type=int, help="Target block AOI ID (e.g. 12265 for Case 1)")
    parser.add_argument("--topk", type=int, default=5, help="Number of similar 3D blocks to retrieve")
    args = parser.parse_args()

    X15, aoi_ids, config = load_dataset()
    cases = config["benchmarkCases"]
    metric_sets = ["AllBlockMetric", "OneBMC", "Spacemate", "BlockShape"]

    if args.aoi is not None:
        if args.aoi not in aoi_ids:
            raise SystemExit(f"AOI ID {args.aoi} not found in the 14,248 valid NYC blocks.")
        s_idx = aoi_ids.index(args.aoi)
        targets = [{"title": f"AOI #{args.aoi}", "sampleIndex": s_idx, "aoiId": args.aoi}]
    elif args.case is not None:
        targets = [c for c in cases if c["caseNum"] == args.case]
    else:
        targets = cases

    for t in targets:
        print("=" * 88)
        print(f"{t['title']}  (Sample Index: {t['sampleIndex']}, OBJ Model: {t['aoiId']}.obj)")
        print("-" * 88)
        for mset in metric_sets:
            res = retrieve_for_sample(X15, aoi_ids, t["sampleIndex"], metric_set=mset, top_k=args.topk)
            items_str = ", ".join(
                f"#{r['rank']} {r['objFile']} (d={r['somEncodingDistance']:.3f})"
                for r in res
            )
            print(f"  {mset:<15s} -> {items_str}")


if __name__ == "__main__":
    main()
