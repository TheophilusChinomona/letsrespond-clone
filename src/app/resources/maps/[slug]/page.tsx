import Link from 'next/link';
import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import { getMapBySlug, getAllMaps } from '@/data/mapCatalog';

// Dynamically import MapViewer with SSR disabled to avoid window errors
const MapViewer = dynamic(() => import('@/components/Map/MapViewer'), {
  ssr: false,
  loading: () => (
    <div className="map-placeholder rounded flex items-center justify-center" style={{ height: '600px', width: '100%' }}>
      <div className="text-center">
        <svg className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--clr-neutral-300)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
        <p className="font-semibold text-lg" style={{ color: 'var(--clr-neutral-500)' }}>Loading Map...</p>
      </div>
    </div>
  ),
});

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  const maps = getAllMaps();
  return maps.map((map) => ({
    slug: map.slug,
  }));
}

export function generateMetadata({ params }: PageProps) {
  const map = getMapBySlug(params.slug);
  
  if (!map) {
    return {
      title: 'Map Not Found — Lets Respond Toolkit',
    };
  }

  return {
    title: `${map.name} — Maps — Lets Respond Toolkit`,
    description: map.metadata.description,
  };
}

export default function MapDetailPage({ params }: PageProps) {
  const map = getMapBySlug(params.slug);

  if (!map) {
    notFound();
  }

  return (
    <div>
      {/* Hero */}
      <section className="hero-section hero-section--home">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="section-label mb-4" style={{ color: 'var(--clr-olive-light)' }}>
              {map.metadata.category}
            </p>
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ color: 'var(--clr-forest)' }}>
              {map.name}
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: 'var(--clr-neutral-700)' }}>
              {map.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/resources/maps" className="btn-secondary">
                All Maps
              </Link>
              <Link href="/resources" className="btn-secondary">
                Resources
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
            <p className="section-label mb-3">Interactive Map</p>
            <h2 className="font-serif font-bold text-3xl mb-2">
              View Map
            </h2>
            <div className="section-accent mb-4" />
            <p className="text-sm" style={{ color: 'var(--clr-neutral-600)' }}>
              Explore {map.name} across South Africa. Click on areas for details.
            </p>
          </div>

          <MapViewer
            dataUrl={map.dataFile}
            style={{ height: '600px', width: '100%' }}
          />

          {/* Map Info */}
          <div className="mt-8 max-w-prose">
            <div className="bg-white p-6 border" style={{ borderColor: 'var(--clr-neutral-200)' }}>
              <h3 className="font-serif font-semibold text-lg mb-3" style={{ color: 'var(--clr-neutral-800)' }}>
                About this map
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--clr-neutral-600)' }}>
                {map.metadata.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p style={{ color: 'var(--clr-neutral-500)' }}>
                    <strong>Data Source:</strong>{' '}
                    <span style={{ color: 'var(--clr-neutral-700)' }}>{map.metadata.dataSource}</span>
                  </p>
                </div>
                <div>
                  <p style={{ color: 'var(--clr-neutral-500)' }}>
                    <strong>Last Updated:</strong>{' '}
                    <span style={{ color: 'var(--clr-neutral-700)' }}>{map.metadata.lastUpdated}</span>
                  </p>
                </div>
                <div>
                  <p style={{ color: 'var(--clr-neutral-500)' }}>
                    <strong>License:</strong>{' '}
                    <span style={{ color: 'var(--clr-neutral-700)' }}>{map.metadata.license}</span>
                  </p>
                </div>
                <div>
                  <p style={{ color: 'var(--clr-neutral-500)' }}>
                    <strong>Data Access:</strong>{' '}
                    <a
                      href={map.metadata.dataUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold"
                      style={{ color: 'var(--clr-forest-light)' }}
                    >
                      Source Website →
                    </a>
                  </p>
                </div>
              </div>
              {map.metadata.attribution && (
                <p className="text-xs mt-4 pt-4 border-t" style={{ borderColor: 'var(--clr-neutral-200)', color: 'var(--clr-neutral-500)' }}>
                  <strong>Attribution:</strong> {map.metadata.attribution}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Back */}
      <section className="py-8" style={{ backgroundColor: 'var(--clr-cream)' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <Link
            href="/resources/maps"
            className="text-sm font-semibold"
            style={{ color: 'var(--clr-forest-light)' }}
          >
            ← Back to all Maps
          </Link>
        </div>
      </section>
    </div>
  );
}

