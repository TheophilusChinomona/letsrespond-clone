import Link from "next/link";

export default function ClimateChange() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            Climate Change
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            An introduction to climate change, greenhouse gasses and the climate change policy context in South Africa.
          </p>
        </div>
      </section>

      {/* What is Climate Change */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              What is Climate Change?
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-6">
              To understand climate change, you first need to understand the <strong>Greenhouse Effect</strong> and why Greenhouse Gasses are important. The greenhouse effect is a naturally occurring phenomena in the earth&apos;s atmosphere.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              As energy from the sun enters the atmosphere, some of this energy is reflected back into outer space and some energy is trapped in the atmosphere. This flow of energy traps enough heat in the atmosphere to allow for life on earth to flourish. The energy is trapped in the atmosphere partly due to the presence of greenhouse gases. Greenhouse gases include Water Vapour, Carbon Dioxide, Methane and Others.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Human activities are increasing the amount of greenhouse gasses in the atmosphere. The burning of coal to generate electricity, burning of petrol in cars, some chemical processes in industries, and many farming activities all add to the amount of greenhouse gasses in the atmosphere.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              This increase in Greenhouse Gases is causing more energy to be trapped in the atmosphere. You can think of the atmosphere as a blanket that is getting thicker and thicker, as more greenhouse gasses are released into the atmosphere. As more energy gets trapped, the atmosphere heats up. This heating up process is referred to as <strong>Global Warming</strong>.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              As the earth&apos;s atmosphere gets hotter, there are impacts on how global weather systems work. Some areas will experience large increases in temperatures while others will have less marked increases in temperatures. Some areas will get more rain, while others will get less rain. These large scale changes in long term weather patterns is what is referred to as <strong>Climate Change</strong>.
            </p>

            {/* Video placeholder */}
            <div className="bg-white rounded-lg shadow-lg p-4 mb-8">
              <div className="map-placeholder rounded" style={{ minHeight: '300px' }}>
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-500 font-semibold">Introduction to Climate Change</p>
                  <p className="text-gray-400 text-sm">Video placeholder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Causes of Greenhouse Gasses */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Causes of Greenhouse Gasses
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-8 text-center">
              There are a wide variety of activities that cause greenhouse gasses. These activities are summarised in the diagram below.
            </p>
            {/* Placeholder for greenhouse gasses image */}
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="map-placeholder rounded" style={{ minHeight: '400px' }}>
                <div className="text-center">
                  <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-500 font-semibold">Causes of Greenhouse Gasses</p>
                  <p className="text-gray-400 text-sm">Diagram showing sources of greenhouse gas emissions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Climate Change Policy Context */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Climate Change Policy Context In South Africa
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-8">
              There are many different international and national climate change policies and structures. The video presentation below provides a summary introduction to this system.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Policy list */}
              <div>
                <h3 className="font-heading font-bold text-xl text-dark-gray mb-4">
                  Key Policies and Frameworks
                </h3>
                <ol className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">1</span>
                    <span className="text-gray-700">The United Nations Framework Convention on Climate Change</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">2</span>
                    <span className="text-gray-700">The Paris Agreement</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">3</span>
                    <span className="text-gray-700">South Africa&apos;s Nationally Determined Contributions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">4</span>
                    <span className="text-gray-700">The National Climate Change Response White Paper</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">5</span>
                    <span className="text-gray-700">The National Development Plan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">6</span>
                    <span className="text-gray-700">Long Term Mitigation Scenarios</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">7</span>
                    <span className="text-gray-700">Long Term Adaptation Scenarios</span>
                  </li>
                </ol>
              </div>

              {/* Video placeholder */}
              <div>
                <div className="map-placeholder rounded" style={{ minHeight: '350px' }}>
                  <div className="text-center">
                    <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-gray-500 font-semibold">Policy Context Presentation</p>
                    <p className="text-gray-400 text-sm">Video placeholder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-dark-gray">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-2xl text-white mb-4">
            Explore How Climate Change Affects Different Sectors
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Learn about the specific impacts of climate change on agriculture, water, health, and more.
          </p>
          <Link href="/sectors" className="btn-orange">
            View Sectors
          </Link>
        </div>
      </section>
    </div>
  );
}
