'use client';

import { useEffect, useMemo, useCallback, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, useMapEvents, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Station } from '@/hooks/use-gasolineras';

// Fix for default marker icons in Leaflet with bundlers
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: () => string })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface GasStationMapProps {
  stations: Station[];
  activeStationId: string | null;
  onStationClick: (stationId: string) => void;
  onViewportChange?: () => void;
  stats: { min: number | null; max: number | null } | null;
  selectedFuelLabel: string;
}

const SPAIN_BOUNDS: L.LatLngBoundsExpression = [
  [27.5, -18.8],
  [44.5, 5.5],
];

function getPriceColor(price: number, min: number | null, max: number | null): string {
  if (min === null || max === null) return '#f59e0b';
  const span = Math.max(max - min, 0.001);
  const ratio = (price - min) / span;
  if (ratio <= 0.15) return '#10b981'; // Verde - barato
  if (ratio >= 0.85) return '#ef4444'; // Rojo - caro
  return '#f59e0b'; // Naranja - medio
}

function formatPrice(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(value) + '/l';
}

// Component to handle map events
function MapEvents({ onViewportChange }: { onViewportChange?: () => void }) {
  useMapEvents({
    moveend: () => {
      onViewportChange?.();
    },
    zoomend: () => {
      onViewportChange?.();
    },
  });
  return null;
}

// Component to handle fly to station
function FlyToStation({ station }: { station: Station | null }) {
  const map = useMap();

  useEffect(() => {
    if (station) {
      map.flyTo([station.lat, station.lng], Math.max(map.getZoom(), 14), {
        duration: 0.6,
      });
    }
  }, [station, map]);

  return null;
}

// Component to handle user location
function UserLocation() {
  const map = useMap();
  const [locationFound, setLocationFound] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation || locationFound) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // Add a marker for user location
        L.circleMarker([latitude, longitude], {
          radius: 8,
          color: '#3b82f6',
          weight: 3,
          opacity: 1,
          fillColor: '#3b82f6',
          fillOpacity: 0.3,
        })
          .bindPopup('<div class="font-semibold text-blue-600">Tu ubicación</div>')
          .addTo(map);
        setLocationFound(true);
      },
      () => {
        // Silently fail if location not available
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, [map, locationFound]);

  return null;
}

// Custom popup content
function PopupContent({ station, selectedFuelLabel }: { station: Station; selectedFuelLabel: string }) {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${station.lat},${station.lng}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`;

  return (
    <div className="min-w-[260px]">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-bold text-base text-gray-900">{station.brand}</h3>
        <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-600">
          {station.town || station.municipality}
        </span>
      </div>

      <div className="text-sm text-gray-500 mb-2">{selectedFuelLabel}</div>

      <div className="text-2xl font-bold text-emerald-600 mb-3">
        {formatPrice(station.price)}
      </div>

      <div className="text-sm space-y-1.5 text-gray-700">
        <p><span className="font-medium">Dirección:</span> {station.address}</p>
        <p><span className="font-medium">Municipio:</span> {station.municipality} · {station.province}</p>
        <p><span className="font-medium">Horario:</span> {station.schedule}</p>
        <p><span className="font-medium">Última actualización:</span> {station.dataDate}</p>
      </div>

      <div className="flex gap-2 mt-4 pt-3 border-t border-gray-200">
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
        >
          <ExternalLink className="h-4 w-4" />
          Ver mapa
        </a>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm font-medium text-white transition-colors"
        >
          <Navigation className="h-4 w-4" />
          Cómo llegar
        </a>
      </div>
    </div>
  );
}

export default function GasStationMap({
  stations,
  activeStationId,
  onStationClick,
  onViewportChange,
  stats,
  selectedFuelLabel,
}: GasStationMapProps) {
  const activeStation = useMemo(() => {
    return stations.find(s => s.id === activeStationId) || null;
  }, [stations, activeStationId]);

  // Limitar marcadores para mejor rendimiento
  const visibleStations = useMemo(() => {
    return stations.slice(0, 500);
  }, [stations]);

  const handleMarkerClick = useCallback((stationId: string) => {
    onStationClick(stationId);
  }, [onStationClick]);

  const markers = useMemo(() => {
    return visibleStations.map((station) => {
      const color = getPriceColor(station.price, stats?.min ?? null, stats?.max ?? null);
      const isActive = station.id === activeStationId;

      return (
        <CircleMarker
          key={station.id}
          center={[station.lat, station.lng]}
          radius={isActive ? 10 : 6}
          pathOptions={{
            color: isActive ? '#fff' : color,
            weight: isActive ? 3 : 1.5,
            opacity: 0.95,
            fillColor: color,
            fillOpacity: isActive ? 0.95 : 0.75,
          }}
          eventHandlers={{
            click: () => handleMarkerClick(station.id),
          }}
        >
          <Popup maxWidth={320} className="custom-popup">
            <PopupContent station={station} selectedFuelLabel={selectedFuelLabel} />
          </Popup>
        </CircleMarker>
      );
    });
  }, [visibleStations, stats, activeStationId, selectedFuelLabel, handleMarkerClick]);

  return (
    <div className="h-full w-full relative rounded-lg overflow-hidden">
      <MapContainer
        bounds={SPAIN_BOUNDS}
        className="h-full w-full"
        zoomControl={false}
        scrollWheelZoom={true}
        preferCanvas={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
          maxZoom={19}
        />
        <ZoomControl position="topright" />
        <MapEvents onViewportChange={onViewportChange} />
        <UserLocation />
        {activeStation && <FlyToStation station={activeStation} />}
        {markers}
      </MapContainer>
    </div>
  );
}
