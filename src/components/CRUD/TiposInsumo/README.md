# Tipo de Insumo - Entidad del Sistema

## Descripción
La entidad **Tipo de Insumo** representa la clasificación más específica de los insumos utilizados en el sistema de gestión de BPO SGP. Esta entidad establece una jerarquía de tres niveles: Familia → Producto → Tipo de Insumo.

## Estructura de la Entidad

### Campos
- **id**: UUIDv7 autogenerado (identificador único)
- **familia_id**: UUIDv7 (referencia a FamiliaInsumo)
- **producto_id**: UUIDv7 (referencia a ProductoInsumo)
- **nombre**: VARCHAR(50) (nombre descriptivo del tipo de insumo)
- **activo**: BOOLEAN (estado de activación)

### Relaciones
- **FamiliaInsumo**: Relación muchos a uno con la familia del insumo
- **ProductoInsumo**: Relación muchos a uno con el producto específico

## Jerarquía de Clasificación

```
Familia de Insumo
    └── Producto de Insumo
            └── Tipo de Insumo
```

### Ejemplos de Jerarquía

1. **AUTOADHESIVOS** (Familia)
   - **PAPELES** (Producto)
     - ENOLOGICOS (Tipo)
     - ESPECIALES (Tipo)
     - ILUSTRACION (Tipo)
     - ILUSTRACOTE (Tipo)
     - PAPEL OBRA BLANCO (Tipo)
     - PAPEL OBRA METALIZADO (Tipo)
     - PAPEL TERMICO (Tipo)
     - SEGURIDAD (Tipo)
     - POLIPROPILENO VOID (Tipo)

2. **EMPAQUE** (Familia)
   - **CAJAS** (Producto)
     - CAJA ALETAS 265x245x135 90 LIBRAS (Tipo)
     - CAJA ALETAS 300x265x135 90 LIBRAS (Tipo)
     - CAJA ALETAS 395x245x135 90 LIBRAS (Tipo)
     - CAJA TELESCOPICA 5 RESMAS 360x220x220 120 L (Tipo)

3. **TINTAS** (Familia)
   - **FLEXO AGUA** (Producto)
     - CATALIZADOR FLEXO AGUA (Tipo)
     - REDUCTOR FLEXO AGUA (Tipo)
     - AGENTE NIVELANTE FLEXO UV (Tipo)
     - TINTA FLEXO AGUA COLOR PANTONE BASICO (Tipo)

## Componentes del Sistema

### 1. TiposInsumosModal.tsx
Modal principal que gestiona la visualización, filtrado y operaciones CRUD de los tipos de insumo.

**Características:**
- Tabla de datos con paginación
- Filtros por nombre, familia y producto
- Operaciones de crear, editar, eliminar y activar/desactivar
- Integración con el sistema de idiomas
- Diseño responsive

**Funcionalidades:**
- `handleSave`: Guarda o actualiza un tipo de insumo
- `handleEdit`: Abre el formulario en modo edición
- `handleDelete`: Elimina un tipo de insumo
- `handleToggleActive`: Activa/desactiva un tipo de insumo
- Filtrado en tiempo real por múltiples criterios

### 2. TipoInsumoForm.tsx
Formulario para crear y editar tipos de insumo.

**Características:**
- Validación de campos obligatorios
- Filtrado automático de productos según la familia seleccionada
- Validación de longitud máxima (50 caracteres)
- Generación automática de UUIDv7 para nuevos registros

**Validaciones:**
- Nombre: obligatorio, máximo 50 caracteres
- Familia: obligatoria
- Producto: obligatorio (dependiente de la familia)

### 3. TiposInsumosModal.css
Estilos CSS para el modal principal.

**Características:**
- Diseño moderno con gradientes
- Responsive design para múltiples dispositivos
- Animaciones y transiciones suaves
- Estados visuales para elementos activos/inactivos

## Datos de Ejemplo

El sistema incluye 59 tipos de insumo predefinidos organizados en las siguientes categorías principales:

- **AUTOADHESIVOS**: 16 tipos
- **EMPAQUE**: 10 tipos
- **FOILS PARA STAMPING**: 2 tipos
- **LAMINADOS**: 2 tipos
- **MATERIALES**: 2 tipos
- **NO INFORMA**: 1 tipo
- **PAPELES**: 2 tipos
- **PAPELES TERMICOS AUTOADHESIVOS**: 1 tipo
- **PAPELES TERMICOS SIN ADHESIVO**: 1 tipo
- **PLANCHAS DE IMPRESIÓN**: 1 tipo
- **SINTETICOS**: 1 tipo
- **TINTAS**: 20 tipos

## Uso del Sistema

### Abrir el Modal
```tsx
import TiposInsumosModal from './components/CRUD/TiposInsumo/TiposInsumosModal';

// En tu componente
const [isModalOpen, setIsModalOpen] = useState(false);

<TiposInsumosModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  familias={familiasData}
  productos={productosData}
/>
```

### Datos Requeridos
El modal requiere que se pasen las siguientes props:
- `familias`: Array de FamiliaInsumo para los filtros y formularios
- `productos`: Array de ProductoInsumo para los filtros y formularios

## Convenciones del Proyecto

### IDs
- Todos los IDs utilizan UUIDv7 como especificado en las convenciones del proyecto
- Los IDs de ejemplo siguen el patrón: `01920001-XXXX-7b00-b201-200001000XXX`

### Estilos
- Los headers de formularios utilizan el gradiente `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Diseño responsive con breakpoints en 1024px, 768px y 640px
- Uso de Tailwind CSS classes para consistencia

### Internacionalización
- Integración completa con el sistema de idiomas del proyecto
- Textos en español como fallback
- Soporte para múltiples idiomas (es, en, pt, zh)

## Mantenimiento

### Agregar Nuevos Tipos
1. Agregar el nuevo registro en el array `datosEjemplo` del modal
2. Asegurar que los UUIDs sean únicos y sigan el patrón establecido
3. Verificar que las referencias a familia_id y producto_id sean válidas

### Modificar Estructura
1. Actualizar la interfaz `TipoInsumo` en `src/types/index.ts`
2. Modificar el formulario para incluir nuevos campos
3. Actualizar la tabla del modal para mostrar nuevos campos
4. Ajustar los filtros si es necesario

## Dependencias

- React 18+
- TypeScript
- Sistema de idiomas del proyecto
- Tipos definidos en `src/types/index.ts`
- Estilos CSS personalizados
