'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Filter, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { FuelType } from '@/hooks/use-gasolineras';

// Valor especial para representar "todas las opciones"
const ALL_VALUE = '__all__';

interface FilterPanelProps {
  fuels: FuelType[];
  provinces: string[];
  municipalities: string[];
  brands: string[];
  selectedFuel: string;
  selectedProvince: string;
  selectedMunicipality: string;
  selectedBrand: string;
  searchQuery: string;
  onFuelChange: (fuel: string) => void;
  onProvinceChange: (province: string) => void;
  onMunicipalityChange: (municipality: string) => void;
  onBrandChange: (brand: string) => void;
  onSearchChange: (query: string) => void;
  onReset: () => void;
  isLoading: boolean;
}

export default function FilterPanel({
  fuels,
  provinces,
  municipalities,
  brands,
  selectedFuel,
  selectedProvince,
  selectedMunicipality,
  selectedBrand,
  searchQuery,
  onFuelChange,
  onProvinceChange,
  onMunicipalityChange,
  onBrandChange,
  onSearchChange,
  onReset,
  isLoading,
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(true);

  const hasActiveFilters = selectedProvince || selectedMunicipality || selectedBrand || searchQuery;

  const getFuelCategoryBadge = (category: string) => {
    const colors: Record<string, string> = {
      'Gasolina': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      'Gasóleo': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      'Gases': 'bg-sky-500/20 text-sky-400 border-sky-500/30',
      'Hidrógeno': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Otros': 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    };
    return colors[category] || colors['Otros'];
  };

  // Handlers que convierten ALL_VALUE a string vacío
  const handleProvinceChange = (value: string) => {
    onProvinceChange(value === ALL_VALUE ? '' : value);
  };

  const handleMunicipalityChange = (value: string) => {
    onMunicipalityChange(value === ALL_VALUE ? '' : value);
  };

  const handleBrandChange = (value: string) => {
    onBrandChange(value === ALL_VALUE ? '' : value);
  };

  // Convertir valores vacíos a ALL_VALUE para el Select
  const provinceSelectValue = selectedProvince || ALL_VALUE;
  const municipalitySelectValue = selectedMunicipality || ALL_VALUE;
  const brandSelectValue = selectedBrand || ALL_VALUE;

  return (
    <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
      <CardHeader
        className="cursor-pointer select-none py-3 px-4 flex flex-row items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-cyan-400" />
          <CardTitle className="text-sm font-semibold text-gray-100">Filtros</CardTitle>
          {hasActiveFilters && (
            <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">
              Activos
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-gray-400 hover:text-gray-200"
              onClick={(e) => {
                e.stopPropagation();
                onReset();
              }}
            >
              <RotateCcw className="h-3 w-3 mr-1" />
              Limpiar
            </Button>
          )}
          {isOpen ? (
            <ChevronUp className="h-4 w-4 text-gray-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-gray-400" />
          )}
        </div>
      </CardHeader>

      {isOpen && (
        <CardContent className="pt-0 pb-4 px-4 space-y-4">
          {/* Combustible */}
          <div className="space-y-2">
            <Label className="text-xs text-gray-400 uppercase tracking-wider">Tipo de combustible</Label>
            <Select value={selectedFuel} onValueChange={onFuelChange} disabled={isLoading || fuels.length === 0}>
              <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-200 focus:ring-cyan-500/30">
                <SelectValue placeholder="Seleccionar combustible" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700 max-h-72">
                {fuels.map((fuel) => (
                  <SelectItem
                    key={fuel.key}
                    value={fuel.key}
                    className="text-gray-200 focus:bg-gray-700 focus:text-gray-100"
                  >
                    <div className="flex items-center gap-2">
                      <span>{fuel.label}</span>
                      <Badge className={`text-[10px] px-1.5 py-0 ${getFuelCategoryBadge(fuel.category)}`}>
                        {fuel.category}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Provincia y Municipio */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label className="text-xs text-gray-400 uppercase tracking-wider">Provincia</Label>
              <Select value={provinceSelectValue} onValueChange={handleProvinceChange} disabled={isLoading}>
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-200 focus:ring-cyan-500/30">
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700 max-h-60">
                  <SelectItem value={ALL_VALUE} className="text-gray-400">Todas las provincias</SelectItem>
                  {provinces.map((province) => (
                    <SelectItem
                      key={province}
                      value={province}
                      className="text-gray-200 focus:bg-gray-700 focus:text-gray-100"
                    >
                      {province}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-gray-400 uppercase tracking-wider">Municipio</Label>
              <Select
                value={municipalitySelectValue}
                onValueChange={handleMunicipalityChange}
                disabled={isLoading || !selectedProvince}
              >
                <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-200 focus:ring-cyan-500/30">
                  <SelectValue placeholder={selectedProvince ? "Todos" : "Selecciona provincia"} />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700 max-h-60">
                  <SelectItem value={ALL_VALUE} className="text-gray-400">Todos los municipios</SelectItem>
                  {municipalities.map((municipality) => (
                    <SelectItem
                      key={municipality}
                      value={municipality}
                      className="text-gray-200 focus:bg-gray-700 focus:text-gray-100"
                    >
                      {municipality}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Marca */}
          <div className="space-y-2">
            <Label className="text-xs text-gray-400 uppercase tracking-wider">Rótulo / Marca</Label>
            <Select value={brandSelectValue} onValueChange={handleBrandChange} disabled={isLoading}>
              <SelectTrigger className="bg-gray-800/50 border-gray-700 text-gray-200 focus:ring-cyan-500/30">
                <SelectValue placeholder="Todas las marcas" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700 max-h-60">
                <SelectItem value={ALL_VALUE} className="text-gray-400">Todas las marcas</SelectItem>
                {brands.map((brand) => (
                  <SelectItem
                    key={brand}
                    value={brand}
                    className="text-gray-200 focus:bg-gray-700 focus:text-gray-100"
                  >
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Búsqueda */}
          <div className="space-y-2">
            <Label className="text-xs text-gray-400 uppercase tracking-wider">Búsqueda</Label>
            <Input
              type="text"
              placeholder="Buscar por estación, dirección, localidad..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              disabled={isLoading}
              className="bg-gray-800/50 border-gray-700 text-gray-200 placeholder:text-gray-500 focus:ring-cyan-500/30"
            />
          </div>
        </CardContent>
      )}
    </Card>
  );
}
