import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* ── Hero ───────────────────────────────── */}
      <section
        className="hero-section"
        style={{ ["--hero-image" as string]: "url('/images/hero-main.jpg')" }}
      >
        <div className="container-page relative">
          <div className="max-w-2xl">
            <p className="section-label text-gold mb-5">
              Local Government Climate Change Support Programme
            </p>
            <h1 className="font-serif font-semibold text-white mb-6 leading-[1.08]">
              Responding to climate change at the local level
            </h1>
            <p className="text-lg text-white/85 mb-8 max-w-xl leading-relaxed">
              Providing South African municipalities with the tools, data and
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
      <section className="py-20 md:py-24 bg-paper">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="section-label mb-3">About this toolkit</p>
              <h2 className="font-serif font-semibold text-ink mb-5">
                A national resource for local climate action
              </h2>
              <div className="section-accent mb-6" />
              <p className="text-lg leading-relaxed mb-4 text-neutral-700">
                The{" "}
                <strong className="text-ink">
                  Local Government Climate Change Support Programme (LGCCSP)
                </strong>{" "}
                is a partnership between the{" "}
                <strong className="text-ink">
                  Department of Forestry, Fisheries and the Environment (DFFE)
                </strong>
                , the{" "}
                <strong className="text-ink">
                  Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ)
                </strong>{" "}
                and the{" "}
                <strong className="text-ink">
                  South African Local Government Association (SALGA)
                </strong>
                .
              </p>
              <p className="text-base leading-relaxed text-neutral-600">
                Its purpose is to give district and local officials the
                evidence, plans and sector-specific guidance needed to respond
                to climate change in the South African context.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="img-frame aspect-[4/3] lg:aspect-[5/6] rounded">
                <Image
                  src="/images/welcome-municipal.jpg"
                  alt="South African municipal civic building, tree-lined avenue"
                  width={1400}
                  height={788}
                  className="w-full h-full object-cover"
                  priority={false}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Toolkit Resources ─────────────────── */}
      <section className="py-20 md:py-24 bg-cream">
        <div className="container-page">
          <div className="max-w-2xl mb-12">
            <p className="section-label mb-3">Toolkit resources</p>
            <h2 className="font-serif font-semibold text-ink mb-4">
              What&apos;s in the toolkit
            </h2>
            <div className="section-accent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Featured card */}
            <div className="lg:col-span-5">
              <article className="feature-card h-full flex flex-col rounded overflow-hidden">
                <div className="img-frame aspect-[16/10]">
                  <Image
                    src="/images/featured-toolkit.jpg"
                    alt="Planning documents, SA map and laptop on a desk"
                    width={1400}
                    height={788}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <p className="section-label mb-3">Core resource</p>
                  <h3 className="font-serif font-semibold text-xl md:text-2xl text-ink mb-3">
                    Let&apos;s Respond Toolkit
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600 mb-5 flex-1">
                    An introduction and overview on how to integrate climate
                    change into municipal planning processes — the starting
                    point for officials new to the programme.
                  </p>
                  <Link
                    href="/climate-change"
                    className="plain-link text-sm font-semibold text-forest hover:text-forest-deep inline-flex items-center gap-1.5"
                  >
                    Learn more <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            </div>

            {/* List */}
            <div className="lg:col-span-7">
              <ul className="divide-y divide-line border-y border-line">
                {[
                  {
                    title: "Response Plan Templates",
                    desc: "A starting point for developing a municipal climate change response plan.",
                    href: "/resources/downloads",
                    img: "/images/resource-templates.jpg",
                  },
                  {
                    title: "Vulnerability Assessment",
                    desc: "A step-by-step process for a Climate Change Vulnerability Assessment.",
                    href: "/resources/vulnerability-assessment-tool",
                    img: "/images/resource-assessment.jpg",
                  },
                  {
                    title: "Participating Municipalities",
                    desc: "Climate-change resources and information for each participating municipality.",
                    href: "/municipalities",
                    img: "/images/resource-municipalities.jpg",
                  },
                  {
                    title: "Stakeholder Engagement",
                    desc: "Guidance for engaging stakeholders in the climate-change planning process.",
                    href: "/resources/stakeholder-engagement-tool",
                    img: "/images/resource-stakeholder.jpg",
                  },
                  {
                    title: "Climate Maps & Data",
                    desc: "Climate-change maps, municipal census data and project-management resources.",
                    href: "/resources",
                    img: "/images/resource-other.jpg",
                  },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="plain-link group flex gap-5 items-center py-5 text-inherit no-underline"
                    >
                      <div className="img-frame w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded">
                        <Image
                          src={item.img}
                          alt=""
                          width={400}
                          height={400}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif font-semibold text-lg text-ink mb-1 group-hover:text-forest transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-neutral-600 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                      <span
                        className="text-gold-deep text-lg flex-shrink-0 transition-transform group-hover:translate-x-1"
                        aria-hidden
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Toolkit Documents ──────────────────── */}
      <section className="py-20 md:py-24 bg-paper">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="section-label mb-3">Documents</p>
              <h2 className="font-serif font-semibold text-ink">
                Toolkit documents &amp; downloads
              </h2>
              <div className="section-accent mt-4" />
            </div>
            <Link
              href="/resources"
              className="plain-link text-sm font-semibold text-forest hover:text-forest-deep inline-flex items-center gap-1.5"
            >
              View all documents <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/resources/downloads"
              className="plain-link sector-card rounded p-6 md:p-8 group no-underline text-inherit"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-forest-soft flex items-center justify-center flex-shrink-0 text-forest">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg text-ink mb-1 group-hover:text-forest transition-colors">
                    Toolkit &amp; Response Plans
                  </h3>
                  <p className="text-sm text-neutral-600 leading-snug">
                    Core planning documents, templates and municipal response
                    plans.
                  </p>
                </div>
              </div>
            </Link>
            <Link
              href="/resources/maps"
              className="plain-link sector-card rounded p-6 md:p-8 group no-underline text-inherit"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-gold-soft flex items-center justify-center flex-shrink-0 text-gold-deep">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg text-ink mb-1 group-hover:text-forest transition-colors">
                    Climate Maps &amp; Indicators
                  </h3>
                  <p className="text-sm text-neutral-600 leading-snug">
                    Exposure, sensitivity and adaptive-capacity data by sector
                    and district.
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Response Plans + Indicators ────────── */}
      <section className="py-20 md:py-24 bg-cream">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Municipal Response Plans */}
            <div>
              <p className="section-label mb-3">Response plans</p>
              <h2 className="font-serif font-semibold text-ink text-3xl mb-3">
                Municipal Climate Change Response Plans
              </h2>
              <div className="section-accent mb-5" />
              <p className="text-sm leading-relaxed text-neutral-600 mb-6">
                Climate change response plans have been developed for each
                participating district and local municipality and are available
                for download from the shared resource library.
              </p>
              <Link href="/municipalities" className="btn-outline">
                Browse municipalities
              </Link>
            </div>

            {/* Priority Indicators */}
            <div>
              <p className="section-label mb-3">Priority indicators</p>
              <h2 className="font-serif font-semibold text-ink text-3xl mb-3">
                District Priority Indicators
              </h2>
              <div className="section-accent mb-5" />
              <p className="text-sm leading-relaxed text-neutral-600 mb-6">
                The LGCCSP has identified priority climate-change indicators for
                South African district municipalities — covering exposure,
                sensitivity and adaptive capacity across all major sectors.
              </p>
              <Link href="/sectors" className="btn-outline">
                Explore by sector
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Program Objectives ─────────────────── */}
      <section className="py-20 md:py-24 bg-paper">
        <div className="container-page">
          <div className="max-w-2xl mb-12">
            <p className="section-label mb-3">Programme goals</p>
            <h2 className="font-serif font-semibold text-ink mb-4">
              Programme objectives
            </h2>
            <div className="section-accent mb-6" />
            <p className="text-base leading-relaxed text-neutral-600">
              The LGCCSP assists district and local governments in responding
              to climate change by helping officials identify and respond to
              local-level risks and opportunities.
            </p>
          </div>

          <ol className="space-y-0">
            {[
              {
                num: "01",
                title: "Assess the Municipal Landscape",
                desc: "Engage municipalities to understand the status of relevant structures, capacity, and the general climate-change status quo. A key step is identifying relevant stakeholders and the state of local \"climate change champions.\"",
              },
              {
                num: "02",
                title: "District Municipal Engagements",
                desc: "Conduct initial engagements to determine vulnerabilities using existing DFFE tools; assess sector plans; and use sector-specific inputs to draft response plans integrated into Integrated Development Plans (IDPs).",
              },
              {
                num: "03",
                title: "Capacity Building & Knowledge Transfer",
                desc: "Runs throughout the programme. A core design component to ensure municipal officials take ownership of their climate-change plans for long-term implementation at local and district level.",
              },
            ].map((obj) => (
              <li
                key={obj.num}
                className="grid grid-cols-[auto_1fr] gap-6 md:gap-10 py-8 border-t-2 border-line first:border-t-0"
              >
                <span className="font-serif font-semibold text-4xl md:text-5xl text-gold-deep leading-none tabular-nums">
                  {obj.num}
                </span>
                <div>
                  <h3 className="font-serif font-semibold text-xl text-ink mb-3">
                    {obj.title}
                  </h3>
                  <p className="text-base leading-relaxed text-neutral-600 max-w-2xl">
                    {obj.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────── */}
      <section
        className="relative py-16 md:py-20 overflow-hidden isolate"
        style={{
          backgroundColor: "var(--clr-forest-deep)",
        }}
      >
        <div
          className="absolute inset-0 -z-10 opacity-35"
          style={{
            backgroundImage: "url('/images/cta-background.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.24 0.08 150 / 0.75), oklch(0.24 0.08 150 / 0.88))",
          }}
          aria-hidden
        />
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif font-semibold text-white text-3xl mb-3">
                Ready to get started?
              </h2>
              <p className="text-base text-white/80 max-w-xl leading-relaxed">
                Explore the toolkit and begin integrating climate-change
                considerations into your municipal planning processes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Link href="/sectors" className="btn-primary">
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
