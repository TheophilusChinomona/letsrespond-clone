# GIS Data Directory

This directory contains all geospatial data used by the Lets Respond Toolkit map components.

## Directory Structure

```
/data/
├── geo/               # GeoJSON files for web maps
│   ├── districts.geojson      # District municipality boundaries (simplified)
│   ├── provinces.geojson      # Provincial boundaries (simplified)
│   ├── <map-slug>.geojson     # Individual thematic map layers (per mapCatalog)
├── documents/         # PDF documents (toolkits, reports, posters)
└── maps/             # Static map images (future)
```

## Data Sources

### Administrative Boundaries
- **Districts & Provinces**: South Africa Subnational Administrative Boundaries (COD-AB) dataset
- Source: Humanitarian Data Exchange (HDX) — OCHA ROSEAS
- Based on: Municipal Demarcation Board (2016) boundaries
- License: Creative Commons Attribution for Intergovernmental Organisations (CC BY-IGO)
- Downloaded: 2026-04-27
- Processing: Simplified with mapshaper (5% point retention) to reduce file size for web delivery.

### Thematic Layers (Pending Acquisition)

The following datasets are planned but not yet acquired. Manual download from listed sources is required.

| Map Category | Map Name | Intended Source | Notes |
|--------------|----------|-----------------|-------|
| Agriculture | Agricultural Crops | DAFF / Agro-MAPS | Crop yield & suitability zones |
| Agriculture | Agricultural Pests | DAFF / ARC | Pest distribution |
| Agriculture | Veldfire Risk | Working on Fire | Fire risk zones |
| Coastal & Marine | National Estuaries | DEFF / BGIS | Estuary boundaries |
| Coastal & Marine | Coastal Areas Below 5m | CSIR / DEFF | Low-lying coastal zones |
| Coastal & Marine | Marine Benthic & Coastal Threat Status | SANBI BGIS | Ecosystem threat status |
| Disaster/Infrastructure | Census | Stats SA | Municipal census data |
| Biodiversity | Biomes | SANBI BGIS | Biome boundaries (2006/2024) |
| Biodiversity | Ecoregions | WWF / SANBI | Terrestrial ecoregions |
| Biodiversity | Threatened Ecosystems | DEFF / SANBI | Threatened ecosystem types |
| Water | Rivers, Catchments & Water Usage | DWS | Water management areas, catchments |
| Water | LTAS Hydrological Zones | DEFF / DWS | LTAS hydrological zones |
| Water | Water Census Maps | DWS | Water use census |
| Water | Hydro-ecology | DWS / SANBI | Hydro-ecological regions |
| Human Health | Malaria Risk | NICD / Health GIS | Malaria risk areas |
| Human Health | Air Quality Priority Areas | DEFF SAAQIS | Air quality priority areas |
| Human Health | Lightning Storms | SA Weather Service | Lightning frequency |

## Updating Data

To update or add new map layers:

1. Download the source data (shapefile, GeoJSON, etc.) from the official data provider.
2. Convert to GeoJSON (if needed) using tools like:
   - `ogr2ogr`: `ogr2ogr -f GeoJSON output.geojson input.shp`
   - Mapshaper (online or CLI): `mapshaper input.shp -simplify 5% -o output.geojson`
3. Optimize the GeoJSON:
   - Reduce coordinate precision (4–6 decimal places)
   - Simplify geometries with appropriate tolerance for web zoom levels.
   - Remove unnecessary properties; keep only display attributes.
4. Place the file in `public/data/geo/` with a descriptive filename (slug format).
5. Add an entry to `src/data/mapCatalog.ts` with metadata (title, description, source, attribution, license, dataFile path).
6. Restart the dev server if running.

## License Compliance

When adding data, ensure the license permits redistribution in this project. Most South African government data is open (CC-BY or similar). Always include proper attribution in the map's metadata and on the page footer where displayed.

## Tools

- **Mapshaper**: `npm install -g mapshaper` or use `npx mapshaper`
- **GDAL/OGR**: `sudo apt-get install gdal-bin` (Ubuntu) or via OSGeo4W
- **TopoJSON**: `npm install -g topojson` for topology-preserving simplification

## Notes

- For static export (`next export`), all maps are client-side only. The `MapViewer` component uses dynamic import with `ssr: false` to avoid window errors.
- Tile layer uses OpenStreetMap free tiles. For production with high traffic, consider self-hosted tiles or a commercial provider.