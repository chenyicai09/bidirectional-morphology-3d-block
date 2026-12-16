"""
Helper script to package the raw 3D block OBJ files (14,248 models), 2D footprint JPG previews,
and raw NYC OpenStreetMap PBF extract into clean ZIP archives for uploading to GitHub Releases or Zenodo.
"""

import os
import zipfile

WORKSPACE = "/Users/ccy/FCL/SUE/Bi-directional mapping of Morpholgy metric and 3D block"
NY_DIR = os.path.join(WORKSPACE, "5_MorphologicalIndicators/NewYork")
OUT_DIR = os.path.join(WORKSPACE, "release_archives")


def build_archives():
    os.makedirs(OUT_DIR, exist_ok=True)

    # 1. Package 3D OBJ models
    obj_zip_path = os.path.join(OUT_DIR, "nyc_14248_3d_blocks_obj.zip")
    models_dir = os.path.join(NY_DIR, "plot_models")
    print(f"Creating {obj_zip_path} ...")
    count = 0
    with zipfile.ZipFile(obj_zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for fname in sorted(os.listdir(models_dir)):
            if fname.endswith(".obj"):
                zf.write(os.path.join(models_dir, fname), arcname=f"plot_models/{fname}")
                count += 1
    print(f"  Packed {count} OBJ files ({os.path.getsize(obj_zip_path)/(1024*1024):.1f} MB)")

    # 2. Package 2D JPG thumbnails
    jpg_zip_path = os.path.join(OUT_DIR, "nyc_14248_2d_previews_jpg.zip")
    imgs_dir = os.path.join(NY_DIR, "plot_imgs")
    print(f"Creating {jpg_zip_path} ...")
    img_count = 0
    with zipfile.ZipFile(jpg_zip_path, "w", compression=zipfile.ZIP_STORED) as zf:
        for fname in sorted(os.listdir(imgs_dir)):
            if fname.endswith(".jpg"):
                zf.write(os.path.join(imgs_dir, fname), arcname=f"plot_imgs/{fname}")
                img_count += 1
    print(f"  Packed {img_count} JPG files ({os.path.getsize(jpg_zip_path)/(1024*1024):.1f} MB)")


if __name__ == "__main__":
    build_archives()
