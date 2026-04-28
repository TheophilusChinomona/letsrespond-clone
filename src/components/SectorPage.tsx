import Link from "next/link";
import { ReactNode } from "react";

interface SectorPageProps {
  title: string;
  color: string;
  overview: ReactNode;
  impacts: string[];
  exposureTable: { indicator: string; description: string }[];
  responses: { role: string; items: string[] }[];
  maps: { name: string; href: string }[];
}

export default function SectorPage({
  title,
  color,
  overview,
  impacts,
  exposureTable,
  responses,
  maps,
}: SectorPageProps) {
  return (
    <div>
      {/* ── Hero ───────────────────────────────── */}
      <section
        className="hero-section hero-section--home"
        style={{
          background: `linear-gradient(180deg, var(--clr-cream) 0%, var(--clr-cream-deep) 100%)`,
          borderBottom: "1px solid var(--clr-neutral-200)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label mb-4" style={{ color: "var(--clr-olive-light)" }}>
              Sector assessment
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ color: "var(--clr-forest)" }}>
              {title}
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "var(--clr-neutral-700)" }}>
              Climate change vulnerability assessment for the {title.toLowerCase()} sector.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/resources" className="btn-primary">
                View Resources
              </Link>
              <Link href="/climate-change" className="btn-secondary">
                Back to Overview
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Overview ───────────────────────────── */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose">
            <p className="section-label mb-3">Sector overview</p>
            <h2 className="font-serif font-bold text-3xl mb-2">Overview</h2>
            <div className="section-accent mb-6" />
            <div className="prose-body text-base leading-relaxed" style={{ color: "var(--clr-neutral-600)" }}>
              {overview}
            </div>
          </div>
        </div>
      </section>

      {/* ── Key Climate Impacts ────────────────── */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-neutral-50)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="section-label mb-3">Impacts</p>
          <h2 className="font-serif font-bold text-3xl mb-2">
            Key Climate Change Impacts
          </h2>
          <div className="section-accent mb-8" />

          {/* Asymmetric two-column list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-0">
            {impacts.map((impact, i) => (
              <div
                key={i}
                className="flex gap-4 items-start py-4 border-b"
                style={{ borderColor: "var(--clr-neutral-200)" }}
              >
                <span
                  className="w-7 h-7 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: color }}
                >
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed" style={{ color: "var(--clr-neutral-700)" }}>
                  {impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vulnerability Assessment ───────────── */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="section-label mb-3">Framework</p>
          <h2 className="font-serif font-bold text-3xl mb-2">
            Vulnerability Assessment Framework
          </h2>
          <div className="section-accent mb-10" />

          <div className="max-w-3xl">
            {/* Steps as editorial timeline */}
            <div className="space-y-0">
              {/* Step 1 */}
              <div
                className="flex gap-5 items-start py-6 border-t"
                style={{ borderColor: "var(--clr-neutral-200)" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: color }}
                >
                  1
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-1" style={{ color: "var(--clr-neutral-800)" }}>
                    Development of Indicators
                  </h3>
                  <p className="text-sm" style={{ color: "var(--clr-neutral-600)" }}>
                    Identify sector-specific climate change indicators relevant
                    to your municipality.
                  </p>
                </div>
              </div>

              {/* Step 2 — with table */}
              <div
                className="py-6 border-t"
                style={{ borderColor: "var(--clr-neutral-200)" }}
              >
                <div className="flex gap-5 items-start mb-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ backgroundColor: color }}
                  >
                    2
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-lg mb-1" style={{ color: "var(--clr-neutral-800)" }}>
                      Assess Exposure
                    </h3>
                    <p className="text-sm" style={{ color: "var(--clr-neutral-600)" }}>
                      Determine if a specific climate impact is relevant to your
                      area (Yes/No).
                    </p>
                  </div>
                </div>
<div className="ml-13 overflow-x-auto">
                   <table className="data-table" aria-label={`Exposure indicators for ${title}`}>
                     <thead>
                       <tr>
                         <th>Indicator</th>
                         <th>Description &amp; Key Projection</th>
                       </tr>
                     </thead>
                     <tbody>
                       {exposureTable.map((row, i) => (
                         <tr key={i}>
                           <td className="font-semibold text-sm">{row.indicator}</td>
                           <td className="text-sm">{row.description}</td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                  <p
                    className="text-xs mt-3 italic"
                    style={{ color: "var(--clr-neutral-500)" }}
                  >
                    Action: Record &quot;Yes&quot; answers for relevant indicators.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div
                className="flex gap-5 items-start py-6 border-t"
                style={{ borderColor: "var(--clr-neutral-200)" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: color }}
                >
                  3
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-1" style={{ color: "var(--clr-neutral-800)" }}>
                    Assess Sensitivity
                  </h3>
                  <p className="text-sm mb-2" style={{ color: "var(--clr-neutral-600)" }}>
                    If exposed, rate the significance of the impact (High,
                    Medium, Low) based on its importance to the local economy
                    and livelihoods.
                  </p>
                  <p className="text-xs italic" style={{ color: "var(--clr-neutral-500)" }}>
                    Action: Record indicators scored as Medium or High
                    sensitivity.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div
                className="flex gap-5 items-start py-6 border-t"
                style={{ borderColor: "var(--clr-neutral-200)" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: color }}
                >
                  4
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-1" style={{ color: "var(--clr-neutral-800)" }}>
                    Assess Adaptive Capacity
                  </h3>
                  <p className="text-sm mb-2" style={{ color: "var(--clr-neutral-600)" }}>
                    Evaluate the ability to adjust to the climate impact (High,
                    Medium, Low) based on existing policies, resources, and
                    social capital.
                  </p>
                  <p className="text-xs italic" style={{ color: "var(--clr-neutral-500)" }}>
                    Action: Record indicators scored as Low or Medium adaptive
                    capacity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Key Responses — Asymmetric layout ──── */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-neutral-50)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="section-label mb-3">Adaptation</p>
          <h2 className="font-serif font-bold text-3xl mb-2">
            Key Responses &amp; Roles
          </h2>
          <div className="section-accent mb-8" />

          <div className="space-y-6">
            {responses.map((response, i) => (
              <div
                key={i}
                className="bg-white border border-neutral-200 p-5 md:p-6"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-1 h-full min-h-[3rem] rounded-full flex-shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <div className="flex-1">
                    <h3
                      className="font-serif font-semibold text-base mb-3"
                      style={{ color: "var(--clr-neutral-800)" }}
                    >
                      {response.role}
                    </h3>
                    <ul className="space-y-2">
                      {response.items.map((item, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2 text-sm"
                          style={{ color: "var(--clr-neutral-600)" }}
                        >
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: color }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reference Maps — Simple list ────────── */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--clr-cream)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="section-label mb-3">Downloads</p>
          <h2 className="font-serif font-bold text-3xl mb-2">
            Reference Maps
          </h2>
          <div className="section-accent mb-8" />

          <ul className="space-y-0">
            {maps.map((map, i) => (
              <li
                key={i}
                className="flex items-center gap-3 py-3 border-b"
                style={{ borderColor: "var(--clr-neutral-200)" }}
              >
                 <svg
                   className="w-4 h-4 flex-shrink-0"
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
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
                <Link
                  href={map.href}
                  className="text-sm font-semibold"
                  style={{ color: "var(--clr-forest-light)" }}
                >
                  {map.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Back to sectors ─────────────────────── */}
      <section className="py-8" style={{ backgroundColor: "var(--clr-neutral-50)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <Link
            href="/sectors"
            className="text-sm font-semibold"
            style={{ color: "var(--clr-forest-light)" }}
          >
            ← Back to all sectors
          </Link>
        </div>
      </section>
    </div>
  );
}
