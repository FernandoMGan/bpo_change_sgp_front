# Configuración del Sistema

Este directorio contiene los archivos de configuración global del sistema que se utilizan en toda la aplicación.

## Archivos de Configuración

### `parametrosSistema.ts`
Archivo principal que contiene las variables de configuración del sistema.

**Contenido actual:**
- `BackGroundColorForm`: Gradiente para headers de formularios
- `BackGroundColorTitules`: Gradiente para títulos de secciones
- `BackGroundColorTablasCabecera`: Gradiente para cabeceras de tablas

**Características:**
- ✅ Tipado con TypeScript
- ✅ Constantes inmutables (`as const`)
- ✅ Funciones de acceso tipadas
- ✅ Documentación completa
- ✅ Escalable para futuras configuraciones

## Uso en la Aplicación

### Importación Básica
```typescript
import { PARAMETROS_SISTEMA } from '../config/parametrosSistema';
```

### Uso Directo
```typescript
const miEstilo = {
  background: PARAMETROS_SISTEMA.BackGroundColorForm
};
```

### Función de Acceso
```typescript
import { obtenerParametro } from '../config/parametrosSistema';

const color = obtenerParametro('BackGroundColorForm');
```

### Variables CSS
```typescript
useEffect(() => {
  document.documentElement.style.setProperty(
    '--background-color-form', 
    PARAMETROS_SISTEMA.BackGroundColorForm
  );
}, []);
```

## Estructura de Archivos

```
src/config/
├── parametrosSistema.ts          # Variables principales del sistema
├── ejemploUsoParametros.md       # Documentación de uso
└── README.md                     # Este archivo
```

## Ventajas de esta Configuración

1. **Centralización**: Todos los parámetros en un solo lugar
2. **Consistencia**: Mismos valores en toda la aplicación
3. **Mantenibilidad**: Cambios en un lugar se reflejan en toda la app
4. **Tipado**: TypeScript proporciona autocompletado y validación
5. **Escalabilidad**: Fácil agregar nuevos parámetros
6. **Reutilización**: Los parámetros se pueden usar en cualquier componente

## Agregar Nuevos Parámetros

Para agregar un nuevo parámetro al sistema:

1. **Agregar en `parametrosSistema.ts`:**
```typescript
export const PARAMETROS_SISTEMA = {
  // ... parámetros existentes
  NuevoParametro: 'valor',
} as const;
```

2. **Documentar su uso** en `ejemploUsoParametros.md`

3. **Aplicar en componentes** según sea necesario

## Ejemplos de Uso

### En Componentes React
```typescript
import { PARAMETROS_SISTEMA } from '../config/parametrosSistema';

const MiComponente = () => {
  return (
    <div style={{ background: PARAMETROS_SISTEMA.BackGroundColorForm }}>
      Contenido
    </div>
  );
};
```

### En Archivos CSS
```css
.form-header {
  background: var(--background-color-form);
}
```

### Con styled-components
```typescript
import styled from 'styled-components';
import { PARAMETROS_SISTEMA } from '../config/parametrosSistema';

const StyledHeader = styled.div`
  background: ${PARAMETROS_SISTEMA.BackGroundColorForm};
`;
```

## Convenciones de Nomenclatura

- **PascalCase** para nombres de parámetros
- **Descriptivo** y específico
- **Agrupado** por funcionalidad
- **Documentado** con comentarios

## Futuras Expansiones

El sistema está diseñado para expandirse fácilmente con:

- Configuraciones de paginación
- Límites de registros
- Configuraciones de idioma
- Zonas horarias
- Configuraciones de tema
- Parámetros de validación
- Configuraciones de API

## Mantenimiento

- Revisar regularmente los parámetros existentes
- Documentar cambios en nuevos parámetros
- Mantener consistencia en toda la aplicación
- Actualizar ejemplos cuando sea necesario
