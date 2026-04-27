'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default marker icon paths for SSR/static export
if (typeof window !== 'undefined') {
  const DefaultIcon = L.icon({
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
  L.Marker.prototype.options.icon = DefaultIcon;
}

interface MapViewerProps {
  geoJsonData?: GeoJSON.GeoJsonObject;
  dataUrl?: string;
  center?: [number, number];
  zoom?: number;
  style?: React.CSSProperties;
  attribution?: string;
  onFeatureClick?: (feature: GeoJSON.Feature, layer: L.Layer) => void;
}

function MapController({ center, zoom }: { center?: [number, number]; zoom?: number }) {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.setView(center, zoom || map.getZoom());
    }
  }, [center, zoom, map]);
  
  return null;
}

export default function MapViewer({
  geoJsonData,
  dataUrl,
  center = [-30.5595, 22.9375],
  zoom = 6,
  style = { height: '600px', width: '100%' },
  onFeatureClick,
}: MapViewerProps) {
  const [isClient, setIsClient] = useState(false);
  const [data, setData] = useState<GeoJSON.GeoJsonObject | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (geoJsonData) {
      setData(geoJsonData);
      return;
    }

    if (dataUrl) {
      fetch(dataUrl)
        .then((res) => {
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }
          return res.json();
        })
        .then((json) => {
          setData(json);
        })
        .catch((err) => {
          console.error('Failed to fetch GeoJSON:', err);
          setError(err.message);
        });
    }
  }, [geoJsonData, dataUrl]);

  if (!isClient) {
    return (
      <div
        className="map-placeholder rounded flex items-center justify-center"
        style={style}
      >
        <div className="text-center">
          <svg
            className="w-16 h-16 mx-auto mb-4"
            style={{ color: 'var(--clr-neutral-300)' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
            />
          </svg>
          <p className="font-semibold text-lg" style={{ color: 'var(--clr-neutral-500)' }}>
            Loading Map...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="map-placeholder rounded flex items-center justify-center"
        style={style}
      >
        <div className="text-center p-4">
          <p className="font-semibold text-lg text-red-600 mb-2">Unable to load map data</p>
          <p className="text-sm text-neutral-500">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="map-container">
      <MapContainer
        center={center}
        zoom={zoom}
        style={style}
        scrollWheelZoom={true}
        attributionControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://www.openmaptiles.org/">OpenMapTiles</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={center} zoom={zoom} />
        {data && (
          <GeoJSON
            data={data}
            style={() => ({
              fillColor: '#4ade80',
              weight: 2,
              opacity: 1,
              color: 'white',
              dashArray: '3',
              fillOpacity: 0.5,
            })}
            onEachFeature={(feature, layer) => {
              if (onFeatureClick) {
                layer.on('click', () => onFeatureClick(feature, layer));
              }
              
              const properties = feature.properties;
              if (properties) {
                const popupContent = Object.entries(properties)
                  .filter(([key]) => !key.startsWith('_'))
                  .map(([key, value]) => `<strong>${key}:</strong> ${value}`)
                  .join('<br>');
                layer.bindPopup(popupContent);
              }
            }}
          />
        )}
      </MapContainer>
    </div>
  );
}
