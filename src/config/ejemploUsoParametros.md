# Ejemplo de Uso de Parámetros del Sistema

## Importación

```typescript
import { PARAMETROS_SISTEMA, obtenerParametro } from '../config/parametrosSistema';
```

## Uso en Componentes React

### 1. Uso Directo en CSS-in-JS

```typescript
const miEstilo = {
  background: PARAMETROS_SISTEMA.BackGroundColorForm,
  // otros estilos...
};
```

### 2. Uso en CSS Modules o CSS Clásico

```css
/* En tu archivo CSS */
.form-header {
  background: var(--background-color-form);
}
```

```typescript
// En tu componente React
useEffect(() => {
  document.documentElement.style.setProperty(
    '--background-color-form', 
    PARAMETROS_SISTEMA.BackGroundColorForm
  );
}, []);
```

### 3. Uso con styled-components

```typescript
import styled from 'styled-components';
import { PARAMETROS_SISTEMA } from '../config/parametrosSistema';

const FormHeader = styled.div`
  background: ${PARAMETROS_SISTEMA.BackGroundColorForm};
  padding: 1rem;
  border-radius: 8px;
`;
```

### 4. Uso con función de acceso

```typescript
const colorFormulario = obtenerParametro('BackGroundColorForm');
```

## Aplicación en Componentes Existentes

### Headers de Formularios
```typescript
// En cualquier formulario
<div className="modal-header" style={{ background: PARAMETROS_SISTEMA.BackGroundColorForm }}>
  <h2>Título del Formulario</h2>
</div>
```

### Títulos de Secciones
```typescript
// En componentes de títulos
<div className="section-title" style={{ background: PARAMETROS_SISTEMA.BackGroundColorTitules }}>
  <h1>Título de Sección</h1>
</div>
```

### Cabeceras de Tablas
```typescript
// En tablas
<thead style={{ background: PARAMETROS_SISTEMA.BackGroundColorTablasCabecera }}>
  <tr>
    <th>Columna 1</th>
    <th>Columna 2</th>
  </tr>
</thead>
```

## Ventajas de Usar Parámetros del Sistema

1. **Consistencia**: Todos los componentes usan los mismos colores
2. **Mantenibilidad**: Cambiar un color en un lugar lo actualiza en toda la app
3. **Tipado**: TypeScript proporciona autocompletado y validación
4. **Escalabilidad**: Fácil agregar nuevos parámetros
5. **Reutilización**: Los parámetros se pueden usar en cualquier parte de la app

## Agregar Nuevos Parámetros

Para agregar un nuevo parámetro:

1. Agregar la variable en `PARAMETROS_SISTEMA`
2. Documentar su uso
3. Aplicar en los componentes necesarios

```typescript
// Ejemplo de nuevo parámetro
BackGroundColorBotones: 'linear-gradient(45deg, #ff6b6b, #ee5a24)',
```
