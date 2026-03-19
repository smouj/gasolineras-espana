import { create } from 'zustand';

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
}

export interface FuelType {
  key: string;
  label: string;
  category: string;
}

export interface ProvinceStats {
  province: string;
  avg: number;
  count: number;
}

export interface CheapestStation {
  brand: string;
  price: number;
  municipality: string;
  province: string;
}

export interface MarketStats {
  min: number | null;
  max: number | null;
  avg: number | null;
  spread: number | null;
  totalStations: number;
  stationsWithPrice: number;
  bestProvince: ProvinceStats | null;
  cheapest: CheapestStation | null;
}

interface GasolinerasState {
  // Data
  stations: Station[];
  fuels: FuelType[];
  provinces: string[];
  municipalities: string[];
  brands: string[];
  stats: MarketStats | null;
  timestamp: string;

  // UI State
  selectedFuel: string;
  selectedProvince: string;
  selectedMunicipality: string;
  selectedBrand: string;
  searchQuery: string;
  activeStationId: string | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setStations: (stations: Station[]) => void;
  setFuels: (fuels: FuelType[]) => void;
  setProvinces: (provinces: string[]) => void;
  setMunicipalities: (municipalities: string[]) => void;
  setBrands: (brands: string[]) => void;
  setStats: (stats: MarketStats) => void;
  setTimestamp: (timestamp: string) => void;
  setSelectedFuel: (fuel: string) => void;
  setSelectedProvince: (province: string) => void;
  setSelectedMunicipality: (municipality: string) => void;
  setSelectedBrand: (brand: string) => void;
  setSearchQuery: (query: string) => void;
  setActiveStationId: (id: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  resetFilters: () => void;
}

export const useGasolinerasStore = create<GasolinerasState>((set) => ({
  // Initial data state
  stations: [],
  fuels: [],
  provinces: [],
  municipalities: [],
  brands: [],
  stats: null,
  timestamp: '',

  // Initial UI state
  selectedFuel: '',
  selectedProvince: '',
  selectedMunicipality: '',
  selectedBrand: '',
  searchQuery: '',
  activeStationId: null,
  isLoading: true,
  error: null,

  // Actions
  setStations: (stations) => set({ stations }),
  setFuels: (fuels) => set({ fuels }),
  setProvinces: (provinces) => set({ provinces }),
  setMunicipalities: (municipalities) => set({ municipalities }),
  setBrands: (brands) => set({ brands }),
  setStats: (stats) => set({ stats }),
  setTimestamp: (timestamp) => set({ timestamp }),
  setSelectedFuel: (selectedFuel) => set({ selectedFuel, selectedMunicipality: '' }),
  setSelectedProvince: (selectedProvince) => set({ selectedProvince, selectedMunicipality: '' }),
  setSelectedMunicipality: (selectedMunicipality) => set({ selectedMunicipality }),
  setSelectedBrand: (selectedBrand) => set({ selectedBrand }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setActiveStationId: (activeStationId) => set({ activeStationId }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  resetFilters: () => set({
    selectedProvince: '',
    selectedMunicipality: '',
    selectedBrand: '',
    searchQuery: '',
  }),
}));
