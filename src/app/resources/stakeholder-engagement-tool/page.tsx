import Link from "next/link";

export default function StakeholderEngagement() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            Stakeholder Engagement Tool
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Tools and guidelines for ensuring effective stakeholder consultation when developing climate change response plans.
          </p>
        </div>
      </section>

      {/* Why stakeholder input */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Why do I need stakeholder input?
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-6">
              The need for government to consult with the public is enshrined in the Constitution as well as in the Batho Pele principles for Government. Section 152 of the constitution states:
            </p>
            <blockquote className="border-l-4 border-accent-orange pl-6 py-4 my-6 bg-white rounded-r-lg shadow-sm">
              <p className="text-gray-700 italic">
                &quot;The objects of local government are [...] to encourage the involvement of communities and community organisations in the matters of local government.&quot;
              </p>
            </blockquote>
            <p className="text-gray-700 leading-relaxed mb-6">
              Stakeholder consultation is also important because it can result in more robust policies and programs by ensuring:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-green text-xl">•</span>
                <span className="text-gray-700">Better alignment with other policies, programs and projects</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green text-xl">•</span>
                <span className="text-gray-700">Broader buy-in when stakeholders are involved in developing the plan</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green text-xl">•</span>
                <span className="text-gray-700">New ideas and new voices increase the scope of the plan</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How to conduct */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              How do I conduct stakeholder engagements?
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-8">
              The presentation below provides a summary of the process for ensuring effective stakeholder consultation in developing a Climate Change Response Plan.
            </p>

            {/* Presentation placeholder */}
            <div className="map-placeholder rounded mb-8" style={{ minHeight: '400px' }}>
              <div className="text-center">
                <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
                <p className="text-gray-500 font-semibold">Stakeholder Engagement Presentation</p>
                <p className="text-gray-400 text-sm">Embedded presentation placeholder</p>
              </div>
            </div>

            {/* Download links */}
            <div className="feature-card p-6">
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-4">
                Download Resources
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <div>
                    <span className="text-gray-700">Download presentation on how to secure stakeholder participation </span>
                    <a href="#" className="text-orange hover:underline font-semibold">here</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <div>
                    <span className="text-gray-700">Download stakeholder consultation plan template </span>
                    <a href="#" className="text-orange hover:underline font-semibold">here</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <div>
                    <span className="text-gray-700">Download stakeholder database template </span>
                    <a href="#" className="text-orange hover:underline font-semibold">here</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Back */}
      <section className="py-8 bg-cream">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Link href="/resources" className="btn-orange">
            ← Back to Resources
          </Link>
        </div>
      </section>
    </div>
  );
}
