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
      {/* Hero */}
      <section className="hero-section" style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            {title}
          </h1>
          <p className="text-lg text-gray-100 max-w-3xl mx-auto">
            Climate change vulnerability assessment for the {title.toLowerCase()} sector.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Overview
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            {overview}
          </div>
        </div>
      </section>

      {/* Key Climate Impacts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Key Climate Change Impacts
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <ul className="space-y-3">
              {impacts.map((impact, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5" style={{ backgroundColor: color }}>
                    {i + 1}
                  </span>
                  <span className="text-gray-700">{impact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Vulnerability Assessment */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Vulnerability Assessment Framework
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>

          {/* Step 1 */}
          <div className="max-w-5xl mx-auto mb-12">
            <div className="feature-card p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: color }}>1</div>
                <h3 className="font-heading font-bold text-xl text-dark-gray">Development of Indicators</h3>
              </div>
              <p className="text-gray-600">Identify sector-specific climate change indicators relevant to your municipality.</p>
            </div>

            {/* Step 2 - Exposure */}
            <div className="feature-card p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: color }}>2</div>
                <h3 className="font-heading font-bold text-xl text-dark-gray">Assess Exposure</h3>
              </div>
              <p className="text-gray-600 mb-4">Determine if a specific climate impact is relevant to your area (Yes/No).</p>
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Indicator</th>
                      <th>Description & Key Projection</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exposureTable.map((row, i) => (
                      <tr key={i}>
                        <td className="font-semibold">{row.indicator}</td>
                        <td>{row.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-gray-500 text-sm mt-4 italic">Action: Record &quot;Yes&quot; answers for relevant indicators.</p>
            </div>

            {/* Step 3 - Sensitivity */}
            <div className="feature-card p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: color }}>3</div>
                <h3 className="font-heading font-bold text-xl text-dark-gray">Assess Sensitivity</h3>
              </div>
              <p className="text-gray-600 mb-4">If exposed, rate the significance of the impact (High, Medium, Low) based on its importance to the local economy and livelihoods.</p>
              <p className="text-gray-500 text-sm italic">Action: Record indicators scored as Medium or High sensitivity.</p>
            </div>

            {/* Step 4 - Adaptive Capacity */}
            <div className="feature-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: color }}>4</div>
                <h3 className="font-heading font-bold text-xl text-dark-gray">Assess Adaptive Capacity</h3>
              </div>
              <p className="text-gray-600 mb-4">Evaluate the ability to adjust to the climate impact (High, Medium, Low) based on existing policies, resources, and social capital.</p>
              <p className="text-gray-500 text-sm italic">Action: Record indicators scored as Low or Medium adaptive capacity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Responses */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Key Responses & Roles for Adaptation
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {responses.map((response, i) => (
                <div key={i} className="feature-card p-6">
                  <h3 className="font-heading font-bold text-lg text-dark-gray mb-4 pb-2 border-b-2" style={{ borderColor: color }}>
                    {response.role}
                  </h3>
                  <ul className="space-y-2">
                    {response.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-gray-600 text-sm">
                        <span className="text-green mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reference Maps */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="font-heading font-bold text-3xl text-dark-gray mb-2">
              Reference Maps
            </h2>
            <div className="section-title-underline mx-auto"></div>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="feature-card p-6">
              <ul className="space-y-3">
                {maps.map((map, i) => (
                  <li key={i}>
                    <Link href={map.href} className="text-orange hover:underline font-semibold">
                      {map.name} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Back to sectors */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Link href="/sectors" className="btn-orange">
            ← Back to All Sectors
          </Link>
        </div>
      </section>
    </div>
  );
}
