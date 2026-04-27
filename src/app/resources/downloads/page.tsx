import Link from "next/link";

export const metadata = {
  title: "Downloads — Lets Respond Toolkit",
  description: "Download climate change response plan templates, presentations, and other resources for South African municipalities.",
};

export default function Downloads() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section hero-section--home">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label mb-4" style={{ color: "var(--clr-olive-light)" }}>
              Library
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ color: "var(--clr-forest)" }}>
              Downloads
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--clr-neutral-700)" }}>
              Response plan templates, presentations, and other resources
              available for download.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/resources" className="btn-secondary">
                View All Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads — list layout */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">Documents</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              Available downloads
            </h2>
            <div className="section-accent mb-8" />

            {/* Response Plan Templates */}
            <div className="py-5 border-t" style={{ borderColor: "var(--clr-neutral-200)" }}>
              <h3
                className="font-serif font-semibold text-lg mb-2"
                style={{ color: "var(--clr-neutral-800)" }}
              >
                Response Plan Templates
              </h3>
              <p className="text-sm mb-3" style={{ color: "var(--clr-neutral-500)" }}>
                Templates that can be used as a starting point to develop a
                municipal climate change response plan.
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-sm font-semibold"
                    style={{ color: "var(--clr-forest-light)" }}
                  >
                    Municipal Climate Change Response Plan Template →
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm font-semibold"
                    style={{ color: "var(--clr-forest-light)" }}
                  >
                    Climate Change Response Plan Summary Template →
                  </a>
                </li>
              </ul>
            </div>

            {/* Presentations */}
            <div className="py-5 border-t" style={{ borderColor: "var(--clr-neutral-200)" }}>
              <h3
                className="font-serif font-semibold text-lg mb-2"
                style={{ color: "var(--clr-neutral-800)" }}
              >
                Presentations
              </h3>
              <p className="text-sm mb-3" style={{ color: "var(--clr-neutral-500)" }}>
                Presentations that can be used for training and awareness
                purposes.
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-sm font-semibold"
                    style={{ color: "var(--clr-forest-light)" }}
                  >
                    Stakeholder Engagement Presentation →
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm font-semibold"
                    style={{ color: "var(--clr-forest-light)" }}
                  >
                    Introduction to Climate Change →
                  </a>
                </li>
              </ul>
            </div>

            {/* Templates */}
            <div className="py-5 border-t" style={{ borderColor: "var(--clr-neutral-200)" }}>
              <h3
                className="font-serif font-semibold text-lg mb-2"
                style={{ color: "var(--clr-neutral-800)" }}
              >
                Templates
              </h3>
              <p className="text-sm mb-3" style={{ color: "var(--clr-neutral-500)" }}>
                Various templates for planning and documentation.
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-sm font-semibold"
                    style={{ color: "var(--clr-forest-light)" }}
                  >
                    Stakeholder Consultation Plan Template →
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm font-semibold"
                    style={{ color: "var(--clr-forest-light)" }}
                  >
                    Stakeholder Database Template →
                  </a>
                </li>
              </ul>
            </div>

            {/* Guidelines */}
            <div className="py-5 border-t" style={{ borderColor: "var(--clr-neutral-200)" }}>
              <h3
                className="font-serif font-semibold text-lg mb-2"
                style={{ color: "var(--clr-neutral-800)" }}
              >
                Guidelines
              </h3>
              <p className="text-sm mb-3" style={{ color: "var(--clr-neutral-500)" }}>
                Guidelines and manuals for climate change planning.
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://letsrespondtoolkit.org/wp-content/uploads/2021/09/Municipal-climate-finance-training-guideline.pdf"
                    className="text-sm font-semibold"
                    style={{ color: "var(--clr-forest-light)" }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Climate Finance Manual →
                  </a>
                </li>
              </ul>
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
