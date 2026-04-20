export default function Municipalities() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            Participating Municipalities
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Use the interactive map below to learn more about a particular district.
          </p>
        </div>
      </section>

      {/* Rotate message */}
      <div className="rotate-message">
        Please rotate your device to landscape mode when interacting with the map below.
      </div>

      {/* Map Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Interactive Map
            </h2>
            <div className="section-title-underline mx-auto"></div>
            <p className="text-gray-700 mt-4 max-w-3xl mx-auto">
              Click on a district municipality on the map below to learn more about climate change initiatives and resources in that area.
            </p>
          </div>

          {/* Map placeholder */}
          <div className="bg-white rounded-lg shadow-lg p-4">
            <div className="map-placeholder rounded" style={{ minHeight: '600px' }}>
              <div className="text-center">
                <svg className="w-32 h-32 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="text-gray-500 font-semibold text-xl">Interactive Municipal Map</p>
                <p className="text-gray-400 mt-2">South Africa District Municipalities</p>
                <p className="text-gray-400 text-sm mt-4">Click on a district to view details</p>
              </div>
            </div>
          </div>

          {/* Municipality info */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="feature-card p-6">
              <h3 className="font-heading font-bold text-lg text-dark-gray mb-2">
                District Municipalities
              </h3>
              <p className="text-gray-600 text-sm">
                The program covers multiple district municipalities across South Africa, each with tailored climate change response plans.
              </p>
            </div>
            <div className="feature-card p-6">
              <h3 className="font-heading font-bold text-lg text-dark-gray mb-2">
                Climate Resources
              </h3>
              <p className="text-gray-600 text-sm">
                Each municipality has access to specific climate change data, vulnerability assessments, and adaptation strategies.
              </p>
            </div>
            <div className="feature-card p-6">
              <h3 className="font-heading font-bold text-lg text-dark-gray mb-2">
                Response Plans
              </h3>
              <p className="text-gray-600 text-sm">
                Download climate change response plans developed specifically for participating municipalities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
