// Tipos para el panel de gasolineras de España

export interface RawStationData {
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
  [key: string]: string; // Para los campos de precio dinámicos
}

export interface Station {
  id: string;
  brand: string;
  address: string;
  municipality: string;
  town: string;
  province: string;
  postcode: string;
  schedule: string;
  lat: number;
  lng: number;
  price: number;
  dataDate: string;
  raw: RawStationData;
}

export interface FuelType {
  key: string;
  label: string;
  category: string;
}

export interface MarketStats {
  min: number | null;
  max: number | null;
  avg: number | null;
  spread: number | null;
  bestProvince: ProvinceStats | null;
  cheapest: Station | null;
  totalStations: number;
  stationsWithPrice: number;
}

export interface ProvinceStats {
  province: string;
  avg: number;
  count: number;
}

export interface FilterState {
  fuel: string;
  province: string;
  municipality: string;
  brand: string;
  search: string;
}

export interface ApiResponse {
  ListaEESSPrecio: RawStationData[];
  Fecha: string;
}

export interface ProcessedData {
  stations: Station[];
  fuels: FuelType[];
  timestamp: string;
  provinces: string[];
  brands: string[];
}

// Constantes
export const SPAIN_BOUNDS = {
  north: 44.5,
  south: 27.5,
  west: -18.8,
  east: 5.5,
};

export const REFRESH_INTERVAL_MS = 5 * 60 * 1000; // 5 minutos

export const PRICE_COLORS = {
  low: '#10b981',    // Verde - precios bajos (15% inferior)
  medium: '#f59e0b', // Naranja - precios medios
  high: '#ef4444',   // Rojo - precios altos (15% superior)
};

export const FUEL_CATEGORIES = {
  gasolina: 'Gasolina',
  gasoleo: 'Gasóleo',
  gases: 'Gases',
  hidrogeno: 'Hidrógeno',
  otros: 'Otros',
};
