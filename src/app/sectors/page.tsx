import Link from "next/link";

const sectors = [
  {
    name: "Agriculture",
    href: "/sectors/agriculture",
    color: "var(--clr-forest-light)",
    description:
      "Climate impacts on crops, livestock, forestry and food security.",
  },
  {
    name: "Coastal and Marine",
    href: "/sectors/coastal-and-marine",
    color: "var(--clr-teal)",
    description:
      "Sea level rise, coastal erosion, estuaries and marine ecosystems.",
  },
  {
    name: "Disaster, Infrastructure and Human Settlements",
    href: "/sectors/human-settlements",
    color: "var(--clr-amber-deep)",
    description:
      "Floods, droughts, infrastructure resilience and settlement planning.",
  },
  {
    name: "Biodiversity and Ecosystems",
    href: "/sectors/biodiversity-and-environment",
    color: "var(--clr-olive)",
    description:
      "Biomes, ecoregions, threatened ecosystems and conservation.",
  },
  {
    name: "Water",
    href: "/sectors/water",
    color: "var(--clr-teal-muted)",
    description: "Water resources, catchments, hydrology and water security.",
  },
  {
    name: "Human Health",
    href: "/sectors/human-health",
    color: "var(--clr-earth-warm)",
    description: "Heat stress, malaria, air quality and health system impacts.",
  },
];

export const metadata = {
  title: "Climate Change Sectors — Lets Respond Toolkit",
  description: "Explore sector-specific climate change impacts and adaptation strategies for South African municipalities.",
};

export default function Sectors() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section hero-section--home">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label mb-4" style={{ color: "var(--clr-olive-light)" }}>
              Vulnerability assessment
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ color: "var(--clr-forest)" }}>
              Sectors
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--clr-neutral-700)" }}>
              Climate change impacts different sectors in different ways. Click
              on a sector below to learn more.
            </p>
          </div>
        </div>
      </section>

      {/* Sectors — list layout, not grid */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="section-label mb-3">Assessment sectors</p>
          <h2 className="font-serif font-bold text-3xl mb-2">
            Select a sector
          </h2>
          <div className="section-accent mb-8" />

          <div className="space-y-0">
            {sectors.map((sector) => (
              <Link
                key={sector.href}
                href={sector.href}
                className="flex items-start gap-4 md:gap-6 py-5 border-b group transition-colors hover:bg-neutral-50 -mx-4 px-4"
                style={{ borderColor: "var(--clr-neutral-200)" }}
              >
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0 mt-1.5"
                  style={{ backgroundColor: sector.color }}
                />
                <div className="flex-1">
                  <h3
                    className="font-serif font-semibold text-lg mb-1 group-hover:underline"
                    style={{ color: "var(--clr-neutral-800)" }}
                  >
                    {sector.name}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--clr-neutral-500)" }}>
                    {sector.description}
                  </p>
                </div>
                <svg
                  className="w-4 h-4 flex-shrink-0 mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--clr-neutral-400)" }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Framework overview */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-neutral-50)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">Process</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              Vulnerability Assessment Framework
            </h2>
            <div className="section-accent mb-6" />
            <p className="leading-relaxed mb-8" style={{ color: "var(--clr-neutral-600)" }}>
              Each sector follows a structured 4-step vulnerability assessment
              process to identify climate risks and develop appropriate
              responses.
            </p>
          </div>

          {/* Horizontal steps instead of centered card grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                title: "Indicators",
                desc: "Development of sector-specific climate change indicators",
                color: "var(--clr-forest-light)",
              },
              {
                num: "02",
                title: "Exposure",
                desc: "Determine if specific climate impacts are relevant to your area",
                color: "var(--clr-teal)",
              },
              {
                num: "03",
                title: "Sensitivity",
                desc: "Rate the significance of the impact on local economy and livelihoods",
                color: "var(--clr-amber-deep)",
              },
              {
                num: "04",
                title: "Adaptive Capacity",
                desc: "Evaluate ability to adjust based on existing policies and resources",
                color: "var(--clr-olive)",
              },
            ].map((step) => (
              <div key={step.num} className="flex gap-3 items-start">
                <span
                  className="font-serif font-bold text-xl flex-shrink-0"
                  style={{ color: step.color }}
                >
                  {step.num}
                </span>
                <div>
                  <h4
                    className="font-serif font-semibold text-sm mb-1"
                    style={{ color: "var(--clr-neutral-800)" }}
                  >
                    {step.title}
                  </h4>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--clr-neutral-500)" }}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
