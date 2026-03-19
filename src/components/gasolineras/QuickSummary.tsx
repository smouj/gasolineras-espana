'use client';

import { TrendingDown, Award, MapPin, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Station, MarketStats } from '@/hooks/use-gasolineras';

interface QuickSummaryProps {
  stations: Station[];
  stats: MarketStats | null;
  isLoading: boolean;
  onStationClick: (stationId: string) => void;
}

function formatPrice(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(value);
}

export default function QuickSummary({ stations, stats, isLoading, onStationClick }: QuickSummaryProps) {
  // Obtener las 3 estaciones más baratas
  const topStations = stations.slice(0, 3);

  if (isLoading) {
    return (
      <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <CardHeader className="py-3 px-4">
          <CardTitle className="text-sm font-semibold text-gray-100 flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-400" />
            Mejores ofertas
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 pb-4 px-4">
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-gray-800/30 rounded-lg animate-pulse" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (topStations.length === 0) {
    return null;
  }

  const medalColors = [
    'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'bg-gray-400/20 text-gray-300 border-gray-400/30',
    'bg-amber-700/20 text-amber-600 border-amber-700/30',
  ];

  return (
    <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
      <CardHeader className="py-3 px-4">
        <CardTitle className="text-sm font-semibold text-gray-100 flex items-center gap-2">
          <Award className="h-4 w-4 text-amber-400" />
          Mejores ofertas
        </CardTitle>
        <p className="text-xs text-gray-500 mt-1">
          Las gasolineras más económicas
        </p>
      </CardHeader>
      <CardContent className="pt-0 pb-4 px-4">
        <div className="space-y-2">
          {topStations.map((station, index) => (
            <div
              key={station.id}
              onClick={() => onStationClick(station.id)}
              className="p-3 bg-gray-800/30 rounded-lg border border-gray-700/50 hover:bg-gray-800/50 hover:border-gray-600 cursor-pointer transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 min-w-0">
                  <Badge className={`text-[10px] shrink-0 ${medalColors[index]}`}>
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                  </Badge>
                  <div className="min-w-0">
                    <div className="font-semibold text-gray-100 text-sm truncate">
                      {station.brand}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate max-w-[80px]">{station.municipality}</span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-bold text-emerald-400 text-sm">
                    {formatPrice(station.price)}
                  </div>
                  <div className="text-[10px] text-gray-500">
                    /litro
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick stats */}
        {stats && (
          <div className="mt-4 pt-3 border-t border-gray-800">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2">
                <TrendingDown className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-gray-400">Ahorro max:</span>
                <span className="text-emerald-400 font-medium">
                  {formatPrice(stats.spread)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                <span className="text-gray-400">Total:</span>
                <span className="text-cyan-400 font-medium">
                  {stats.stationsWithPrice}
                </span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
