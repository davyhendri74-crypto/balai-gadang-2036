# Spatial Data Engine — Contract & Integration Blueprint

## Purpose
This contract standardizes metadata exchanged by the Spatial Intelligence catalogue and future GIS ingestion services. It is a metadata contract, not a substitute for inspecting source files.

## Data flow
1. Register a source layer and capture its provenance.
2. Export the catalogue as JSON.
3. Validate the export with `node scripts/validate-spatial-catalogue.mjs <file.json>`.
4. Independently inspect the underlying data in QGIS/GDAL/PostGIS.
5. Approve a versioned layer only after CRS, geometry, extent, topology, NoData, resolution and lineage checks.
6. Ingest through a controlled server-side process; never expose database credentials in browser code.

## Minimum spatial QA
- Confirm declared CRS against the file's actual CRS; do not trust metadata alone.
- Confirm coordinate axis order and transformation operation.
- Compare declared extent with computed extent and approved study-area boundaries.
- For vectors, test invalid geometries, duplicate IDs, empty geometries and topology where relevant.
- For rasters, test band count, pixel size, NoData, data type, class dictionary and alignment.
- Record positional accuracy, source scale/resolution and temporal reference.
- Compute SHA-256 from the actual source artifact and preserve the original file.
- Store validation evidence, reviewer decision, processing version and parent dataset.

## PostGIS implementation principles
- Use a staging schema for untrusted imports; promote only approved versions.
- Keep immutable source metadata and versioned spatial assets.
- Use geometry/geography types with explicit SRID constraints; use raster storage only after deciding the raster tiling and storage strategy.
- Add GiST indexes to spatial columns and B-tree indexes to business keys/time fields.
- Enforce least-privilege roles and Row Level Security for exposed application tables.
- Keep ingestion credentials in server-side secrets or Edge Function environment; never ship service-role keys to the browser.
- Audit who imported, validated, approved, published or superseded each version.
- Separate public-safe layers from internal/restricted layers.

## Suggested lifecycle
`draft → submitted → technical_review → approved → published → superseded/withdrawn`

A catalogue entry marked Validated is not automatically published. Publication requires an authorized reviewer and a successful independent file QA report.

## Explicit exclusions
This branch does not connect to a Supabase project, upload spatial files, execute SQL migrations, or assert that any GIS layer is authoritative. Those actions require project identity, approved credentials and source data to be verified first.
