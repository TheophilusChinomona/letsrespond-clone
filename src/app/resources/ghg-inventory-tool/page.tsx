import Link from "next/link";

export const metadata = {
  title: "Greenhouse Gas Inventory Tool — Lets Respond Toolkit",
  description: "Tools for calculating municipal greenhouse gas emissions inventories for South African municipalities.",
};

export default function GHGInventory() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section hero-section--home">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label mb-4" style={{ color: "var(--clr-olive-light)" }}>
              Tool
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ color: "var(--clr-forest)" }}>
              Greenhouse Gas Inventory Tool
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--clr-neutral-700)" }}>
              Tools for calculating municipal greenhouse gas emissions
              inventories.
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

      {/* Content */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">About</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              About the GHG Inventory Tool
            </h2>
            <div className="section-accent mb-6" />
            <p className="leading-relaxed mb-8" style={{ color: "var(--clr-neutral-600)" }}>
              The Greenhouse Gas Inventory Tool helps municipalities calculate
              their greenhouse gas emissions across different sectors. This is
              an important first step in understanding a municipality&apos;s
              contribution to climate change and identifying opportunities for
              emissions reduction.
            </p>

            {/* Tool placeholder */}
            <div
              className="map-placeholder rounded mb-8"
              style={{ minHeight: "400px" }}
            >
              <div className="text-center">
                 <svg
                   className="w-12 h-12 mx-auto mb-3"
                   style={{ color: "var(--clr-neutral-300)" }}
                   fill="none"
                   stroke="currentColor"
                   viewBox="0 0 24 24"
                   aria-hidden="true"
                 >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                  />
                </svg>
                <p
                  className="font-semibold text-sm"
                  style={{ color: "var(--clr-neutral-500)" }}
                >
                  GHG Inventory Tool
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--clr-neutral-400)" }}
                >
                  Embedded tool placeholder
                </p>
              </div>
            </div>

            {/* Sectors covered */}
            <h3
              className="font-serif font-semibold text-lg mb-4"
              style={{ color: "var(--clr-neutral-800)" }}
            >
              Emission Sectors Covered
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Energy",
                "Transport",
                "Waste",
                "Industrial Processes",
                "Agriculture",
                "Land Use Change",
              ].map((sector) => (
                <div
                  key={sector}
                  className="flex items-center gap-2 py-2"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: "var(--clr-forest-light)" }}
                  />
                  <span className="text-sm" style={{ color: "var(--clr-neutral-700)" }}>
                    {sector}
                  </span>
                </div>
              ))}
            </div>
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
