'use client';

import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3 } from 'lucide-react';
import type { Station } from '@/hooks/use-gasolineras';

interface PriceChartProps {
  stations: Station[];
  isLoading: boolean;
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(value);
}

export default function PriceChart({ stations, isLoading }: PriceChartProps) {
  // Crear distribución de precios en rangos
  const chartData = useMemo(() => {
    if (stations.length === 0) return [];

    const prices = stations.map(s => s.price).filter(p => p > 0);
    if (prices.length === 0) return [];

    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const range = max - min;

    // Crear 8 rangos
    const binSize = range / 8 || 0.01;
    const bins: { range: string; count: number; min: number; max: number }[] = [];

    for (let i = 0; i < 8; i++) {
      const binMin = min + i * binSize;
      const binMax = min + (i + 1) * binSize;
      const count = prices.filter(p => p >= binMin && (i === 7 ? p <= binMax : p < binMax)).length;

      bins.push({
        range: `${formatPrice(binMin)}`,
        count,
        min: binMin,
        max: binMax,
      });
    }

    return bins;
  }, [stations]);

  // Calcular color según posición en el rango
  const getBarColor = (index: number) => {
    const colors = [
      '#10b981', // emerald
      '#34d399',
      '#6ee7b7',
      '#fcd34d', // amber
      '#fbbf24',
      '#f59e0b',
      '#f87171', // red
      '#ef4444',
    ];
    return colors[index] || '#6b7280';
  };

  if (isLoading) {
    return (
      <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <CardHeader className="py-3 px-4">
          <CardTitle className="text-sm font-semibold text-gray-100 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-cyan-400" />
            Distribución de precios
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 pb-4 px-4">
          <div className="h-40 bg-gray-800/30 rounded-lg animate-pulse" />
        </CardContent>
      </Card>
    );
  }

  if (chartData.length === 0) {
    return null;
  }

  return (
    <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
      <CardHeader className="py-3 px-4">
        <CardTitle className="text-sm font-semibold text-gray-100 flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-cyan-400" />
          Distribución de precios
        </CardTitle>
        <p className="text-xs text-gray-500 mt-1">
          Cantidad de estaciones por rango de precio
        </p>
      </CardHeader>
      <CardContent className="pt-0 pb-4 px-4">
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="range"
                tick={{ fill: '#6b7280', fontSize: 10 }}
                tickLine={{ stroke: '#374151' }}
                axisLine={{ stroke: '#374151' }}
                angle={-45}
                textAnchor="end"
                height={50}
              />
              <YAxis
                tick={{ fill: '#6b7280', fontSize: 10 }}
                tickLine={{ stroke: '#374151' }}
                axisLine={{ stroke: '#374151' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(17, 24, 39, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#e5e7eb',
                }}
                formatter={(value: number) => [`${value} estaciones`, 'Cantidad']}
                labelFormatter={(label) => `Rango: ${label}`}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={getBarColor(index)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
