'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Info, Palette } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Legend() {
  const [isOpen, setIsOpen] = useState(false);

  const legendItems = [
    {
      color: '#10b981',
      label: 'Más baratas',
      description: '15% inferior del rango de precios',
    },
    {
      color: '#f59e0b',
      label: 'Precio medio',
      description: 'Rango central del mercado',
    },
    {
      color: '#ef4444',
      label: 'Más caras',
      description: '15% superior del rango de precios',
    },
  ];

  return (
    <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
      <CardHeader
        className="cursor-pointer select-none py-3 px-4 flex flex-row items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
      >
        <CardTitle className="text-sm font-semibold text-gray-100 flex items-center gap-2">
          <Palette className="h-4 w-4 text-cyan-400" />
          Leyenda
        </CardTitle>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-gray-400" />
        ) : (
          <ChevronDown className="h-4 w-4 text-gray-400" />
        )}
      </CardHeader>

      {isOpen && (
        <CardContent className="pt-0 pb-4 px-4">
          <div className="space-y-2">
            {legendItems.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded-sm shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-200">{item.label}</div>
                  <div className="text-xs text-gray-500">{item.description}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-gray-800">
            <div className="flex items-start gap-2 text-xs text-gray-500">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <p>
                Los colores se calculan dinámicamente según el rango de precios visible en el mapa.
                Haz clic en una estación para ver más detalles.
              </p>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
