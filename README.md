# ⛽ Gasolineras España - Precios de Carburantes en Tiempo Real

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Panel interactivo con los precios de carburantes de todas las gasolineras de España. Datos oficiales del **Ministerio para la Transición Ecológica y el Reto Demográfico**.

<img width="1148" height="528" alt="image" src="https://github.com/user-attachments/assets/afea90c3-ab45-4356-a636-64506ec51823" />

## ✨ Características

- 🗺️ **Mapa interactivo** - Visualiza todas las gasolineras de España en un mapa con colores según el precio
- 🔍 **Filtros avanzados** - Filtra por tipo de combustible, provincia, municipio y marca
- 📊 **Estadísticas en tiempo real** - Precio mínimo, máximo, medio y distribución
- 🏆 **Ranking de estaciones** - Lista ordenada por precio de menor a mayor
- 📍 **Geolocalización** - Encuentra gasolineras cerca de tu ubicación
- 🧭 **Navegación GPS** - Enlaces directos a Google Maps para llegar a cada estación
- 📱 **Diseño responsive** - Optimizado para escritorio, tablet y móvil
- 🌙 **Tema oscuro** - Interfaz moderna con tema oscuro profesional

## 🚀 Demo en vivo

Visita la demo: [gasolineras-espana.vercel.app](https://gasolineras-espana.vercel.app)

## 🛠️ Tecnologías

| Tecnología | Uso |
|------------|-----|
| [Next.js 16](https://nextjs.org/) | Framework React con App Router |
| [TypeScript](https://www.typescriptlang.org/) | Tipado estático |
| [Tailwind CSS 4](https://tailwindcss.com/) | Estilos utilitarios |
| [shadcn/ui](https://ui.shadcn.com/) | Componentes UI |
| [Leaflet](https://leafletjs.com/) | Mapas interactivos |
| [Recharts](https://recharts.org/) | Gráficos |
| [Zustand](https://zustand-demo.pmnd.rs/) | Estado global |
| [Lucide Icons](https://lucide.dev/) | Iconos |

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ o Bun
- npm, yarn, pnpm o bun

### Pasos

1. **Clona el repositorio**

```bash
git clone https://github.com/smouj/gasolineras-espana.git
cd gasolineras-espana
```

2. **Instala las dependencias**

```bash
# Con bun (recomendado)
bun install

# O con npm
npm install
```

3. **Inicia el servidor de desarrollo**

```bash
bun run dev
# o
npm run dev
```

4. **Abre tu navegador**

```
http://localhost:3000
```

## 📖 Uso

### Filtros

1. **Tipo de combustible**: Selecciona entre Gasolina 95, Gasolina 98, Gasóleo A, Gasóleo Premium, GLP, GNC, etc.
2. **Provincia**: Filtra por una provincia específica de España
3. **Municipio**: Filtra por municipio (se habilita al seleccionar provincia)
4. **Marca**: Filtra por rótulo/marca (Repsol, Cepsa, BP, etc.)
5. **Búsqueda**: Busca por nombre, dirección o localidad

### Mapa

- 🟢 **Verde**: Precio bajo (15% inferior del rango)
- 🟡 **Amarillo**: Precio medio
- 🔴 **Rojo**: Precio alto (15% superior del rango)

Haz clic en una estación para ver:
- Precio actualizado
- Dirección completa
- Horario de apertura
- Enlace a Google Maps
- Botón "Cómo llegar"

## 🔌 API

El proyecto consume datos de la API oficial del Gobierno de España:

```
https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/
```

### Endpoint local

```
GET /api/gasolineras
```

Parámetros de consulta:
- `fuel` - Tipo de combustible (ej: "Precio Gasolina 95 E5")
- `province` - Provincia (ej: "Madrid")
- `municipality` - Municipio (ej: "Madrid")
- `brand` - Marca (ej: "REPSOL")
- `search` - Búsqueda de texto

## 📁 Estructura del proyecto

```
gasolineras-espana/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── gasolineras/
│   │   │       └── route.ts      # API endpoint
│   │   ├── globals.css           # Estilos globales
│   │   ├── layout.tsx            # Layout principal
│   │   └── page.tsx              # Página principal
│   ├── components/
│   │   ├── gasolineras/
│   │   │   ├── FilterPanel.tsx   # Panel de filtros
│   │   │   ├── GasStationMap.tsx # Mapa interactivo
│   │   │   ├── Header.tsx        # Cabecera
│   │   │   ├── Legend.tsx        # Leyenda de colores
│   │   │   ├── LoadingOverlay.tsx# Overlay de carga
│   │   │   ├── PriceChart.tsx    # Gráfico de precios
│   │   │   ├── QuickSummary.tsx  # Resumen rápido
│   │   │   ├── StationList.tsx   # Lista de estaciones
│   │   │   └── StatsPanel.tsx    # Panel de estadísticas
│   │   └── ui/                   # Componentes shadcn/ui
│   ├── hooks/
│   │   └── use-gasolineras.ts    # Store Zustand
│   └── types/
│       └── gasolineras.ts        # Tipos TypeScript
├── public/
├── prisma/
│   └── schema.prisma
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor, lee [CONTRIBUTING.md](CONTRIBUTING.md) para más detalles.

1. Haz fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añade nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver [LICENSE](LICENSE) para más detalles.

## 📚 Fuente de datos

Los datos de precios de carburantes son obtenidos del portal oficial del Gobierno de España:

**Ministerio para la Transición Ecológica y el Reto Demográfico**
- Portal: [sedeaplicaciones.minetur.gob.es](https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/)
- Frecuencia de actualización: Diaria
- Cobertura: Todas las estaciones de servicio de España

## 🙏 Agradecimientos

- [Gobierno de España](https://www.gobiernodecanarias.org/) por proporcionar los datos abiertos
- [OpenStreetMap](https://www.openstreetmap.org/) y [CARTO](https://carto.com/) por los mapas
- [shadcn/ui](https://ui.shadcn.com/) por los componentes UI

---

Desarrollado con ❤️ en España 🇪🇸
