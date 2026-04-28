import Link from "next/link";

export const metadata = {
  title: "Understanding Climate Change — Lets Respond Toolkit",
  description: "An introduction to climate change, greenhouse gases and the climate change policy context in South Africa.",
};

export default function ClimateChange() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section hero-section--home">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label mb-4" style={{ color: "var(--clr-olive-light)" }}>
              Introduction
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ color: "var(--clr-forest)" }}>
              Climate Change
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--clr-neutral-700)" }}>
              An introduction to climate change, greenhouse gases and the
              climate change policy context in South Africa.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/sectors" className="btn-primary">
                Explore Sectors
              </Link>
              <Link href="/resources" className="btn-secondary">
                View Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What is Climate Change */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">Foundations</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              What is Climate Change?
            </h2>
            <div className="section-accent mb-6" />
            <p className="leading-relaxed mb-4" style={{ color: "var(--clr-neutral-600)" }}>
              To understand climate change, you first need to understand the{" "}
              <strong>Greenhouse Effect</strong> and why Greenhouse Gases are
              important. The greenhouse effect is a naturally occurring
              phenomenon in the earth&apos;s atmosphere.
            </p>
            <p className="leading-relaxed mb-4" style={{ color: "var(--clr-neutral-600)" }}>
              As energy from the sun enters the atmosphere, some of this energy
              is reflected back into outer space and some energy is trapped in
              the atmosphere. This flow of energy traps enough heat in the
              atmosphere to allow for life on earth to flourish. The energy is
              trapped in the atmosphere partly due to the presence of greenhouse
              gases. Greenhouse gases include Water Vapour, Carbon Dioxide,
              Methane and Others.
            </p>
            <p className="leading-relaxed mb-4" style={{ color: "var(--clr-neutral-600)" }}>
              Human activities are increasing the amount of greenhouse gases in
              the atmosphere. The burning of coal to generate electricity,
              burning of petrol in cars, some chemical processes in industries,
              and many farming activities all add to the amount of greenhouse
              gases in the atmosphere.
            </p>
            <p className="leading-relaxed mb-4" style={{ color: "var(--clr-neutral-600)" }}>
              This increase in Greenhouse Gases is causing more energy to be
              trapped in the atmosphere. You can think of the atmosphere as a
              blanket that is getting thicker and thicker, as more greenhouse
              gases are released into the atmosphere. As more energy gets
              trapped, the atmosphere heats up. This heating up process is
              referred to as <strong>Global Warming</strong>.
            </p>
            <p className="leading-relaxed mb-8" style={{ color: "var(--clr-neutral-600)" }}>
              As the earth&apos;s atmosphere gets hotter, there are impacts on how
              global weather systems work. Some areas will experience large
              increases in temperatures while others will have less marked
              increases. Some areas will get more rain, while others will get
              less rain. These large scale changes in long term weather patterns
              is what is referred to as <strong>Climate Change</strong>.
            </p>

            {/* Video placeholder */}
            <div className="map-placeholder rounded" style={{ minHeight: "300px" }}>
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
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p
                  className="font-semibold text-sm"
                  style={{ color: "var(--clr-neutral-500)" }}
                >
                  Introduction to Climate Change
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--clr-neutral-400)" }}
                >
                  Video placeholder
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Causes of Greenhouse Gases */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-neutral-50)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">Sources</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              Causes of Greenhouse Gases
            </h2>
            <div className="section-accent mb-6" />
            <p className="leading-relaxed mb-8" style={{ color: "var(--clr-neutral-600)" }}>
              There are a wide variety of activities that cause greenhouse
              gases. These activities are summarised in the diagram below.
            </p>
            <div className="map-placeholder rounded" style={{ minHeight: "400px" }}>
              <div className="text-center">
                <svg
                  className="w-16 h-16 mx-auto mb-3"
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
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p
                  className="font-semibold text-sm"
                  style={{ color: "var(--clr-neutral-500)" }}
                >
                  Causes of Greenhouse Gases
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--clr-neutral-400)" }}
                >
                  Diagram showing sources of greenhouse gas emissions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Climate Change Policy Context */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">Policy</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              Climate Change Policy Context in South Africa
            </h2>
            <div className="section-accent mb-6" />
            <p className="leading-relaxed mb-8" style={{ color: "var(--clr-neutral-600)" }}>
              There are many different international and national climate change
              policies and structures. The video presentation below provides a
              summary introduction to this system.
            </p>

            <div className="flex flex-col md:flex-row gap-8">
              {/* Policy list */}
              <div className="md:w-1/2">
                <h3 className="font-serif font-semibold text-lg mb-4" style={{ color: "var(--clr-neutral-800)" }}>
                  Key Policies and Frameworks
                </h3>
                <ol className="space-y-0">
                  {[
                    "The United Nations Framework Convention on Climate Change",
                    "The Paris Agreement",
                    "South Africa's Nationally Determined Contributions",
                    "The National Climate Change Response White Paper",
                    "The National Development Plan",
                    "Long Term Mitigation Scenarios",
                    "Long Term Adaptation Scenarios",
                  ].map((policy, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 py-3 border-b"
                      style={{ borderColor: "var(--clr-neutral-200)" }}
                    >
                      <span
                        className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: "var(--clr-forest-light)" }}
                      >
                        {i + 1}
                      </span>
                      <span className="text-sm" style={{ color: "var(--clr-neutral-700)" }}>
                        {policy}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Video placeholder */}
              <div className="md:w-1/2">
                <div
                  className="map-placeholder rounded"
                  style={{ minHeight: "350px" }}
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
                        d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "var(--clr-neutral-500)" }}
                    >
                      Policy Context Presentation
                    </p>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--clr-neutral-400)" }}
                    >
                      Video placeholder
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16" style={{ backgroundColor: "var(--clr-earth)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="font-serif font-bold text-2xl text-white mb-2">
                Explore How Climate Change Affects Different Sectors
              </h2>
              <p className="text-sm text-white/70 max-w-lg">
                Learn about the specific impacts of climate change on
                agriculture, water, health, and more.
              </p>
            </div>
            <Link href="/sectors" className="btn-amber">
              View Sectors
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
