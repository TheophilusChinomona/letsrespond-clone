import Link from "next/link";

const sectors = [
  {
    name: "Agriculture",
    href: "/sectors/agriculture",
    color: "#6eba01",
    description: "Climate impacts on crops, livestock, forestry and food security.",
  },
  {
    name: "Coastal and Marine",
    href: "/sectors/coastal-and-marine",
    color: "#2ea3f2",
    description: "Sea level rise, coastal erosion, estuaries and marine ecosystems.",
  },
  {
    name: "Disaster, Infrastructure and Human Settlements",
    href: "/sectors/human-settlements",
    color: "#ffa034",
    description: "Floods, droughts, infrastructure resilience and settlement planning.",
  },
  {
    name: "Biodiversity and Ecosystems",
    href: "/sectors/biodiversity-and-environment",
    color: "#66655c",
    description: "Biomes, ecoregions, threatened ecosystems and conservation.",
  },
  {
    name: "Water",
    href: "/sectors/water",
    color: "#2ea3f2",
    description: "Water resources, catchments, hydrology and water security.",
  },
  {
    name: "Human Health",
    href: "/sectors/human-health",
    color: "#e74c3c",
    description: "Heat stress, malaria, air quality and health system impacts.",
  },
];

export default function Sectors() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            Sectors
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Climate change impacts on different sectors in different ways. Click on a sector below to learn more.
          </p>
        </div>
      </section>

      {/* Sectors Grid */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((sector) => (
              <Link
                key={sector.href}
                href={sector.href}
                className="sector-card group"
              >
                <div
                  className="h-48 flex items-center justify-center"
                  style={{ backgroundColor: sector.color }}
                >
                  <svg className="w-20 h-20 text-white opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-xl text-dark-gray mb-2 group-hover:text-accent-orange transition-colors">
                    {sector.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {sector.description}
                  </p>
                  <span className="inline-block mt-4 text-orange font-semibold text-sm group-hover:underline">
                    Learn More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Vulnerability Assessment Framework
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-8 text-center">
              Each sector follows a structured 4-step vulnerability assessment process to identify climate risks and develop appropriate responses.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-green text-white rounded-full flex items-center justify-center font-heading font-bold text-xl mx-auto mb-3">1</div>
                <h4 className="font-heading font-bold text-dark-gray mb-2">Indicators</h4>
                <p className="text-gray-600 text-sm">Development of sector-specific climate change indicators</p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-blue text-white rounded-full flex items-center justify-center font-heading font-bold text-xl mx-auto mb-3">2</div>
                <h4 className="font-heading font-bold text-dark-gray mb-2">Exposure</h4>
                <p className="text-gray-600 text-sm">Determine if specific climate impacts are relevant to your area</p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-accent-orange text-white rounded-full flex items-center justify-center font-heading font-bold text-xl mx-auto mb-3">3</div>
                <h4 className="font-heading font-bold text-dark-gray mb-2">Sensitivity</h4>
                <p className="text-gray-600 text-sm">Rate the significance of the impact on local economy and livelihoods</p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-dark-gray text-white rounded-full flex items-center justify-center font-heading font-bold text-xl mx-auto mb-3">4</div>
                <h4 className="font-heading font-bold text-dark-gray mb-2">Adaptive Capacity</h4>
                <p className="text-gray-600 text-sm">Evaluate ability to adjust based on existing policies and resources</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
