import Link from "next/link";

export const metadata = {
  title: "Stakeholder Engagement Tool — Lets Respond Toolkit",
  description: "Tools and guidelines for effective stakeholder consultation in developing climate change response plans for South African municipalities.",
};

export default function StakeholderEngagement() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section hero-section--home">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label mb-4" style={{ color: "var(--clr-olive-light)" }}>
              Guidelines
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ color: "var(--clr-forest)" }}>
              Stakeholder Engagement Tool
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--clr-neutral-700)" }}>
              Tools and guidelines for ensuring effective stakeholder
              consultation when developing climate change response plans.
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

      {/* Why stakeholder input */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">Rationale</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              Why do I need stakeholder input?
            </h2>
            <div className="section-accent mb-6" />
            <p className="leading-relaxed mb-6" style={{ color: "var(--clr-neutral-600)" }}>
              The need for government to consult with the public is enshrined
              in the Constitution as well as in the Batho Pele principles for
              Government. Section 152 of the constitution states:
            </p>
            <blockquote
              className="pl-6 py-4 my-6 border-l-4"
              style={{
                borderColor: "var(--clr-amber)",
                backgroundColor: "var(--clr-neutral-50)",
              }}
            >
              <p className="italic" style={{ color: "var(--clr-neutral-700)" }}>
                &quot;The objects of local government are [...] to encourage the
                involvement of communities and community organisations in the
                matters of local government.&quot;
              </p>
            </blockquote>
            <p className="leading-relaxed mb-4" style={{ color: "var(--clr-neutral-600)" }}>
              Stakeholder consultation is also important because it can result
              in more robust policies and programs by ensuring:
            </p>
            <ul className="space-y-3">
              {[
                "Better alignment with other policies, programs and projects",
                "Broader buy-in when stakeholders are involved in developing the plan",
                "New ideas and new voices increase the scope of the plan",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                    style={{ backgroundColor: "var(--clr-forest-light)" }}
                  />
                  <span className="text-sm" style={{ color: "var(--clr-neutral-700)" }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How to conduct */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-neutral-50)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">Process</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              How do I conduct stakeholder engagements?
            </h2>
            <div className="section-accent mb-6" />
            <p className="leading-relaxed mb-8" style={{ color: "var(--clr-neutral-600)" }}>
              The presentation below provides a summary of the process for
              ensuring effective stakeholder consultation in developing a
              Climate Change Response Plan.
            </p>

            {/* Presentation placeholder */}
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
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                  />
                </svg>
                <p
                  className="font-semibold text-sm"
                  style={{ color: "var(--clr-neutral-500)" }}
                >
                  Stakeholder Engagement Presentation
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--clr-neutral-400)" }}
                >
                  Embedded presentation placeholder
                </p>
              </div>
            </div>

            {/* Download links */}
            <h3
              className="font-serif font-semibold text-lg mb-4"
              style={{ color: "var(--clr-neutral-800)" }}
            >
              Download Resources
            </h3>
            <ul className="space-y-0">
              {[
                "Download presentation on how to secure stakeholder participation",
                "Download stakeholder consultation plan template",
                "Download stakeholder database template",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 py-3 border-b"
                  style={{ borderColor: "var(--clr-neutral-200)" }}
                >
                   <svg
                     className="w-4 h-4 flex-shrink-0 mt-0.5"
                     style={{ color: "var(--clr-neutral-400)" }}
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                     aria-hidden="true"
                   >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <div>
                    <span className="text-sm" style={{ color: "var(--clr-neutral-700)" }}>
                      {item}{" "}
                    </span>
                    <a
                      href="#"
                      className="text-sm font-semibold"
                      style={{ color: "var(--clr-forest-light)" }}
                    >
                      here
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Back */}
      <section className="py-8" style={{ backgroundColor: "var(--clr-cream)" }}>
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
