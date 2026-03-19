# Guía de Contribución

¡Gracias por tu interés en contribuir a Gasolineras España! 🎉

## 🚀 Cómo contribuir

### Reportar bugs

Si encuentras un bug, por favor abre un [issue](https://github.com/smouj/gasolineras-espana/issues) con:

- Una descripción clara del problema
- Pasos para reproducirlo
- Comportamiento esperado vs actual
- Capturas de pantalla (si aplica)
- Tu entorno (navegador, sistema operativo)

### Sugerir mejoras

Las sugerencias de mejoras son bienvenidas. Abre un issue con:

- Una descripción clara de la mejora
- Por qué sería útil
- Posible implementación (si tienes ideas)

### Pull Requests

1. **Fork** el repositorio
2. **Clona** tu fork localmente
   ```bash
   git clone https://github.com/tu-usuario/gasolineras-espana.git
   ```
3. **Crea una rama** para tu feature
   ```bash
   git checkout -b feature/mi-nueva-funcionalidad
   ```
4. **Haz tus cambios** y commit
   ```bash
   git commit -m "feat: añade nueva funcionalidad"
   ```
5. **Push** a tu fork
   ```bash
   git push origin feature/mi-nueva-funcionalidad
   ```
6. **Abre un Pull Request**

## 📝 Convenciones de commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

| Tipo | Descripción |
|------|-------------|
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de bug |
| `docs` | Cambios en documentación |
| `style` | Cambios de estilo (formato, etc.) |
| `refactor` | Refactorización de código |
| `perf` | Mejoras de rendimiento |
| `test` | Añadir/modificar tests |
| `chore` | Cambios en build, CI, etc. |

Ejemplos:
```
feat: añade filtro por horario de apertura
fix: corrige error en carga de municipios
docs: actualiza README con nuevas instrucciones
style: mejora espaciado en tarjetas de estaciones
```

## 🎨 Estilo de código

- **TypeScript**: Tipado estricto
- **ESLint**: Configuración de Next.js
- **Prettier**: Formato automático
- **Componentes**: Funcionales con hooks
- **Imports**: Absolutos con `@/`

### Ejemplo de componente

```tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import type { MyProps } from '@/types';

export default function MyComponent({ prop }: MyProps) {
  const [state, setState] = useState(false);

  return (
    <div className="flex items-center gap-4">
      <Button onClick={() => setState(!state)}>
        {state ? 'Activo' : 'Inactivo'}
      </Button>
    </div>
  );
}
```

## 🧪 Testing

Antes de hacer PR, asegúrate de que:

```bash
# El código compila
bun run lint

# No hay errores de tipos
bun run build
```

## 📋 Checklist para PRs

- [ ] El código sigue las convenciones del proyecto
- [ ] He probado los cambios localmente
- [ ] La documentación está actualizada (si aplica)
- [ ] Los commits siguen las convenciones
- [ ] No hay errores de lint

## 🤝 Código de conducta

- Sé respetuoso e inclusivo
- Acepta críticas constructivas
- Enfócate en lo mejor para la comunidad
- Muestra empatía hacia otros

---

¡Gracias por contribuir! 💪
