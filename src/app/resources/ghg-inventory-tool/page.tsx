import Link from "next/link";

export default function GHGInventory() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            Greenhouse Gas Inventory Tool
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Tools for calculating municipal greenhouse gas emissions inventories.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
                About the GHG Inventory Tool
              </h2>
              <div className="section-title-underline mx-auto"></div>
            </div>
            <p className="text-gray-700 leading-relaxed mb-8">
              The Greenhouse Gas Inventory Tool helps municipalities calculate their greenhouse gas emissions across different sectors. This is an important first step in understanding a municipality&apos;s contribution to climate change and identifying opportunities for emissions reduction.
            </p>

            {/* Tool placeholder */}
            <div className="map-placeholder rounded mb-8" style={{ minHeight: '400px' }}>
              <div className="text-center">
                <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <p className="text-gray-500 font-semibold">GHG Inventory Tool</p>
                <p className="text-gray-400 text-sm">Embedded tool placeholder</p>
              </div>
            </div>

            {/* Sectors covered */}
            <div className="feature-card p-6">
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-4">
                Emission Sectors Covered
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {["Energy", "Transport", "Waste", "Industrial Processes", "Agriculture", "Land Use Change"].map((sector) => (
                  <div key={sector} className="flex items-center gap-2">
                    <span className="text-green">•</span>
                    <span className="text-gray-700">{sector}</span>
                  </div>
                ))}
              </div>
            </div>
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
