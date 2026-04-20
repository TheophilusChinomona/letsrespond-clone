import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            Local Government Climate Change Support Program
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-8">
            Providing stakeholders with information and tools to respond to climate change at the local level in South Africa.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/climate-change" className="btn-orange">
              Learn About Climate Change
            </Link>
            <Link href="/resources" className="btn-orange" style={{ backgroundColor: '#6eba01' }}>
              Access Resources
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Welcome to the Lets Respond Toolkit
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The <strong>Local Government Climate Change Support Program (LGCCSP)</strong> is a collaborative initiative between South Africa&apos;s <strong>Department of Environmental Affairs (DEA)</strong> and the <strong>Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ) GmbH</strong>.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Its primary purpose is to provide stakeholders with information and tools to respond to climate change at the local government level in South Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Lets Respond Toolkit */}
            <div className="feature-card p-6">
              <div className="w-16 h-16 bg-green rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-2">
                Lets Respond Toolkit
              </h3>
              <p className="text-gray-600 mb-4">
                Provides an introduction and overview on how to integrate climate change into municipal planning processes.
              </p>
              <Link href="/climate-change" className="text-orange font-semibold hover:underline">
                Learn More →
              </Link>
            </div>

            {/* Response Plan Templates */}
            <div className="feature-card p-6">
              <div className="w-16 h-16 bg-blue rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-2">
                Response Plan Templates
              </h3>
              <p className="text-gray-600 mb-4">
                Can be used as a starting point to develop a municipal climate change response plan.
              </p>
              <Link href="/resources/downloads" className="text-orange font-semibold hover:underline">
                Download Templates →
              </Link>
            </div>

            {/* Vulnerability Assessment */}
            <div className="feature-card p-6">
              <div className="w-16 h-16 bg-accent-orange rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-2">
                Vulnerability Assessment
              </h3>
              <p className="text-gray-600 mb-4">
                Provides a step-by-step process for conducting a Climate Change Vulnerability Assessment.
              </p>
              <Link href="/resources/vulnerability-assessment-tool" className="text-orange font-semibold hover:underline">
                Start Assessment →
              </Link>
            </div>

            {/* Participating Municipalities */}
            <div className="feature-card p-6">
              <div className="w-16 h-16 bg-dark-gray rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-2">
                Participating Municipalities
              </h3>
              <p className="text-gray-600 mb-4">
                Offers climate change-related resources and information for each participating municipality.
              </p>
              <Link href="/municipalities" className="text-orange font-semibold hover:underline">
                View Map →
              </Link>
            </div>

            {/* Stakeholder Engagement */}
            <div className="feature-card p-6">
              <div className="w-16 h-16 bg-green rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-2">
                Stakeholder Engagement
              </h3>
              <p className="text-gray-600 mb-4">
                Outlines a set of steps for engaging stakeholders in the climate change planning process.
              </p>
              <Link href="/resources/stakeholder-engagement-tool" className="text-orange font-semibold hover:underline">
                Engagement Guide →
              </Link>
            </div>

            {/* Other Resources */}
            <div className="feature-card p-6">
              <div className="w-16 h-16 bg-blue rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-2">
                Other Resources
              </h3>
              <p className="text-gray-600 mb-4">
                Includes climate change maps, relevant municipal census data, and project management information.
              </p>
              <Link href="/resources" className="text-orange font-semibold hover:underline">
                Browse Resources →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Drive Folder Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Lets Respond Toolkit
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4">
            <div className="map-placeholder rounded" style={{ minHeight: '350px' }}>
              <div className="text-center">
                <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                <p className="text-gray-500 font-semibold">Google Drive Folder</p>
                <p className="text-gray-400 text-sm">Toolkit documents and resources</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Municipal Response Plans Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Municipal Climate Change Response Plans
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <p className="text-center text-gray-700 max-w-3xl mx-auto mb-8">
            Climate change response plans have been developed for each participating municipality and are available for download.
          </p>
          <div className="map-placeholder rounded" style={{ minHeight: '350px' }}>
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-gray-500 font-semibold">Response Plans Document</p>
              <p className="text-gray-400 text-sm">Embedded Google Drive content</p>
            </div>
          </div>
        </div>
      </section>

      {/* District Municipality Priority Indicators Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              District Municipality Priority Indicators
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <p className="text-center text-gray-700 max-w-3xl mx-auto mb-8">
            The LGCCSP has identified priority climate change indicators for District Municipalities across South Africa. Click on a municipality on the map below to see which indicators have been highlighted as priorities for that area.
          </p>
          <div className="map-placeholder rounded" style={{ minHeight: '500px' }}>
            <div className="text-center">
              <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <p className="text-gray-500 font-semibold text-lg">Interactive Map</p>
              <p className="text-gray-400">District Municipality Priority Indicators</p>
              <p className="text-gray-400 text-sm mt-2">Click on a district to view priority indicators</p>
            </div>
          </div>
        </div>
      </section>

      {/* Program Objectives Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Program Objectives
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <p className="text-center text-gray-700 max-w-4xl mx-auto mb-12 leading-relaxed">
            The LGCCSP aims to assist district and local governments in better responding to climate change by helping officials identify and respond to local-level risks and opportunities. It builds on existing DEA and SALGA capacity-building programs and moves beyond them to develop plans for integration into <strong>Integrated Development Plans (IDPs)</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Objective 1 */}
            <div className="feature-card p-6 border-t-4 border-green">
              <div className="w-12 h-12 bg-green text-white rounded-full flex items-center justify-center font-heading font-bold text-xl mb-4">
                1
              </div>
              <h3 className="font-heading font-bold text-lg text-dark-gray mb-3">
                Assess the Municipal Landscape
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Engage municipalities to understand the status of relevant structures, capacity, and the general climate change status quo to begin developing response plans. A key component is identifying relevant stakeholders and the status of &quot;climate change champions.&quot;
              </p>
            </div>

            {/* Objective 2 */}
            <div className="feature-card p-6 border-t-4 border-blue">
              <div className="w-12 h-12 bg-blue text-white rounded-full flex items-center justify-center font-heading font-bold text-xl mb-4">
                2
              </div>
              <h3 className="font-heading font-bold text-lg text-dark-gray mb-3">
                District Municipal Engagements
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Conduct initial engagements to determine climate change vulnerabilities using existing DEA tools. Assess the status of sector plans within municipalities. Use sector-specific inputs to develop draft climate change response plans and assist officials in integrating these into their IDPs.
              </p>
            </div>

            {/* Objective 3 */}
            <div className="feature-card p-6 border-t-4 border-accent-orange">
              <div className="w-12 h-12 bg-accent-orange text-white rounded-full flex items-center justify-center font-heading font-bold text-xl mb-4">
                3
              </div>
              <h3 className="font-heading font-bold text-lg text-dark-gray mb-3">
                Capacity Building & Knowledge Transfer
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                This runs throughout the entire program. It is a core design component to ensure municipal officials take ownership of their climate change plans for long-term implementation. The objective is to ensure adequate capacity building at the Local and District Municipal level.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-dark-gray">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-2xl text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Explore the toolkit resources and begin integrating climate change considerations into your municipal planning processes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/sectors" className="btn-orange">
              Explore Sectors
            </Link>
            <Link href="/resources" className="btn-orange" style={{ backgroundColor: '#6eba01' }}>
              Access Resources
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
