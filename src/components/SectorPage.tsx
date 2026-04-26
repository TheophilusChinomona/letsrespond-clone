import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

interface SectorPageProps {
  title: string;
  color: string;
  image?: string;
  overview: ReactNode;
  impacts: string[];
  exposureTable: { indicator: string; description: string }[];
  responses: { role: string; items: string[] }[];
  maps: { name: string; href: string }[];
}

export default function SectorPage({
  title,
  color,
  image,
  overview,
  impacts,
  exposureTable,
  responses,
  maps,
}: SectorPageProps) {
  const heroStyle: React.CSSProperties = image
    ? ({ ["--hero-image" as string]: `url('${image}')` } as React.CSSProperties)
    : {};

  return (
    <div>
      {/* ── Hero ───────────────────────────────── */}
      <section className="hero-section hero-sector" style={heroStyle}>
        <div className="container-page relative">
          <div className="max-w-2xl">
            <p className="section-label text-gold mb-4">Sector assessment</p>
            <h1 className="font-serif font-semibold text-white mb-4 leading-[1.08]">
              {title}
            </h1>
            <p className="text-lg text-white/85 max-w-xl leading-relaxed">
              Climate-change vulnerability assessment for the{" "}
              {title.toLowerCase()} sector in South Africa.
            </p>
          </div>
        </div>
      </section>

      {/* ── Overview ───────────────────────────── */}
      <section className="py-20 md:py-24 bg-paper">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="section-label mb-3">Sector overview</p>
              <h2 className="font-serif font-semibold text-ink mb-4">
                Overview
              </h2>
              <div className="section-accent mb-6" />
              <div className="prose-body text-base leading-relaxed text-neutral-700">
                {overview}
              </div>
            </div>
            {image && (
              <div className="lg:col-span-5">
                <div className="img-frame aspect-[4/3] rounded">
                  <Image
                    src={image}
                    alt={`${title} sector in South Africa`}
                    width={1400}
                    height={788}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="mt-3 h-1 w-16"
                  style={{ backgroundColor: color }}
                  aria-hidden
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Key Climate Impacts ────────────────── */}
      <section className="py-20 md:py-24 bg-cream">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <p className="section-label mb-3">Impacts</p>
            <h2 className="font-serif font-semibold text-ink mb-3">
              Key climate-change impacts
            </h2>
            <div className="section-accent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-0">
            {impacts.map((impact, i) => (
              <div
                key={i}
                className="flex gap-4 items-start py-4 border-b border-line"
              >
                <span
                  className="w-8 h-8 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5 tabular-nums"
                  style={{ backgroundColor: color }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed text-neutral-700">
                  {impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vulnerability Assessment ───────────── */}
      <section className="py-20 md:py-24 bg-paper">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <p className="section-label mb-3">Framework</p>
            <h2 className="font-serif font-semibold text-ink mb-3">
              Vulnerability assessment framework
            </h2>
            <div className="section-accent" />
          </div>

          <div className="max-w-4xl">
            {/* 4-step timeline */}
            <ol className="space-y-0">
              {[
                {
                  num: 1,
                  title: "Develop indicators",
                  desc: "Identify sector-specific climate-change indicators relevant to your municipality.",
                },
                {
                  num: 2,
                  title: "Assess exposure",
                  desc: "Determine whether each climate impact is relevant to your area (Yes / No).",
                },
                {
                  num: 3,
                  title: "Assess sensitivity",
                  desc: "Rate the significance of each relevant impact (High / Medium / Low) based on its importance to the local economy and livelihoods.",
                  note: "Record indicators scored as Medium or High sensitivity.",
                },
                {
                  num: 4,
                  title: "Assess adaptive capacity",
                  desc: "Evaluate the ability to adjust to each impact (High / Medium / Low) based on existing policies, resources and social capital.",
                  note: "Record indicators scored as Low or Medium adaptive capacity.",
                },
              ].map((step) => (
                <li
                  key={step.num}
                  className="grid grid-cols-[auto_1fr] gap-5 items-start py-6 border-t border-line"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-base font-bold flex-shrink-0 tabular-nums"
                    style={{ backgroundColor: color }}
                  >
                    {step.num}
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-lg text-ink mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {step.desc}
                    </p>
                    {step.note && (
                      <p className="text-xs italic text-neutral-500 mt-2">
                        Action: {step.note}
                      </p>
                    )}
                    {step.num === 2 && (
                      <div className="mt-5 overflow-x-auto rounded border border-line">
                        <table className="data-table">
                          <thead>
                            <tr>
                              <th>Indicator</th>
                              <th>Description &amp; key projection</th>
                            </tr>
                          </thead>
                          <tbody>
                            {exposureTable.map((row, i) => (
                              <tr key={i}>
                                <td className="font-semibold text-sm text-ink">
                                  {row.indicator}
                                </td>
                                <td className="text-sm text-neutral-700">
                                  {row.description}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Key Responses ───────────────────────── */}
      <section className="py-20 md:py-24 bg-cream">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <p className="section-label mb-3">Adaptation</p>
            <h2 className="font-serif font-semibold text-ink mb-3">
              Key responses &amp; roles
            </h2>
            <div className="section-accent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {responses.map((response, i) => (
              <div
                key={i}
                className="bg-paper border border-line rounded p-6"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="w-1 self-stretch rounded-full flex-shrink-0"
                    style={{ backgroundColor: color }}
                    aria-hidden
                  />
                  <div className="flex-1">
                    <h3 className="font-serif font-semibold text-base text-ink mb-3">
                      {response.role}
                    </h3>
                    <ul className="space-y-2">
                      {response.items.map((item, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2.5 text-sm text-neutral-700 leading-snug"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: color }}
                            aria-hidden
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

      {/* ── Reference Maps ─────────────────────── */}
      <section className="py-20 md:py-24 bg-paper">
        <div className="container-page">
          <div className="max-w-2xl mb-8">
            <p className="section-label mb-3">Downloads</p>
            <h2 className="font-serif font-semibold text-ink mb-3">
              Reference maps
            </h2>
            <div className="section-accent" />
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {maps.map((map) => (
              <li key={map.href}>
                <Link
                  href={map.href}
                  className="plain-link group flex items-center gap-4 py-4 text-inherit no-underline"
                >
                  <span
                    className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}22`, color }}
                  >
                    <svg
                      className="w-4 h-4"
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
                  </span>
                  <span className="text-sm font-semibold text-ink group-hover:text-forest transition-colors">
                    {map.name}
                  </span>
                  <span
                    className="ml-auto text-gold-deep transition-transform group-hover:translate-x-1"
                    aria-hidden
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Back to sectors ─────────────────────── */}
      <section className="py-10 bg-cream">
        <div className="container-page">
          <Link
            href="/sectors"
            className="plain-link text-sm font-semibold text-forest hover:text-forest-deep inline-flex items-center gap-1.5"
          >
            <span aria-hidden>←</span> Back to all sectors
          </Link>
        </div>
      </section>
    </div>
  );
}
