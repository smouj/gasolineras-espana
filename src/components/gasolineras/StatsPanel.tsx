'use client';

import { TrendingDown, TrendingUp, Activity, MapPin, Gauge, ArrowDownUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { MarketStats } from '@/hooks/use-gasolineras';

interface StatsPanelProps {
  stats: MarketStats | null;
  isLoading: boolean;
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

function formatPriceShort(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(value);
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat('es-ES').format(value);
}

export default function StatsPanel({ stats, isLoading }: StatsPanelProps) {
  const statCards = [
    {
      title: 'Precio mínimo',
      value: formatPrice(stats?.min ?? null),
      icon: TrendingDown,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Precio medio',
      value: formatPrice(stats?.avg ?? null),
      icon: Activity,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
    },
    {
      title: 'Precio máximo',
      value: formatPrice(stats?.max ?? null),
      icon: TrendingUp,
      color: 'text-red-400',
      bgColor: 'bg-red-500/10',
    },
    {
      title: 'Estaciones',
      value: formatNumber(stats?.stationsWithPrice ?? 0),
      subtitle: stats?.totalStations ? `de ${formatNumber(stats.totalStations)} totales` : undefined,
      icon: MapPin,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Main Stats Grid */}
      <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <CardHeader className="py-3 px-4">
          <CardTitle className="text-sm font-semibold text-gray-100 flex items-center gap-2">
            <Gauge className="h-4 w-4 text-cyan-400" />
            Lectura del mercado
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 pb-4 px-4">
          <div className="grid grid-cols-2 gap-3">
            {statCards.map((stat) => (
              <div
                key={stat.title}
                className={`p-3 rounded-lg ${stat.bgColor} border border-gray-800/50`}
              >
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                  {stat.title}
                </div>
                <div className={`text-lg font-bold ${stat.color} flex items-center gap-1.5`}>
                  <stat.icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{isLoading ? '...' : stat.value}</span>
                </div>
                {stat.subtitle && (
                  <div className="text-xs text-gray-500 mt-1">{stat.subtitle}</div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Info */}
      <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <CardHeader className="py-3 px-4">
          <CardTitle className="text-sm font-semibold text-gray-100 flex items-center gap-2">
            <ArrowDownUp className="h-4 w-4 text-cyan-400" />
            Información adicional
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 pb-4 px-4 space-y-3">
          {/* Diferencia min/max */}
          <div className="flex justify-between items-center p-2.5 bg-gray-800/30 rounded-lg">
            <span className="text-xs text-gray-400">Diferencia min/max</span>
            <span className="text-sm font-semibold text-gray-200">
              {isLoading ? '...' : formatPriceShort(stats?.spread ?? null)}
            </span>
          </div>

          {/* Provincia líder */}
          <div className="flex justify-between items-center p-2.5 bg-gray-800/30 rounded-lg">
            <span className="text-xs text-gray-400">Provincia más barata</span>
            <span className="text-sm font-semibold text-emerald-400 truncate max-w-[140px]">
              {isLoading || !stats?.bestProvince
                ? '...'
                : `${stats.bestProvince.province}`}
            </span>
          </div>

          {/* Más barata */}
          <div className="flex justify-between items-center p-2.5 bg-gray-800/30 rounded-lg">
            <span className="text-xs text-gray-400">Estación más barata</span>
            <span className="text-sm font-semibold text-emerald-400 truncate max-w-[140px]">
              {isLoading || !stats?.cheapest
                ? '...'
                : `${stats.cheapest.brand}`}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
