import Link from "next/link";

export const metadata = {
  title: "Resources — Lets Respond Toolkit",
  description: "A range of resources available to assist local government in developing Climate Change Response Plans for South African municipalities.",
};

const resources = [
  {
    name: "Maps",
    href: "/resources/maps",
    color: "var(--clr-teal)",
    icon: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7",
    description:
      "Climate change maps covering agriculture, coastal, biodiversity, water, and health sectors.",
  },
  {
    name: "Stakeholder Engagement Tool",
    href: "/resources/stakeholder-engagement-tool",
    color: "var(--clr-forest-light)",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    description:
      "Tools and guidelines for effective stakeholder consultation in developing climate change response plans.",
  },
  {
    name: "Downloads",
    href: "/resources/downloads",
    color: "var(--clr-amber-deep)",
    icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
    description:
      "Response plan templates, presentations, and other downloadable resources.",
  },
  {
    name: "Greenhouse Gas Inventory Tool",
    href: "/resources/ghg-inventory-tool",
    color: "var(--clr-olive)",
    icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
    description:
      "Tools for calculating municipal greenhouse gas emissions inventories.",
  },
  {
    name: "Vulnerability Assessment Tool",
    href: "/resources/vulnerability-assessment-tool",
    color: "var(--clr-forest-muted)",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    description:
      "Step-by-step process for conducting Climate Change Vulnerability Assessments.",
  },
  {
    name: "Climate Finance Manual",
    href: "https://letsrespondtoolkit.org/wp-content/uploads/2021/09/Municipal-climate-finance-training-guideline.pdf",
    color: "var(--clr-teal-muted)",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    description:
      "Guidelines for accessing climate finance at the municipal level.",
  },
];

export default function Resources() {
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
              Resources
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--clr-neutral-600)" }}>
              A range of resources available to assist local government in
              developing Climate Change Response Plans.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/climate-change" className="btn-primary">
                Learn About Climate Change
              </Link>
              <Link href="/sectors" className="btn-secondary">
                Explore Sectors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Resources — stacked list, not card grid */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="section-label mb-3">Available resources</p>
          <h2 className="font-serif font-bold text-3xl mb-2">
            Toolkit resources
          </h2>
          <div className="section-accent mb-8" />

          <div className="space-y-0">
            {resources.map((resource) => (
              <Link
                key={resource.href}
                href={resource.href}
                className="flex items-start gap-4 md:gap-5 py-5 border-b group transition-colors hover:bg-neutral-50 -mx-4 px-4"
                style={{ borderColor: "var(--clr-neutral-200)" }}
                {...(resource.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <div
                  className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: resource.color }}
                >
                   <svg
                     className="w-4 h-4 text-white"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                     aria-hidden="true"
                   >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d={resource.icon}
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3
                    className="font-serif font-semibold text-base mb-0.5 group-hover:underline"
                    style={{ color: "var(--clr-neutral-800)" }}
                  >
                    {resource.name}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--clr-neutral-500)" }}>
                    {resource.description}
                  </p>
                </div>
                <span
                  className="text-xs font-semibold flex-shrink-0 mt-1"
                  style={{ color: "var(--clr-forest-light)" }}
                >
                  {resource.href.startsWith("http") ? "PDF →" : "→"}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
