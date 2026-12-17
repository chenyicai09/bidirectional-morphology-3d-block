"""
Helper script to package the raw dataset archives for uploading to GitHub Releases:
  1. nyc_14248_3d_blocks_obj.zip      (All 14,248 Wavefront .obj 3D block models)
  2. nyc_raw_osm_and_shapefiles.zip   (newyorkcity.osm.pbf + newyorkaoi.* + buildings_plotindex.* + aoiindexes.json)
"""

import json
import os
import zipfile

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
WORKSPACE = os.path.abspath(os.path.join(REPO_ROOT, ".."))
NY_DIR = os.path.join(WORKSPACE, "5_MorphologicalIndicators/NewYork")
SHP_DIR = os.path.join(NY_DIR, "shapefiles/nyc")
OUT_DIR = os.path.join(REPO_ROOT, "release_archives")


def build_archives():
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(os.path.join(NY_DIR, "aoiindexes.json"), "r", encoding="utf-8") as f:
        aoi_ids = [int(x) for x in json.load(f)]

    # 1. Package 14,248 3D OBJ models
    obj_zip_path = os.path.join(OUT_DIR, "nyc_14248_3d_blocks_obj.zip")
    models_dir = os.path.join(NY_DIR, "plot_models")
    print(f"Creating {obj_zip_path} ...")
    count = 0
    with zipfile.ZipFile(obj_zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for aid in aoi_ids:
            p = os.path.join(models_dir, f"{aid}.obj")
            if os.path.exists(p) and os.path.getsize(p) > 0:
                zf.write(p, arcname=f"plot_models/{aid}.obj")
                count += 1
    print(f"  Packed {count} OBJ files ({os.path.getsize(obj_zip_path)/(1024*1024):.1f} MB)")

    # 2. Package raw OSM & Shapefiles for Step 1
    gis_zip_path = os.path.join(OUT_DIR, "nyc_raw_osm_and_shapefiles.zip")
    print(f"Creating {gis_zip_path} ...")
    gis_files = [
        (os.path.join(NY_DIR, "shapefiles/newyorkcity.osm.pbf"), "raw_gis/newyorkcity.osm.pbf"),
        (os.path.join(NY_DIR, "aoiindexes.json"), "raw_gis/aoiindexes.json"),
    ]
    for prefix in ("newyorkaoi", "buildings_plotindex"):
        for ext in (".shp", ".shx", ".dbf", ".prj", ".cpg"):
            p = os.path.join(SHP_DIR, prefix + ext)
            if os.path.exists(p):
                gis_files.append((p, f"raw_gis/{prefix}{ext}"))

    with zipfile.ZipFile(gis_zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for src, arc in gis_files:
            zf.write(src, arcname=arc)
    print(f"  Packed GIS archive ({os.path.getsize(gis_zip_path)/(1024*1024):.1f} MB)")


if __name__ == "__main__":
    build_archives()
