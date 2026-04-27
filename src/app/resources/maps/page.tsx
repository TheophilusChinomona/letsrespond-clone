import Link from "next/link";

export const metadata = {
  title: "Climate Change Maps — Lets Respond Toolkit",
  description: "Explore sector-specific climate change maps for agriculture, coastal, biodiversity, water, and health sectors in South Africa.",
};

const mapCategories = [
  {
    name: "Agriculture",
    color: "var(--clr-forest-light)",
    maps: [
      { name: "Agricultural Crops", href: "/resources/maps/agriculture-crops" },
      { name: "Agricultural Pests", href: "/resources/maps/agriculture-pests" },
      { name: "Veldfire Risk", href: "/resources/maps/veldfire-risk" },
    ],
  },
  {
    name: "Coastal and Marine",
    color: "var(--clr-teal)",
    maps: [
      { name: "National Estuaries", href: "/resources/maps/national-estuaries" },
      { name: "Coastal Areas Below 5m", href: "/resources/maps/coastal-areas-below-5m" },
      { name: "Marine Benthic and Coastal Threat Status", href: "/resources/maps/coastal-threat-status" },
    ],
  },
  {
    name: "Disaster, Infrastructure and Human Settlements",
    color: "var(--clr-amber-deep)",
    maps: [
      { name: "Census", href: "/resources/maps/census" },
    ],
  },
  {
    name: "Biodiversity and Ecosystems",
    color: "var(--clr-olive)",
    maps: [
      { name: "Biomes", href: "/resources/maps/biomes" },
      { name: "Ecoregions", href: "/resources/maps/ecoregions" },
      { name: "Threatened Ecosystems", href: "/resources/maps/threatened-ecosystems" },
    ],
  },
  {
    name: "Water",
    color: "var(--clr-teal-muted)",
    maps: [
      { name: "Rivers, Catchments and Water Usage", href: "/resources/maps/water" },
      { name: "LTAS Hydrological Zones", href: "/resources/maps/LTAS" },
      { name: "Water Census Maps", href: "/resources/maps/water-census" },
      { name: "Hydro-ecology", href: "/resources/maps/hydro-ecology" },
    ],
  },
  {
    name: "Human Health",
    color: "var(--clr-earth-warm)",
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
      <section className="hero-section hero-section--home">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label mb-4" style={{ color: "var(--clr-olive-light)" }}>
              Cartography
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ color: "var(--clr-forest)" }}>
              Maps
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--clr-neutral-700)" }}>
              The following maps are available for climate change planning.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/resources" className="btn-primary">
                View Resources
              </Link>
              <Link href="/climate-change" className="btn-secondary">
                Climate Change Overview
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Maps by Category */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="space-y-0">
            {mapCategories.map((category) => (
              <div
                key={category.name}
                className="py-6 border-t"
                style={{ borderColor: "var(--clr-neutral-200)" }}
              >
                <p className="section-label mb-3">MAPS</p>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-8 h-8 rounded flex items-center justify-center"
                    style={{ backgroundColor: category.color }}
                  >
                     <svg
                       className="w-4 h-4 text-white"
                       fill="none"
                       stroke="currentColor"
                       viewBox="0 0 24 24"
                       aria-hidden="true"
                     >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                      />
                    </svg>
                  </div>
                  <h2
                    className="font-serif font-bold text-xl"
                    style={{ color: "var(--clr-neutral-800)" }}
                  >
                    {category.name}
                  </h2>
                </div>
                <div className="section-accent mb-6" />
                <ul className="ml-11 space-y-2">
                  {category.maps.map((map) => (
                    <li key={map.href}>
                      <Link
                        href={map.href}
                        className="text-sm font-semibold"
                        style={{ color: "var(--clr-forest-light)" }}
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
      <section className="py-8" style={{ backgroundColor: "var(--clr-neutral-50)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <Link
            href="/resources"
            className="text-sm font-semibold"
            style={{ color: "var(--clr-forest-light)" }}
          >
            ← Back to Resources
          </Link>
        </div>
      </section>
    </div>
  );
}
