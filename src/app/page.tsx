'use client';

import { useEffect, useCallback, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useGasolinerasStore } from '@/hooks/use-gasolineras';
import Header from '@/components/gasolineras/Header';
import FilterPanel from '@/components/gasolineras/FilterPanel';
import StatsPanel from '@/components/gasolineras/StatsPanel';
import StationList from '@/components/gasolineras/StationList';
import Legend from '@/components/gasolineras/Legend';
import LoadingOverlay from '@/components/gasolineras/LoadingOverlay';
import QuickSummary from '@/components/gasolineras/QuickSummary';
import PriceChart from '@/components/gasolineras/PriceChart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Fuel, ArrowDownUp, TrendingDown, RefreshCw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

// Importar el mapa de forma dinámica para evitar SSR
const GasStationMap = dynamic(() => import('@/components/gasolineras/GasStationMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-gray-900/50 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <RefreshCw className="h-8 w-8 text-cyan-400 animate-spin mx-auto mb-3" />
        <p className="text-gray-500">Cargando mapa...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const {
    stations,
    fuels,
    provinces,
    municipalities,
    brands,
    stats,
    timestamp,
    selectedFuel,
    selectedProvince,
    selectedMunicipality,
    selectedBrand,
    searchQuery,
    activeStationId,
    isLoading,
    error,
    setStations,
    setFuels,
    setProvinces,
    setMunicipalities,
    setBrands,
    setStats,
    setTimestamp,
    setSelectedFuel,
    setSelectedProvince,
    setSelectedMunicipality,
    setSelectedBrand,
    setSearchQuery,
    setActiveStationId,
    setLoading,
    setError,
    resetFilters,
  } = useGasolinerasStore();

  const [isFirstLoad, setIsFirstLoad] = useState(true);

  // Función para obtener datos
  const fetchData = useCallback(async (showToast = false) => {
    setLoading(true);
    setError(null);

    if (showToast) {
      toast.info('Actualizando datos...');
    }

    try {
      const params = new URLSearchParams();
      if (selectedFuel) params.append('fuel', selectedFuel);
      if (selectedProvince) params.append('province', selectedProvince);
      if (selectedMunicipality) params.append('municipality', selectedMunicipality);
      if (selectedBrand) params.append('brand', selectedBrand);
      if (searchQuery) params.append('search', searchQuery);

      const response = await fetch(`/api/gasolineras?${params.toString()}`);
      const result = await response.json();

      if (result.success) {
        setStations(result.data.stations);
        setFuels(result.data.fuels);
        setProvinces(result.data.provinces);
        setMunicipalities(result.data.municipalities);
        setBrands(result.data.brands);
        setStats(result.data.stats);
        setTimestamp(result.data.timestamp);

        // Seleccionar el primer combustible si no hay uno seleccionado
        if (!selectedFuel && result.data.fuels.length > 0) {
          const preferred = result.data.fuels.find((f: { label: string }) =>
            /gasolina\s+95/i.test(f.label)
          ) || result.data.fuels[0];
          setSelectedFuel(preferred.key);
        }

        if (showToast) {
          toast.success('Datos actualizados correctamente');
        }
      } else {
        setError(result.error || 'Error al cargar los datos');
        toast.error(result.error || 'Error al cargar los datos');
      }
    } catch (err) {
      const errorMsg = 'No se pudieron cargar los datos de las gasolineras';
      setError(errorMsg);
      toast.error(errorMsg);
      console.error(err);
    } finally {
      setLoading(false);
      setIsFirstLoad(false);
    }
  }, [
    selectedFuel,
    selectedProvince,
    selectedMunicipality,
    selectedBrand,
    searchQuery,
    setStations,
    setFuels,
    setProvinces,
    setMunicipalities,
    setBrands,
    setStats,
    setTimestamp,
    setLoading,
    setError,
    setSelectedFuel,
  ]);

  // Cargar datos iniciales
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Obtener label del combustible seleccionado
  const selectedFuelLabel = useMemo(() => {
    const fuel = fuels.find(f => f.key === selectedFuel);
    return fuel?.label || '';
  }, [fuels, selectedFuel]);

  // Manejar clic en estación
  const handleStationClick = useCallback((stationId: string) => {
    setActiveStationId(stationId);
  }, [setActiveStationId]);

  // Manejar geolocalización
  const handleLocate = useCallback(() => {
    if (!navigator.geolocation) {
      toast.error('Tu navegador no soporta geolocalización');
      return;
    }

    toast.info('Obteniendo tu ubicación...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        toast.success('Ubicación encontrada');
      },
      () => {
        toast.error('No se pudo obtener tu ubicación');
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  }, []);

  // Formatear precio para los cards del footer
  const formatPrice = (value: number | null): string => {
    if (value === null || !Number.isFinite(value)) return '—';
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    }).format(value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      {/* Loading Overlay */}
      <LoadingOverlay isLoading={isLoading && isFirstLoad} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col p-3 lg:p-4 gap-3 lg:gap-4 max-w-[1920px] mx-auto w-full">
        {/* Header */}
        <Header
          selectedFuelLabel={selectedFuelLabel}
          stats={stats}
          timestamp={timestamp}
          isLoading={isLoading}
          onRefresh={() => fetchData(true)}
          onLocate={handleLocate}
        />

        {/* Main Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[300px_1fr_340px] gap-3 lg:gap-4 min-h-0">
          {/* Left Sidebar - Filters & Stats */}
          <div className="flex flex-col gap-3 lg:gap-4 order-2 lg:order-1 lg:overflow-y-auto lg:max-h-[calc(100vh-220px)]">
            <FilterPanel
              fuels={fuels}
              provinces={provinces}
              municipalities={municipalities}
              brands={brands}
              selectedFuel={selectedFuel}
              selectedProvince={selectedProvince}
              selectedMunicipality={selectedMunicipality}
              selectedBrand={selectedBrand}
              searchQuery={searchQuery}
              onFuelChange={setSelectedFuel}
              onProvinceChange={setSelectedProvince}
              onMunicipalityChange={setSelectedMunicipality}
              onBrandChange={setSelectedBrand}
              onSearchChange={setSearchQuery}
              onReset={resetFilters}
              isLoading={isLoading}
            />
            <QuickSummary
              stations={stations}
              stats={stats}
              isLoading={isLoading}
              onStationClick={handleStationClick}
            />
            <StatsPanel stats={stats} isLoading={isLoading} />
            <PriceChart stations={stations} isLoading={isLoading} />
            <Legend />
          </div>

          {/* Center - Map */}
          <div className="flex flex-col gap-3 lg:gap-4 order-1 lg:order-2 min-h-[350px] lg:min-h-0">
            <Card className="flex-1 bg-gray-900/50 border-gray-800 backdrop-blur-sm flex flex-col overflow-hidden">
              <CardHeader className="py-3 px-4 shrink-0 border-b border-gray-800">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-semibold text-gray-100 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-cyan-400" />
                      Mapa de estaciones
                    </CardTitle>
                    <p className="text-xs text-gray-500 mt-1">
                      {stations.length} estaciones · {selectedFuelLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                      {stations.length} visibles
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-0 relative min-h-[280px]">
                <GasStationMap
                  stations={stations}
                  activeStationId={activeStationId}
                  onStationClick={handleStationClick}
                  stats={stats}
                  selectedFuelLabel={selectedFuelLabel}
                />
              </CardContent>
              {/* Map Footer */}
              <div className="shrink-0 border-t border-gray-800 bg-gray-900/30 p-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="p-2.5 bg-gray-800/40 rounded-lg border border-gray-700/30">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">Más barata</div>
                    <div className="text-sm font-semibold text-emerald-400 truncate">
                      {stats?.cheapest?.brand || '—'}
                    </div>
                    <div className="text-xs text-gray-500">
                      {stats?.cheapest ? formatPrice(stats.cheapest.price) : ''}
                    </div>
                  </div>
                  <div className="p-2.5 bg-gray-800/40 rounded-lg border border-gray-700/30">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">Diferencia</div>
                    <div className="text-sm font-semibold text-gray-200">
                      {formatPrice(stats?.spread ?? null)}
                    </div>
                    <div className="text-xs text-gray-500">min/max</div>
                  </div>
                  <div className="p-2.5 bg-gray-800/40 rounded-lg border border-gray-700/30">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">Provincia líder</div>
                    <div className="text-sm font-semibold text-emerald-400 truncate">
                      {stats?.bestProvince?.province || '—'}
                    </div>
                    <div className="text-xs text-gray-500">
                      {stats?.bestProvince ? formatPrice(stats.bestProvince.avg) : ''}
                    </div>
                  </div>
                  <div className="p-2.5 bg-gray-800/40 rounded-lg border border-gray-700/30">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">Media nacional</div>
                    <div className="text-sm font-semibold text-amber-400 truncate">
                      {formatPrice(stats?.avg ?? null)}
                    </div>
                    <div className="text-xs text-gray-500">precio medio</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Sidebar - Station List */}
          <div className="order-3 min-h-[350px] lg:min-h-0">
            <StationList
              stations={stations}
              activeStationId={activeStationId}
              onStationClick={handleStationClick}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              isLoading={isLoading}
              selectedFuelLabel={selectedFuelLabel}
            />
          </div>
        </div>

        {/* Error Toast handled by sonner */}
      </div>

      {/* Footer */}
      <footer className="shrink-0 border-t border-gray-800 bg-gray-900/50 py-3 px-4">
        <div className="max-w-[1920px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>
            Datos oficiales del{' '}
            <a
              href="https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              Ministerio para la Transición Ecológica
            </a>
          </p>
          <div className="flex items-center gap-4">
            <span>Actualizado: {timestamp || '—'}</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">
              {stats?.totalStations?.toLocaleString('es-ES') || '—'} estaciones en España
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
