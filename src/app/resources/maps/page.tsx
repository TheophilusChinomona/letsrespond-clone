import Link from "next/link";

const mapCategories = [
  {
    name: "Agriculture",
    color: "#6eba01",
    maps: [
      { name: "Agricultural Crops", href: "/resources/maps/agriculture-crops" },
      { name: "Agricultural Pests", href: "/resources/maps/agriculture-pests" },
      { name: "Veldfire Risk", href: "/resources/maps/veldfire-risk" },
    ],
  },
  {
    name: "Coastal and Marine",
    color: "#2ea3f2",
    maps: [
      { name: "National Estuaries", href: "/resources/maps/national-estuaries" },
      { name: "Coastal Areas Below 5m", href: "/resources/maps/coastal-areas-below-5m" },
      { name: "Marine Benthic and Coastal Threat Status", href: "/resources/maps/coastal-threat-status" },
    ],
  },
  {
    name: "Disaster, Infrastructure and Human Settlements",
    color: "#ffa034",
    maps: [
      { name: "Census", href: "/resources/maps/census" },
    ],
  },
  {
    name: "Biodiversity and Ecosystems",
    color: "#66655c",
    maps: [
      { name: "Biomes", href: "/resources/maps/biomes" },
      { name: "Ecoregions", href: "/resources/maps/ecoregions" },
      { name: "Threatened Ecosystems", href: "/resources/maps/threatened-ecosystems" },
    ],
  },
  {
    name: "Water",
    color: "#2ea3f2",
    maps: [
      { name: "Rivers, Catchments and Water Usage", href: "/resources/maps/water" },
      { name: "LTAS Hydrological Zones", href: "/resources/maps/LTAS" },
      { name: "Water Census Maps", href: "/resources/maps/water-census" },
      { name: "Hydro-ecology", href: "/resources/maps/hydro-ecology" },
    ],
  },
  {
    name: "Human Health",
    color: "#e74c3c",
    maps: [
      { name: "Malaria Risk", href: "/resources/maps/malaria-risk" },
      { name: "SAAQIS Priority Areas", href: "/resources/maps/air-quality-priority-areas" },
      { name: "Lightning Storms", href: "/resources/maps/lightning-storms" },
    ],
  },
];

export default function Maps() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            Maps
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            The following maps are available for climate change planning.
          </p>
        </div>
      </section>

      {/* Maps by Category */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-12">
            {mapCategories.map((category) => (
              <div key={category.name} className="feature-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded flex items-center justify-center"
                    style={{ backgroundColor: category.color }}
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                  <h2 className="font-heading font-bold text-2xl text-dark-gray">
                    {category.name}
                  </h2>
                </div>
                <ul className="space-y-2 ml-15">
                  {category.maps.map((map) => (
                    <li key={map.href}>
                      <Link
                        href={map.href}
                        className="text-orange hover:underline font-semibold"
                      >
                        {map.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Link href="/resources" className="btn-orange">
            ← Back to Resources
          </Link>
        </div>
      </section>
    </div>
  );
}
