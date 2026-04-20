import Link from "next/link";

export default function Downloads() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            Downloads
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Response plan templates, presentations, and other resources available for download.
          </p>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Response Plan Templates */}
            <div className="feature-card p-6">
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-4">
                Response Plan Templates
              </h3>
              <p className="text-gray-600 mb-4">
                Templates that can be used as a starting point to develop a municipal climate change response plan.
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-orange hover:underline font-semibold text-sm">
                    Municipal Climate Change Response Plan Template →
                  </a>
                </li>
                <li>
                  <a href="#" className="text-orange hover:underline font-semibold text-sm">
                    Climate Change Response Plan Summary Template →
                  </a>
                </li>
              </ul>
            </div>

            {/* Presentations */}
            <div className="feature-card p-6">
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-4">
                Presentations
              </h3>
              <p className="text-gray-600 mb-4">
                Presentations that can be used for training and awareness purposes.
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-orange hover:underline font-semibold text-sm">
                    Stakeholder Engagement Presentation →
                  </a>
                </li>
                <li>
                  <a href="#" className="text-orange hover:underline font-semibold text-sm">
                    Introduction to Climate Change →
                  </a>
                </li>
              </ul>
            </div>

            {/* Templates */}
            <div className="feature-card p-6">
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-4">
                Templates
              </h3>
              <p className="text-gray-600 mb-4">
                Various templates for planning and documentation.
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-orange hover:underline font-semibold text-sm">
                    Stakeholder Consultation Plan Template →
                  </a>
                </li>
                <li>
                  <a href="#" className="text-orange hover:underline font-semibold text-sm">
                    Stakeholder Database Template →
                  </a>
                </li>
              </ul>
            </div>

            {/* Guidelines */}
            <div className="feature-card p-6">
              <h3 className="font-heading font-bold text-xl text-dark-gray mb-4">
                Guidelines
              </h3>
              <p className="text-gray-600 mb-4">
                Guidelines and manuals for climate change planning.
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="https://letsrespondtoolkit.org/wp-content/uploads/2021/09/Municipal-climate-finance-training-guideline.pdf" className="text-orange hover:underline font-semibold text-sm" target="_blank" rel="noopener noreferrer">
                    Climate Finance Manual →
                  </a>
                </li>
              </ul>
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
