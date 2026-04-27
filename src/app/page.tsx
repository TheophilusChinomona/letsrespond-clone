import Link from "next/link";

export const metadata = {
  title: "Lets Respond Toolkit Home",
  description: "Providing South African municipalities with the tools, data, and guidance to integrate climate adaptation into local planning.",
};

export default function Home() {
  return (
    <div>
      {/* ── Hero ───────────────────────────────── */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label text-white/50 mb-4">
              Local Government Climate Change Support Program
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-6 leading-tight">
              Responding to climate change at the local level
            </h1>
            <p className="text-lg text-white/80 mb-8 max-w-xl leading-relaxed">
              Providing South African municipalities with the tools, data, and
              guidance to integrate climate adaptation into local planning.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/climate-change" className="btn-primary">
                Explore the Toolkit
              </Link>
              <Link href="/resources" className="btn-secondary">
                Access Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Welcome ────────────────────────────── */}
      <section className="py-16 md:py-24" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">About this toolkit</p>
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-6">
              Welcome to Lets Respond
            </h2>
            <div className="section-accent mb-6" />
            <p className="text-lg leading-relaxed mb-4" style={{ color: "var(--clr-neutral-600)" }}>
              The <strong>Local Government Climate Change Support Program (LGCCSP)</strong>{" "}
              is a collaborative initiative between South Africa&apos;s{" "}
              <strong>Department of Environmental Affairs (DEA)</strong> and the{" "}
              <strong>Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ) GmbH</strong>.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: "var(--clr-neutral-600)" }}>
              Its primary purpose is to provide stakeholders with information
              and tools to respond to climate change at the local government
              level in South Africa.
            </p>
          </div>
        </div>
      </section>

      {/* ── Toolkit Resources — Varied Layout ──── */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-neutral-50)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="section-label mb-3">Toolkit resources</p>
          <h2 className="font-serif font-bold text-3xl mb-2">
            What&apos;s in the toolkit
          </h2>
          <div className="section-accent mb-10" />

          {/* Split: feature highlight + list */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left: featured card — larger */}
            <div className="lg:w-2/5">
              <div className="feature-card p-6 md:p-8 h-full">
                <div
                  className="w-10 h-10 rounded flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--clr-forest-light)" }}
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-serif font-bold text-xl mb-3">
                  Lets Respond Toolkit
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--clr-neutral-600)" }}>
                  Provides an introduction and overview on how to integrate
                  climate change into municipal planning processes. The core
                  resource for getting started.
                </p>
                <Link href="/climate-change" className="text-sm font-semibold" style={{ color: "var(--clr-forest-light)" }}>
                  Learn more →
                </Link>
              </div>
            </div>

            {/* Right: stacked list items */}
            <div className="lg:w-3/5">
              <div className="space-y-4">
                {[
                  {
                    title: "Response Plan Templates",
                    desc: "Can be used as a starting point to develop a municipal climate change response plan.",
                    href: "/resources/downloads",
                    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                    color: "var(--clr-teal)",
                  },
                  {
                    title: "Vulnerability Assessment",
                    desc: "A step-by-step process for conducting a Climate Change Vulnerability Assessment.",
                    href: "/resources/vulnerability-assessment-tool",
                    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                    color: "var(--clr-amber-deep)",
                  },
                  {
                    title: "Participating Municipalities",
                    desc: "Climate change-related resources and information for each participating municipality.",
                    href: "/municipalities",
                    icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
                    color: "var(--clr-olive)",
                  },
                  {
                    title: "Stakeholder Engagement",
                    desc: "Steps for engaging stakeholders in the climate change planning process.",
                    href: "/resources/stakeholder-engagement-tool",
                    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
                    color: "var(--clr-forest-muted)",
                  },
                  {
                    title: "Other Resources",
                    desc: "Climate change maps, relevant municipal census data, and project management information.",
                    href: "/resources",
                    icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
                    color: "var(--clr-teal-muted)",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start p-4 bg-white border border-neutral-200 hover:border-neutral-300 transition-colors">
                    <div
                      className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: item.color }}
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif font-semibold text-base mb-0.5" style={{ color: "var(--clr-neutral-800)" }}>
                        {item.title}
                      </h3>
                      <p className="text-sm mb-2" style={{ color: "var(--clr-neutral-500)" }}>
                        {item.desc}
                      </p>
                      <Link href={item.href} className="text-xs font-semibold" style={{ color: "var(--clr-forest-light)" }}>
                        Explore →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Toolkit Documents ──────────────────── */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <p className="section-label mb-3">Documents</p>
              <h2 className="font-serif font-bold text-3xl">
                Lets Respond Toolkit
              </h2>
            </div>
            <Link href="/resources" className="text-sm font-semibold" style={{ color: "var(--clr-forest-light)" }}>
              View all documents →
            </Link>
          </div>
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
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                />
              </svg>
              <p className="font-semibold text-sm" style={{ color: "var(--clr-neutral-500)" }}>
                Google Drive Folder
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--clr-neutral-400)" }}>
                Toolkit documents and resources
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Response Plans + Indicators ────────── */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-neutral-50)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Municipal Response Plans */}
            <div className="lg:w-1/2">
              <p className="section-label mb-3">Response plans</p>
              <h2 className="font-serif font-bold text-2xl mb-2">
                Municipal Climate Change Response Plans
              </h2>
              <div className="section-accent mb-4" />
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--clr-neutral-600)" }}>
                Climate change response plans have been developed for each
                participating municipality and are available for download.
              </p>
              <div
                className="map-placeholder rounded"
                style={{ minHeight: "280px" }}
              >
                <div className="text-center">
                  <svg
                    className="w-10 h-10 mx-auto mb-3"
                    style={{ color: "var(--clr-neutral-300)" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <p
                    className="font-semibold text-sm"
                    style={{ color: "var(--clr-neutral-500)" }}
                  >
                    Response Plans Document
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "var(--clr-neutral-400)" }}
                  >
                    Embedded Google Drive content
                  </p>
                </div>
              </div>
            </div>

            {/* Priority Indicators */}
            <div className="lg:w-1/2">
              <p className="section-label mb-3">Priority indicators</p>
              <h2 className="font-serif font-bold text-2xl mb-2">
                District Municipality Priority Indicators
              </h2>
              <div className="section-accent mb-4" />
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--clr-neutral-600)" }}>
                The LGCCSP has identified priority climate change indicators for
                District Municipalities across South Africa. Click on a
                municipality on the map to see priority indicators.
              </p>
              <div
                className="map-placeholder rounded"
                style={{ minHeight: "280px" }}
              >
                <div className="text-center">
                  <svg
                    className="w-10 h-10 mx-auto mb-3"
                    style={{ color: "var(--clr-neutral-300)" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                  <p
                    className="font-semibold text-sm"
                    style={{ color: "var(--clr-neutral-500)" }}
                  >
                    Interactive Map
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "var(--clr-neutral-400)" }}
                  >
                    Click on a district to view priority indicators
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Program Objectives — Numbered list ─── */}
      <section
        className="py-16 md:py-24"
        style={{ backgroundColor: "var(--clr-cream)" }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose mb-10">
            <p className="section-label mb-3">Program goals</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              Program Objectives
            </h2>
            <div className="section-accent mb-4" />
            <p className="text-base leading-relaxed" style={{ color: "var(--clr-neutral-600)" }}>
              The LGCCSP aims to assist district and local governments in
              better responding to climate change by helping officials identify
              and respond to local-level risks and opportunities.
            </p>
          </div>

          {/* Numbered list layout instead of card grid */}
          <div className="space-y-0">
            {[
              {
                num: "01",
                title: "Assess the Municipal Landscape",
                desc: "Engage municipalities to understand the status of relevant structures, capacity, and the general climate change status quo to begin developing response plans. A key component is identifying relevant stakeholders and the status of \"climate change champions.\"",
              },
              {
                num: "02",
                title: "District Municipal Engagements",
                desc: "Conduct initial engagements to determine climate change vulnerabilities using existing DEA tools. Assess the status of sector plans within municipalities. Use sector-specific inputs to develop draft climate change response plans and assist officials in integrating these into their IDPs.",
              },
              {
                num: "03",
                title: "Capacity Building & Knowledge Transfer",
                desc: "This runs throughout the entire program. It is a core design component to ensure municipal officials take ownership of their climate change plans for long-term implementation. The objective is to ensure adequate capacity building at the Local and District Municipal level.",
              },
            ].map((obj, i) => (
              <div
                key={i}
                className="flex gap-6 md:gap-8 py-6 border-t"
                style={{ borderColor: "var(--clr-neutral-200)" }}
              >
                <span
                  className="font-serif font-bold text-2xl md:text-3xl flex-shrink-0 w-10"
                  style={{ color: "var(--clr-amber-deep)" }}
                >
                  {obj.num}
                </span>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-2" style={{ color: "var(--clr-neutral-800)" }}>
                    {obj.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--clr-neutral-600)" }}>
                    {obj.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────── */}
      <section className="py-12 md:py-16" style={{ backgroundColor: "var(--clr-earth)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="font-serif font-bold text-2xl text-white mb-2">
                Ready to get started?
              </h2>
              <p className="text-sm text-white/70 max-w-lg">
                Explore the toolkit resources and begin integrating climate
                change considerations into your municipal planning processes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/sectors" className="btn-amber">
                Explore Sectors
              </Link>
              <Link href="/resources" className="btn-secondary">
                Access Resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
