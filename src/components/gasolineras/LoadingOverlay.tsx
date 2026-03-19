'use client';

import { Loader2, Fuel, MapPin } from 'lucide-react';

interface LoadingOverlayProps {
  isLoading: boolean;
  message?: string;
}

export default function LoadingOverlay({ isLoading, message }: LoadingOverlayProps) {
  if (!isLoading) return null;

  return (
    <div className="absolute inset-0 z-[1000] bg-gray-950/80 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-gray-900/95 border border-gray-800 rounded-lg p-6 max-w-sm mx-4 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <Fuel className="h-6 w-6 text-cyan-400" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-gray-100">Cargando datos</h3>
        </div>

        <p className="text-sm text-gray-400 mb-4">
          {message || 'Conectando con la fuente oficial y preparando el mapa...'}
        </p>

        <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent animate-shimmer" />
        </div>

        <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          <span>Procesando estaciones...</span>
        </div>
      </div>
    </div>
  );
}
