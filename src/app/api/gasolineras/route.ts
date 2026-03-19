import { NextResponse } from 'next/server';

const API_URL = 'https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/';

// Cache simple en memoria
let cachedData: {
  timestamp: number;
  data: ProcessedResponse;
} | null = null;

const CACHE_DURATION = 4 * 60 * 1000; // 4 minutos

interface RawStationData {
  IDEESS: string;
  Rótulo: string;
  Dirección: string;
  Municipio: string;
  Localidad: string;
  Provincia: string;
  'C.P.': string;
  Horario: string;
  Latitud: string;
  'Longitud (WGS84)': string;
  Fecha: string;
  [key: string]: string;
}

interface FuelType {
  key: string;
  label: string;
  category: string;
}

interface ProcessedResponse {
  stations: RawStationData[];
  fuels: FuelType[];
  dataTimestamp: string;
  provinces: string[];
  municipalities: Record<string, string[]>;
  brands: string[];
}

function parseDecimal(value: string | null | undefined): number | null {
  if (!value) return null;
  const text = String(value).trim();
  if (!text) return null;
  const normalized = text.replace(',', '.');
  const num = Number(normalized);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function safeText(value: string | null | undefined, fallback = '—'): string {
  const text = value == null ? '' : String(value).trim();
  return text || fallback;
}

function getFuelFields(sample: RawStationData): FuelType[] {
  if (!sample) return [];
  return Object.keys(sample)
    .filter(key => key.toLowerCase().startsWith('precio '))
    .map(key => {
      const label = key.replace(/^Precio\s+/i, '');
      return {
        key,
        label,
        category: categoryFromFuel(label),
      };
    })
    .sort((a, b) => a.label.localeCompare(b.label, 'es'));
}

function categoryFromFuel(label: string): string {
  const text = label.toLowerCase();
  if (text.includes('gasolina')) return 'Gasolina';
  if (text.includes('gasóleo') || text.includes('gasoleo') || text.includes('diesel') || text.includes('diésel')) return 'Gasóleo';
  if (text.includes('glp') || text.includes('gnc') || text.includes('gnl') || text.includes('gas natural') || text.includes('biogas')) return 'Gases';
  if (text.includes('hidrógeno') || text.includes('hidrogeno')) return 'Hidrógeno';
  return 'Otros';
}

async function fetchData(): Promise<ProcessedResponse> {
  // Verificar cache
  if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
    return cachedData.data;
  }

  const response = await fetch(API_URL, {
    cache: 'no-store',
    headers: {
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const payload = await response.json();
  const stations: RawStationData[] = Array.isArray(payload?.ListaEESSPrecio) ? payload.ListaEESSPrecio : [];
  const dataTimestamp = safeText(payload?.Fecha, safeText(stations[0]?.Fecha, new Date().toISOString()));

  // Obtener tipos de combustible
  const fuels = stations.length > 0 ? getFuelFields(stations[0]) : [];

  // Obtener provincias únicas
  const provinces = [...new Set(stations.map(s => safeText(s['Provincia'], '')).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));

  // Obtener marcas únicas
  const brands = [...new Set(stations.map(s => safeText(s['Rótulo'], '')).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));

  // Obtener municipios por provincia
  const municipalities: Record<string, string[]> = {};
  for (const station of stations) {
    const province = safeText(station['Provincia'], '');
    const municipality = safeText(station['Municipio'], '');
    if (province && municipality) {
      if (!municipalities[province]) {
        municipalities[province] = [];
      }
      if (!municipalities[province].includes(municipality)) {
        municipalities[province].push(municipality);
      }
    }
  }
  // Ordenar municipios
  for (const province of Object.keys(municipalities)) {
    municipalities[province].sort((a, b) => a.localeCompare(b, 'es'));
  }

  const result: ProcessedResponse = {
    stations,
    fuels,
    dataTimestamp,
    provinces,
    municipalities,
    brands,
  };

  // Guardar en cache
  cachedData = {
    timestamp: Date.now(),
    data: result,
  };

  return result;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const fuel = searchParams.get('fuel');
    const province = searchParams.get('province');
    const municipality = searchParams.get('municipality');
    const brand = searchParams.get('brand');
    const search = searchParams.get('search');

    const data = await fetchData();

    // Filtrar estaciones
    let filteredStations = data.stations;

    if (province) {
      filteredStations = filteredStations.filter(s => safeText(s['Provincia']) === province);
    }

    if (municipality) {
      filteredStations = filteredStations.filter(s => safeText(s['Municipio']) === municipality);
    }

    if (brand) {
      filteredStations = filteredStations.filter(s => safeText(s['Rótulo']) === brand);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredStations = filteredStations.filter(s => {
        const searchText = [
          s['Rótulo'],
          s['Dirección'],
          s['Municipio'],
          s['Localidad'],
          s['Provincia'],
          s['IDEESS'],
        ].join(' ').toLowerCase();
        return searchText.includes(searchLower);
      });
    }

    // Procesar estaciones con precio
    const processedStations = filteredStations
      .map(s => {
        const lat = parseDecimal(s['Latitud']);
        const lng = parseDecimal(s['Longitud (WGS84)']);
        const price = fuel ? parseDecimal(s[fuel]) : null;

        if (!lat || !lng) return null;
        if (fuel && !price) return null;

        return {
          id: safeText(s['IDEESS']),
          brand: safeText(s['Rótulo']),
          address: safeText(s['Dirección']),
          municipality: safeText(s['Municipio']),
          town: safeText(s['Localidad']),
          province: safeText(s['Provincia']),
          postcode: safeText(s['C.P.']),
          schedule: safeText(s['Horario']),
          lat,
          lng,
          price: price || 0,
          dataDate: safeText(s['Fecha']),
        };
      })
      .filter((s): s is NonNullable<typeof s> => s !== null)
      .sort((a, b) => a.price - b.price);

    // Calcular estadísticas
    const prices = processedStations.map(s => s.price).filter(p => p > 0);
    const stats = {
      min: prices.length > 0 ? Math.min(...prices) : null,
      max: prices.length > 0 ? Math.max(...prices) : null,
      avg: prices.length > 0 ? prices.reduce((a, b) => a + b, 0) / prices.length : null,
      totalStations: data.stations.length,
      stationsWithPrice: processedStations.length,
    };

    // Mejor provincia
    const provincePrices: Record<string, number[]> = {};
    for (const station of processedStations) {
      if (!provincePrices[station.province]) {
        provincePrices[station.province] = [];
      }
      provincePrices[station.province].push(station.price);
    }

    const provinceAverages = Object.entries(provincePrices)
      .map(([prov, priceList]) => ({
        province: prov,
        avg: priceList.reduce((a, b) => a + b, 0) / priceList.length,
        count: priceList.length,
      }))
      .filter(p => p.count >= 3)
      .sort((a, b) => a.avg - b.avg);

    // Municipios filtrados por provincia
    const municipalities = province ? (data.municipalities[province] || []) : [];

    // Estación más barata
    const cheapest = processedStations.length > 0 ? processedStations[0] : null;

    return NextResponse.json({
      success: true,
      data: {
        stations: processedStations.slice(0, 500), // Limitar a 500 estaciones
        fuels: data.fuels,
        timestamp: data.dataTimestamp,
        provinces: data.provinces,
        municipalities,
        brands: data.brands,
        stats: {
          ...stats,
          spread: stats.min !== null && stats.max !== null ? stats.max - stats.min : null,
          bestProvince: provinceAverages[0] || null,
          cheapest: cheapest ? {
            brand: cheapest.brand,
            price: cheapest.price,
            municipality: cheapest.municipality,
            province: cheapest.province,
          } : null,
        },
      },
    });
  } catch (error) {
    console.error('Error fetching gasolineras:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'No se pudieron obtener los datos de las gasolineras',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
