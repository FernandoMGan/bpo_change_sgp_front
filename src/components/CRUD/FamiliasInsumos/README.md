# 🎯 Gestor de Familias de Insumos

## Descripción
Sistema completo de gestión CRUD para las familias de insumos del sistema BPO SGP. Permite crear, leer, actualizar y eliminar familias de insumos con validaciones, búsqueda y filtros.

## 🏗️ Estructura de la Entidad

```typescript
interface FamiliaInsumo {
  id: string;        // UUID v7 autogenerado
  nombre: string;    // VARCHAR(25) - Máximo 25 caracteres
  activo: boolean;   // Estado activo/inactivo
}
```

## 📁 Componentes

### 1. **FamiliasInsumosModal.tsx**
Modal principal que gestiona la lista de familias de insumos.

**Características:**
- ✅ Lista todas las familias con paginación
- ✅ Búsqueda en tiempo real por nombre
- ✅ Filtros por estado (activo/inactivo)
- ✅ Botones de acción (editar/eliminar)
- ✅ Diseño responsive
- ✅ Integración con sistema de idiomas

**Props:**
```typescript
interface FamiliasInsumosModalProps {
  estaAbierto: boolean;      // Controla visibilidad del modal
  cerrarModal: () => void;   // Función para cerrar el modal
}
```

### 2. **FamiliaInsumoForm.tsx**
Formulario para crear y editar familias de insumos.

**Características:**
- ✅ Validaciones de formulario
- ✅ Campos requeridos
- ✅ Límite de caracteres (25)
- ✅ Checkbox para estado activo
- ✅ Manejo de errores
- ✅ Diseño responsive

**Props:**
```typescript
interface FamiliaInsumoFormProps {
  familia?: FamiliaInsumo;                    // Familia a editar (opcional)
  onSave: (familia: FamiliaInsumo) => void;  // Callback al guardar
  onCancel: () => void;                       // Callback al cancelar
}
```

### 3. **FamiliasInsumosModal.css**
Estilos del modal principal.

**Características:**
- ✅ Diseño moderno y limpio
- ✅ Colores consistentes con el proyecto
- ✅ Responsive design
- ✅ Animaciones y transiciones
- ✅ Importa estilos compartidos

### 4. **FamiliaInsumoForm.css**
Estilos del formulario.

**Características:**
- ✅ Overlay modal
- ✅ Formulario centrado
- ✅ Inputs estilizados
- ✅ Botones con estados hover
- ✅ Responsive design

## 🚀 Funcionalidades Implementadas

### CRUD Completo
- **Crear:** Nueva familia con validaciones
- **Leer:** Lista con búsqueda y filtros
- **Actualizar:** Edición de familias existentes
- **Eliminar:** Eliminación con confirmación

### Búsqueda y Filtros
- Búsqueda en tiempo real por nombre
- Filtros por estado activo/inactivo
- Separación visual de familias activas e inactivas

### Validaciones
- Campo nombre requerido
- Máximo 25 caracteres
- Feedback inmediato al usuario

### UX/UI
- Diseño responsive (768px, 640px)
- Iconos intuitivos (Feather Icons)
- Estados hover y focus
- Transiciones suaves

## 📊 Datos de Ejemplo

El sistema incluye **17 familias predefinidas**:

### Familias Activas (15)
- AUTOADHESIVOS
- BARNICES ADHESIVOS
- EMPAQUE
- FOILS PARA STAMPING
- LAMINADOS
- MATERIALES
- PAPELES
- PAPELES OBRA S/ADH.
- PAPELES TERMICOS AUTOADHESIVOS
- PAPELES TERMICOS SIN ADHESIVO
- PLANCHAS DE IMPRESIÓN
- SINTETICOS
- SULFITOS
- TINTAS
- TINTAS OFFSET PASTA UV

### Familias Inactivas (2)
- MATERIALES OBSOLETOS
- INSUMOS DESCONTINUADOS

## 💻 Uso

### Implementación Básica
```tsx
import FamiliasInsumosModal from './CRUD/FamiliasInsumos/FamiliasInsumosModal';

const MiComponente = () => {
  const [modalAbierto, setModalAbierto] = useState(false);

  return (
    <>
      <button onClick={() => setModalAbierto(true)}>
        Gestionar Familias de Insumos
      </button>
      
      <FamiliasInsumosModal
        estaAbierto={modalAbierto}
        cerrarModal={() => setModalAbierto(false)}
      />
    </>
  );
};
```

### Con Manejo de Datos
```tsx
const [familias, setFamilias] = useState<FamiliaInsumo[]>([]);

const handleSave = (familia: FamiliaInsumo) => {
  // Lógica para guardar en base de datos
  console.log('Guardando familia:', familia);
};

const handleDelete = (id: string) => {
  // Lógica para eliminar de base de datos
  setFamilias(prev => prev.filter(f => f.id !== id));
};
```

## 🎨 Personalización

### Colores del Tema
```css
:root {
  --background-color-titules: #667eea;
  --background-color-tablas-cabecera: #764ba2;
}
```

### Gradientes
```css
.BackGroundColorForm {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
}
```

## 🔧 Dependencias

- **React:** Hooks (useState, useEffect)
- **React Icons:** Feather Icons (FiEdit, FiPlus, FiSearch, FiTrash2, FiX)
- **CSS:** Estilos modulares y responsive
- **TypeScript:** Tipado estático completo

## 📱 Responsive Design

### Breakpoints
- **Desktop:** > 768px
- **Tablet:** 640px - 768px
- **Mobile:** < 640px

### Adaptaciones
- Layout de columnas adaptativo
- Botones de ancho completo en móvil
- Tabla con scroll horizontal
- Formulario optimizado para touch

## 🌐 Internacionalización

Integrado con el sistema de idiomas del proyecto:
```tsx
const { obtenerTexto } = usarTiendaIdioma();

// Uso
obtenerTexto('gestionar_familias_insumos')
obtenerTexto('nueva_familia_insumo')
obtenerTexto('editar_familia_insumo')
```

## 🚨 Consideraciones

### Performance
- Re-renders optimizados
- Filtrado eficiente de datos
- Lazy loading de componentes

### Accesibilidad
- Labels semánticos
- ARIA attributes
- Navegación por teclado
- Contraste adecuado

### Seguridad
- Validación de entrada
- Sanitización de datos
- Confirmaciones para acciones destructivas

## 📝 Changelog

### v2.0.0 (Actual)
- ✅ Refactorización completa del código
- ✅ Estilos consistentes con patrón Unidades
- ✅ Mejoras en UX/UI
- ✅ Documentación completa
- ✅ Ejemplo de uso actualizado

### v1.0.0 (Anterior)
- ✅ Implementación básica CRUD
- ✅ Funcionalidades core
- ✅ Estilos básicos

## 🤝 Contribución

Para contribuir al desarrollo:
1. Mantener consistencia con el patrón de Unidades
2. Seguir las convenciones de nomenclatura
3. Incluir validaciones apropiadas
4. Probar en diferentes dispositivos
5. Documentar cambios significativos

## 📞 Soporte

Para dudas o problemas:
- Revisar la documentación
- Consultar ejemplos de uso
- Verificar la consola del navegador
- Revisar logs de estado

---

**Desarrollado para BPO SGP** 🚀
