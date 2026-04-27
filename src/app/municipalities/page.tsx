import Link from 'next/link';
import dynamic from 'next/dynamic';

// Dynamically import MapViewer with SSR disabled to avoid window errors
const MapViewer = dynamic(() => import('@/components/Map/MapViewer'), {
  ssr: false,
  loading: () => (
    <div className="map-placeholder rounded flex items-center justify-center" style={{ minHeight: '600px' }}>
      <div className="text-center">
        <svg className="w-20 h-20 mx-auto mb-4" style={{ color: 'var(--clr-neutral-300)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
        <p className="font-semibold text-lg" style={{ color: 'var(--clr-neutral-500)' }}>Loading Municipalities Map...</p>
      </div>
    </div>
  ),
});

export const metadata = {
  title: 'Participating Municipalities — Lets Respond Toolkit',
  description: 'Explore the interactive map of participating district municipalities and access climate change resources for each area in South Africa.',
};

export default function Municipalities() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-section hero-section--home">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label mb-4" style={{ color: 'var(--clr-olive-light)' }}>
              Geography
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ color: 'var(--clr-forest)' }}>
              Participating Municipalities
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: 'var(--clr-neutral-700)' }}>
              Use the interactive map below to learn more about a particular
              district.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/resources" className="btn-primary">
                Access Resources
              </Link>
              <Link href="/climate-change" className="btn-secondary">
                Learn About Climate Change
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rotate message */}
      <div className="rotate-message">
        Please rotate your device to landscape mode when interacting with the
        map below.
      </div>

      {/* Map Section */}
      <section className="py-16 md:py-20" style={{ backgroundColor: 'var(--clr-cream)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-prose mb-8">
            <p className="section-label mb-3">Interactive</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              Interactive Map
            </h2>
            <div className="section-accent mb-4" />
            <p className="text-sm" style={{ color: 'var(--clr-neutral-600)' }}>
              Click on a district municipality on the map below to learn more
              about climate change initiatives and resources in that area.
            </p>
          </div>

          {/* Map Viewer */}
          <MapViewer
            dataUrl="/data/geo/districts.geojson"
            center={[-30.5595, 22.9375]}
            zoom={5}
            style={{ height: '600px', width: '100%' }}
          />

          {/* Municipality info — horizontal list, not card grid */}
          <div className="mt-12 space-y-0">
            {[
              {
                title: 'District Municipalities',
                desc: 'The program covers multiple district municipalities across South Africa, each with tailored climate change response plans.',
              },
              {
                title: 'Climate Resources',
                desc: 'Each municipality has access to specific climate change data, vulnerability assessments, and adaptation strategies.',
              },
              {
                title: 'Response Plans',
                desc: 'Download climate change response plans developed specifically for participating municipalities.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex gap-4 items-start py-5 border-t"
                style={{ borderColor: 'var(--clr-neutral-200)' }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                  style={{ backgroundColor: 'var(--clr-forest-light)' }}
                />
                <div>
                  <h3
                    className="font-serif font-semibold text-base mb-0.5"
                    style={{ color: 'var(--clr-neutral-800)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm"
                    style={{ color: 'var(--clr-neutral-500)' }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
