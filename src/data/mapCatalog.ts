export interface MapMetadata {
  id: string;
  title: string;
  description: string;
  category: string;
  subcategory: string;
  dataSource: string;
  dataUrl: string;
  attribution: string;
  lastUpdated: string;
  license: string;
}

export interface MapCategory {
  name: string;
  color: string;
  maps: MapItem[];
}

export interface MapItem {
  name: string;
  slug: string;
  description?: string;
  dataFile: string;
  metadata: MapMetadata;
}

export const mapCatalog: MapCategory[] = [
  {
    name: "Agriculture",
    color: "var(--clr-forest-light)",
    maps: [
      {
        name: "Agricultural Crops",
        slug: "agriculture-crops",
        description: "Crop yield and suitability maps for major agricultural products",
        dataFile: "/data/geo/agriculture-crops.geojson",
        metadata: {
          id: "agriculture-crops",
          title: "Agricultural Crops",
          description: "Crop yield and suitability maps for major agricultural products including groundnut, wheat, maize, sorghum, soybean, sugarcane, banana, papaya, and commercial forests",
          category: "Agriculture",
          subcategory: "Crops",
          dataSource: "Department of Agriculture, Forestry and Fisheries (DAFF)",
          dataUrl: "https://www.daff.gov.za/",
          attribution: "DAFF, 2021",
          lastUpdated: "2021",
          license: "Open Data (CC-BY 4.0)",
        },
      },
      {
        name: "Agricultural Pests",
        slug: "agriculture-pests",
        description: "Agricultural pest distribution and risk zones",
        dataFile: "/data/geo/agriculture-pests.geojson",
        metadata: {
          id: "agriculture-pests",
          title: "Agricultural Pests",
          description: "Distribution of major agricultural pests and infestation risk areas",
          category: "Agriculture",
          subcategory: "Pests",
          dataSource: "DAFF / ARC",
          dataUrl: "https://www.arc.agric.za/",
          attribution: "ARC, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
      {
        name: "Veldfire Risk",
        slug: "veldfire-risk",
        description: "Veldfire risk zones and fire danger areas",
        dataFile: "/data/geo/veldfire-risk.geojson",
        metadata: {
          id: "veldfire-risk",
          title: "Veldfire Risk",
          description: "Fire risk assessment and veldfire danger zones across South Africa",
          category: "Agriculture",
          subcategory: "Fire Risk",
          dataSource: "Working on Fire / DAFF",
          dataUrl: "https://workingonfire.org/",
          attribution: "Working on Fire, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
    ],
  },
  {
    name: "Coastal and Marine",
    color: "var(--clr-teal)",
    maps: [
      {
        name: "National Estuaries",
        slug: "national-estuaries",
        description: "South Africa's national estuary ecosystems",
        dataFile: "/data/geo/national-estuaries.geojson",
        metadata: {
          id: "national-estuaries",
          title: "National Estuaries",
          description: "All major estuary systems along the South African coastline",
          category: "Coastal and Marine",
          subcategory: "Estuaries",
          dataSource: "Department of Environment, Forestry and Fisheries (DEFF)",
          dataUrl: "https://www.dffe.gov.za/",
          attribution: "DEFF, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
      {
        name: "Coastal Areas Below 5m",
        slug: "coastal-areas-below-5m",
        description: "Low-lying coastal areas vulnerable to sea-level rise",
        dataFile: "/data/geo/coastal-areas-below-5m.geojson",
        metadata: {
          id: "coastal-areas-below-5m",
          title: "Coastal Areas Below 5m",
          description: "Coastal zones and low-lying areas less than 5 meters above sea level",
          category: "Coastal and Marine",
          subcategory: "Sea Level Rise",
          dataSource: "DEFF / CSIR",
          dataUrl: "https://www.csir.co.za/",
          attribution: "CSIR Green Book, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
      {
        name: "Marine Benthic and Coastal Threat Status",
        slug: "coastal-threat-status",
        description: "Threat status of marine and coastal ecosystems",
        dataFile: "/data/geo/coastal-threat-status.geojson",
        metadata: {
          id: "coastal-threat-status",
          title: "Marine Benthic and Coastal Threat Status",
          description: "Conservation status and threat assessment for marine benthic and coastal habitats",
          category: "Coastal and Marine",
          subcategory: "Threat Status",
          dataSource: "SANBI / DEFF",
          dataUrl: "http://bgis.sanbi.org/",
          attribution: "SANBI BGIS, 2021",
          lastUpdated: "2021",
          license: "Open Data (CC-BY 4.0)",
        },
      },
    ],
  },
  {
    name: "Disaster, Infrastructure and Human Settlements",
    color: "var(--clr-amber-deep)",
    maps: [
      {
        name: "Census",
        slug: "census",
        description: "Census data and demographic information",
        dataFile: "/data/geo/census.geojson",
        metadata: {
          id: "census",
          title: "Census Data",
          description: "Census data mapped by municipality including population density, demographics, and housing",
          category: "Disaster, Infrastructure and Human Settlements",
          subcategory: "Census",
          dataSource: "Statistics South Africa",
          dataUrl: "http://www.statssa.gov.za/",
          attribution: "Stats SA, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
    ],
  },
  {
    name: "Biodiversity and Ecosystems",
    color: "var(--clr-olive)",
    maps: [
      {
        name: "Biomes",
        slug: "biomes",
        description: "South African biomes and vegetation types",
        dataFile: "/data/geo/biomes.geojson",
        metadata: {
          id: "biomes",
          title: "Biomes",
          description: "Major biome boundaries across South Africa including savanna, grassland, fynbos, succulent karoo, desert, forest, and nama karoo",
          category: "Biodiversity and Ecosystems",
          subcategory: "Biomes",
          dataSource: "SANBI Biodiversity GIS (BGIS)",
          dataUrl: "http://bgis.sanbi.org/",
          attribution: "SANBI BGIS, 2021",
          lastUpdated: "2021",
          license: "Open Data (CC-BY 4.0)",
        },
      },
      {
        name: "Ecoregions",
        slug: "ecoregions",
        description: "Ecological regions and ecosystem boundaries",
        dataFile: "/data/geo/ecoregions.geojson",
        metadata: {
          id: "ecoregions",
          title: "Ecoregions",
          description: "Fine-scale ecological regions and ecosystem boundaries",
          category: "Biodiversity and Ecosystems",
          subcategory: "Ecoregions",
          dataSource: "SANBI BGIS",
          dataUrl: "http://bgis.sanbi.org/",
          attribution: "SANBI BGIS, 2021",
          lastUpdated: "2021",
          license: "Open Data (CC-BY 4.0)",
        },
      },
      {
        name: "Threatened Ecosystems",
        slug: "threatened-ecosystems",
        description: "List of threatened terrestrial and aquatic ecosystems",
        dataFile: "/data/geo/threatened-ecosystems.geojson",
        metadata: {
          id: "threatened-ecosystems",
          title: "Threatened Ecosystems",
          description: "Ecosystems declared threatened under the National Environmental Management: Biodiversity Act",
          category: "Biodiversity and Ecosystems",
          subcategory: "Threat Status",
          dataSource: "DEFF / SANBI",
          dataUrl: "https://www.dffe.gov.za/",
          attribution: "DEFF, 2021",
          lastUpdated: "2021",
          license: "Open Data (CC-BY 4.0)",
        },
      },
    ],
  },
  {
    name: "Water",
    color: "var(--clr-teal-muted)",
    maps: [
      {
        name: "Rivers, Catchments and Water Usage",
        slug: "water",
        description: "River systems, water management areas, and water usage",
        dataFile: "/data/geo/water.geojson",
        metadata: {
          id: "water",
          title: "Rivers, Catchments and Water Usage",
          description: "Major river systems, water management areas, catchments, and water use infrastructure",
          category: "Water",
          subcategory: "Hydrology",
          dataSource: "Department of Water and Sanitation (DWS)",
          dataUrl: "https://www.dws.gov.za/",
          attribution: "DWS, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
      {
        name: "LTAS Hydrological Zones",
        slug: "LTAS",
        description: "Long Term Adaptation Scenario hydrological zones",
        dataFile: "/data/geo/ltas-hydro.geojson",
        metadata: {
          id: "LTAS",
          title: "LTAS Hydrological Zones",
          description: "Hydrological zones from the Long Term Adaptation Scenarios",
          category: "Water",
          subcategory: "LTAS",
          dataSource: "DEFF / DWS",
          dataUrl: "https://www.dffe.gov.za/",
          attribution: "LTAS, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
      {
        name: "Water Census Maps",
        slug: "water-census",
        description: "Water census data and water use information",
        dataFile: "/data/geo/water-census.geojson",
        metadata: {
          id: "water-census",
          title: "Water Census Maps",
          description: "Results from the national water census including water use by sector",
          category: "Water",
          subcategory: "Census",
          dataSource: "DWS",
          dataUrl: "https://www.dws.gov.za/",
          attribution: "DWS Water Census, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
      {
        name: "Hydro-ecology",
        slug: "hydro-ecology",
        description: "Hydro-ecological regions and river health",
        dataFile: "/data/geo/hydro-ecology.geojson",
        metadata: {
          id: "hydro-ecology",
          title: "Hydro-ecology",
          description: "Hydro-ecological regions and river ecosystem health assessments",
          category: "Water",
          subcategory: "Hydro-ecology",
          dataSource: "DWS / SANBI",
          dataUrl: "https://www.dws.gov.za/",
          attribution: "DWS/SANBI, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
    ],
  },
  {
    name: "Human Health",
    color: "var(--clr-earth-warm)",
    maps: [
      {
        name: "Malaria Risk",
        slug: "malaria-risk",
        description: "Malaria risk zones and transmission areas",
        dataFile: "/data/geo/malaria-risk.geojson",
        metadata: {
          id: "malaria-risk",
          title: "Malaria Risk",
          description: "Malaria risk zones and transmission areas in South Africa",
          category: "Human Health",
          subcategory: "Malaria",
          dataSource: "National Institute for Communicable Diseases (NICD)",
          dataUrl: "https://www.nicd.ac.za/",
          attribution: "NICD, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
      {
        name: "SAAQIS Priority Areas",
        slug: "air-quality-priority-areas",
        description: "South African Air Quality Information System priority areas",
        dataFile: "/data/geo/air-quality.geojson",
        metadata: {
          id: "air-quality-priority-areas",
          title: "SAAQIS Priority Areas",
          description: "Air quality priority areas identified under the National Air Quality Management Act",
          category: "Human Health",
          subcategory: "Air Quality",
          dataSource: "Department of Environment, Forestry and Fisheries",
          dataUrl: "https://www.dffe.gov.za/",
          attribution: "DEFF SAAQIS, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
      {
        name: "Lightning Storms",
        slug: "lightning-storms",
        description: "Lightning frequency and storm risk areas",
        dataFile: "/data/geo/lightning-storms.geojson",
        metadata: {
          id: "lightning-storms",
          title: "Lightning Storms",
          description: "Lightning strike frequency and storm risk areas across South Africa",
          category: "Human Health",
          subcategory: "Lightning",
          dataSource: "South African Weather Service",
          dataUrl: "https://www.weathersa.co.za/",
          attribution: "SAWS, 2021",
          lastUpdated: "2021",
          license: "Open Data",
        },
      },
    ],
  },
];

// Helper to get map by slug
export function getMapBySlug(slug: string) {
  for (const category of mapCatalog) {
    const map = category.maps.find((m) => m.slug === slug);
    if (map) return map;
  }
  return null;
}

// Helper to get all maps
export function getAllMaps() {
  return mapCatalog.flatMap((category) => category.maps);
}
