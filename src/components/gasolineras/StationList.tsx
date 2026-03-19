'use client';

import { useMemo } from 'react';
import { MapPin, Clock, Fuel, Search, Navigation } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import type { Station } from '@/hooks/use-gasolineras';

interface StationListProps {
  stations: Station[];
  activeStationId: string | null;
  onStationClick: (stationId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isLoading: boolean;
  selectedFuelLabel: string;
}

function formatPrice(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(value) + '/l';
}

function getPriceBadge(price: number, min: number | null, max: number | null) {
  if (min === null || max === null) {
    return { color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', label: 'Precio' };
  }
  const span = Math.max(max - min, 0.001);
  const ratio = (price - min) / span;
  if (ratio <= 0.15) {
    return { color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', label: 'Barato' };
  }
  if (ratio >= 0.85) {
    return { color: 'bg-red-500/20 text-red-400 border-red-500/30', label: 'Caro' };
  }
  return { color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', label: 'Medio' };
}

function StationSkeleton() {
  return (
    <div className="p-3 bg-gray-800/30 rounded-lg border border-gray-700/50 space-y-2">
      <div className="flex justify-between items-start gap-2">
        <Skeleton className="h-5 w-32 bg-gray-700/50" />
        <Skeleton className="h-5 w-20 bg-gray-700/50" />
      </div>
      <Skeleton className="h-4 w-full bg-gray-700/50" />
      <Skeleton className="h-3 w-2/3 bg-gray-700/50" />
    </div>
  );
}

export default function StationList({
  stations,
  activeStationId,
  onStationClick,
  searchQuery,
  onSearchChange,
  isLoading,
  selectedFuelLabel,
}: StationListProps) {
  // Calcular min/max para el badge de precio
  const priceRange = useMemo(() => {
    if (stations.length === 0) return { min: null, max: null };
    const prices = stations.map(s => s.price).filter(p => p > 0);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }, [stations]);

  // Mostrar solo las primeras 60 estaciones
  const displayedStations = useMemo(() => {
    return stations.slice(0, 60);
  }, [stations]);

  return (
    <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm flex flex-col h-full">
      <CardHeader className="py-3 px-4 shrink-0 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold text-gray-100 flex items-center gap-2">
            <Fuel className="h-4 w-4 text-cyan-400" />
            Ranking de estaciones
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
              {stations.length}
            </Badge>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Ordenadas por precio de menor a mayor
        </p>
      </CardHeader>

      <div className="px-4 pb-3 shrink-0">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <Input
            type="text"
            placeholder="Filtrar en la lista..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 bg-gray-800/50 border-gray-700 text-gray-200 placeholder:text-gray-500 focus:ring-cyan-500/30 h-9"
          />
        </div>
      </div>

      <CardContent className="pt-0 pb-4 px-4 flex-1 min-h-0">
        <ScrollArea className="h-full pr-2">
          {isLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <StationSkeleton key={i} />
              ))}
            </div>
          ) : displayedStations.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Navigation className="h-10 w-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No hay estaciones con el filtro actual</p>
              <p className="text-xs text-gray-600 mt-1">Prueba a cambiar los filtros</p>
            </div>
          ) : (
            <div className="space-y-2">
              {displayedStations.map((station, index) => {
                const badge = getPriceBadge(station.price, priceRange.min, priceRange.max);
                const isActive = station.id === activeStationId;

                return (
                  <div
                    key={station.id}
                    onClick={() => onStationClick(station.id)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                      isActive
                        ? 'bg-cyan-500/10 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                        : 'bg-gray-800/30 border-gray-700/50 hover:bg-gray-800/50 hover:border-gray-600'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2 mb-1.5">
                      <div className="flex items-start gap-2 min-w-0">
                        <span className={`text-xs font-mono shrink-0 mt-0.5 px-1.5 py-0.5 rounded ${
                          index < 3 ? 'bg-emerald-500/20 text-emerald-400' : 'text-gray-500'
                        }`}>
                          #{index + 1}
                        </span>
                        <span className="font-semibold text-gray-100 truncate text-sm">
                          {station.brand}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <Badge className={`text-[10px] ${badge.color}`}>
                          {badge.label}
                        </Badge>
                        <span className="font-bold text-emerald-400 text-sm whitespace-nowrap">
                          {formatPrice(station.price)}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-gray-400 truncate mb-1.5">
                      {station.address}
                    </div>

                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate max-w-[100px]">{station.municipality}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span className="truncate max-w-[80px]">{station.schedule}</span>
                      </span>
                    </div>
                  </div>
                );
              })}

              {stations.length > 60 && (
                <div className="text-center py-4 text-gray-500 text-xs">
                  Mostrando 60 de {stations.length} estaciones
                </div>
              )}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
