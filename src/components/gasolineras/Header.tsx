'use client';

import { useState, useEffect } from 'react';
import { Fuel, Zap, Clock, RefreshCw, MapPin, Activity, TrendingDown, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import type { MarketStats } from '@/hooks/use-gasolineras';

interface HeaderProps {
  selectedFuelLabel: string;
  stats: MarketStats | null;
  timestamp: string;
  isLoading: boolean;
  onRefresh: () => void;
  onLocate: () => void;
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

function formatNumber(value: number): string {
  return new Intl.NumberFormat('es-ES').format(value);
}

export default function Header({
  selectedFuelLabel,
  stats,
  timestamp,
  isLoading,
  onRefresh,
  onLocate,
}: HeaderProps) {
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const nextRefresh = Math.floor((5 * 60 * 1000 - (now % (5 * 60 * 1000))) / 1000);
      const mins = Math.floor(nextRefresh / 60);
      const secs = nextRefresh % 60;
      setCountdown(`${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="shrink-0">
      {/* Main Header Row */}
      <div className="flex flex-col xl:flex-row gap-4 items-start xl:items-center justify-between mb-4">
        {/* Title Section */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="relative">
              <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 rounded-lg border border-cyan-500/30">
                <Fuel className="h-5 w-5 text-cyan-400" />
              </div>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50" />
            </div>
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-gray-100">
                Precios de Carburantes en España
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <Badge className="bg-cyan-500/15 text-cyan-400 border-cyan-500/25 text-[10px] uppercase tracking-wider">
                  Mercado Nacional
                </Badge>
                <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/25 text-[10px]">
                  <Zap className="h-3 w-3 mr-1" />
                  En vivo
                </Badge>
              </div>
            </div>
          </div>
          <p className="text-gray-400 text-sm max-w-xl">
            Mapa interactivo con todas las gasolineras. Filtra por tipo de combustible, provincia, municipio o marca.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            onClick={onRefresh}
            disabled={isLoading}
            className="bg-gradient-to-b from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-gray-200 border border-cyan-500/30 shadow-lg shadow-cyan-500/5"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
          <Button
            onClick={onLocate}
            variant="outline"
            className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-gray-100"
          >
            <MapPin className="h-4 w-4 mr-2" />
            Mi ubicación
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 lg:gap-3">
        {/* Combustible Activo */}
        <Card className="bg-gray-900/40 border-gray-800/80 backdrop-blur-sm">
          <CardContent className="p-2.5 lg:p-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-cyan-500/15 rounded-lg">
                <Fuel className="h-4 w-4 text-cyan-400" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider">Combustible</div>
                <div className="text-sm font-semibold text-gray-100 truncate">
                  {isLoading ? '...' : selectedFuelLabel || 'Sin selección'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estaciones */}
        <Card className="bg-gray-900/40 border-gray-800/80 backdrop-blur-sm">
          <CardContent className="p-2.5 lg:p-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-emerald-500/15 rounded-lg">
                <MapPin className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider">Estaciones</div>
                <div className="text-sm font-semibold text-gray-100">
                  {isLoading ? '...' : formatNumber(stats?.stationsWithPrice ?? 0)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Precio Mínimo */}
        <Card className="bg-gray-900/40 border-gray-800/80 backdrop-blur-sm">
          <CardContent className="p-2.5 lg:p-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-emerald-500/15 rounded-lg">
                <TrendingDown className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider">Mínimo</div>
                <div className="text-sm font-semibold text-emerald-400">
                  {isLoading ? '...' : formatPrice(stats?.min ?? null)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Precio Medio */}
        <Card className="bg-gray-900/40 border-gray-800/80 backdrop-blur-sm">
          <CardContent className="p-2.5 lg:p-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-amber-500/15 rounded-lg">
                <Activity className="h-4 w-4 text-amber-400" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider">Media</div>
                <div className="text-sm font-semibold text-amber-400">
                  {isLoading ? '...' : formatPrice(stats?.avg ?? null)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Precio Máximo */}
        <Card className="bg-gray-900/40 border-gray-800/80 backdrop-blur-sm col-span-2 sm:col-span-1">
          <CardContent className="p-2.5 lg:p-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-red-500/15 rounded-lg">
                <TrendingUp className="h-4 w-4 text-red-400" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider">Máximo</div>
                <div className="text-sm font-semibold text-red-400">
                  {isLoading ? '...' : formatPrice(stats?.max ?? null)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3 border-t border-gray-800/50">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-gray-600" />
            <span>Última actualización:</span>
            <span className="text-gray-300">{timestamp || '—'}</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <RefreshCw className="h-3.5 w-3.5 text-gray-600" />
            <span>Próximo refresco:</span>
            <span className="text-cyan-400 font-mono">{countdown}</span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-emerald-400">Barato (≤15%)</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-amber-500/10 border border-amber-500/20 rounded">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-amber-400">Medio</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-red-500/10 border border-red-500/20 rounded">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-red-400">Caro (≥85%)</span>
          </div>
        </div>
      </div>
    </header>
  );
}
