# Prompt para Cursor - Aplicación BPO SGP

## Información General del Proyecto

**Nombre del Proyecto:** BPO SGP (Sistema de Gestión Profesional)  
**Nombre del Directorio:** bpo-sgp  
**Ruta del Proyecto:** C:\Knows Proyects\BpoAiCourses\bpo-sgp\front  
**Desarrollador:** Programador latino estudiando desarrollo web  

## Stack Tecnológico Requerido

- **Frontend:** React 18+ con Vite y TypeScript
- **Formularios:** React Hook Form
- **Gestión de Estado:** React Context
- **UI Framework:** Ant Design + Tailwind CSS
- **Internacionalización:** Soporte para 4 idiomas (Español, Inglés, Chino Simplificado, Portugués)
- **Ruteo:** React Router DOM

## Características de Desarrollo

- **Código limpio con comentarios en español**
- **Funciones sencillas y fáciles de entender**
- **Componentes modulares y reutilizables**
- **Tipado estricto con TypeScript**
- **Responsive design**

## Arquitectura de la Aplicación

### Estructura de carpetas recomendada:
```
src/
├── components/
│   ├── common/
│   ├── forms/
│   ├── modals/
│   └── layout/
├── contexts/
├── hooks/
├── locales/
│   ├── es.json
│   ├── en.json
│   ├── zh.json
│   └── pt.json
├── pages/
├── services/
├── types/
├── utils/
└── constants/
```

## Sistema de Autenticación

**Implementar pantalla de login con validación de usuarios:**
- **Usuario Sistemas:** admin / toor
- **Usuario Administrativo:** user / 1234
- **Almacenar sesión en localStorage**
- **Redireccionar según tipo de usuario**

## Layout Principal

### Header (Cabecera)
- **Izquierda:** Logo del suscriptor (usar variable ENV)
- **Centro:** Nombre de la aplicación "BPO SGP"
- **Derecha:** Iconos de perfil, notificaciones y selector de idioma

### Menú Principal
**Separar en dos secciones principales:**
1. **Maestros de Sistema** (solo admin)
2. **Maestros de Usuario** (admin y user)

### Dashboard Principal
**Crear dashboard compacto con las siguientes métricas en cards:**
- Tareas Activas: 1 (En progreso)
- Empleados: 2 (Registrados)
- Distritos: 2 (Activos)
- Tareas Completadas: 1 (Finalizadas)

## Entidades y Tipos TypeScript

### Variables de Entorno para Suscriptor
```typescript
// Usar en .env y types
VITE_SUSCRIPTOR_ID=
VITE_SUSCRIPTOR_NOMBRE=
VITE_SUSCRIPTOR_FANTASIA=
VITE_SUSCRIPTOR_LOGO=
// ... resto de campos del suscriptor
```

### Tipos TypeScript a implementar:

```typescript
// Empresas
interface Empresa {
  id: string; // UUIDV7
  id_suscriptor: string;
  descripcion: string;
  cuil_cuit: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at?: string;
}

// Empleados
interface Empleado {
  id: string;
  id_suscriptor: string;
  nombre: string;
  tiene_licencia: boolean;
  licencia_categoria?: 'A1'|'A2'|'A3'|'A4'|'B1'|'B2'|'B3'|'B4'|'C1'|'C2'|'C3'|'D'|'E';
  licencia_vencimiento?: string;
  tipo_empleado: 'directo'|'contratista'|'subcontratista';
  empresa_contratista_id?: string;
  documento_identidad: string;
  tipo_documento: 'dni'|'pasaporte'|'cedula';
  fecha_ingreso: string;
  estado: 'activo'|'inactivo'|'licencia';
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at?: string;
}

// Distritos
interface Distrito {
  id: string;
  id_suscriptor: string;
  nombre: string;
  descripcion?: string;
  responsable_id: string;
  codigo_interno: string;
  activo: boolean;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at?: string;
}

// Sectores
interface Sector {
  id: string;
  id_distrito: string;
  nombre: string;
  descripcion?: string;
  responsable_id?: string;
  codigo_interno: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at?: string;
}

// Tareas
interface Tarea {
  id: string;
  id_empresa: string;
  numero_interno: string;
  titulo: string;
  descripcion: string;
  id_distrito: string;
  id_sector: string;
  gps_latitud: number;
  gps_longitud: number;
  tipo_necesidad: 'Plomería'|'Electricidad'|'Estructural'|'Gas'|'Climatización'|'Servicios de Internet y Comunicaciones'|'Limpieza'|'Jardinería'|'Pintura y revestimientos'|'Carpintería'|'Cerrajería'|'Albañilería y construcción menor'|'Vidriería'|'Seguridad'|'Control de plagas'|'Mobiliario y equipamiento'|'Mantenimiento informático'|'Sistemas de agua y drenaje'|'Mantenimiento de ascensores y montacargas'|'Servicios generales/auxiliares';
  id_solicitante: string;
  id_asignado?: string;
  email_contacto?: string;
  telefono_contacto?: string;
  telefono_interno: string;
  telefono_tetra: string;
  fecha_solicitud: string;
  fecha_programada?: string;
  fecha_inicio?: string;
  fecha_completada?: string;
  estado: 'borrador'|'pendiente'|'asignada'|'en_progreso'|'en_revision'|'completada'|'cancelada'|'en_espera';
  prioridad: 'baja'|'normal'|'alta'|'critica';
  operario_foto_video: Array<{url: string; descripcion?: string}>;
  operario_observ: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at?: string;
}

// TareasArchivos
interface TareaArchivo {
  id: string;
  id_tarea: string;
  nombre_archivo: string;
  ruta_archivo: string;
  tipo_archivo: string;
  tamaño: number;
  descripcion?: string;
  updated_at: string;
  updated_by: string;
}
```

## Funcionalidades Específicas

### 1. Sistema de Autenticación
- **Componente LoginForm** con validación React Hook Form
- **Context para manejo de usuario autenticado**
- **ProtectedRoute component**
- **Logout functionality**

### 2. Dashboard Principal
- **4 cards con métricas principales**
- **Gráficos simples (opcional)**
- **Acceso rápido a funciones principales**

### 3. Gestión de Entidades (CRUD con Modales)
- **Tabla listado con Ant Design Table**
- **Modal para crear/editar**
- **Confirmación para eliminar**
- **Formularios con validación**

### 4. Internacionalización
- **Hook useTranslation personalizado**
- **Selector de idioma en header**
- **Persistencia en localStorage**
- **Archivos JSON para cada idioma**

### 5. Servicios Mock
```typescript
// Crear servicios mock para cada entidad
class EmpleadoService {
  static async getAll(): Promise<Empleado[]> {
    // Mock data aquí
  }
  
  static async create(empleado: Partial<Empleado>): Promise<Empleado> {
    // Mock creation
  }
  
  static async update(id: string, empleado: Partial<Empleado>): Promise<Empleado> {
    // Mock update
  }
  
  static async delete(id: string): Promise<void> {
    // Mock delete
  }
}
```

## Componentes Principales a Crear

### Layout Components
1. **MainLayout** - Layout principal con header y sidebar
2. **Header** - Cabecera con logo, título e iconos
3. **Sidebar** - Menú lateral navegable

### Form Components
4. **LoginForm** - Formulario de login
5. **EmpleadoForm** - CRUD de empleados
6. **EmpresaForm** - CRUD de empresas
7. **DistritoForm** - CRUD de distritos
8. **SectorForm** - CRUD de sectores
9. **TareaForm** - CRUD de tareas

### Modal Components
10. **ConfirmModal** - Modal de confirmación genérico
11. **EntityModal** - Modal genérico para CRUD

### Page Components
12. **Dashboard** - Página principal con métricas
13. **EmpleadosPage** - Gestión de empleados
14. **EmpresasPage** - Gestión de empresas
15. **DistritosPage** - Gestión de distritos
16. **SectoresPage** - Gestión de sectores
17. **TareasPage** - Gestión de tareas

## Configuración de Proyecto

### Package.json dependencies requeridas:
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "react-hook-form": "^7.43.0",
    "antd": "^5.2.0",
    "tailwindcss": "^3.2.0",
    "@types/react": "^18.0.27",
    "@types/react-dom": "^18.0.10",
    "typescript": "^4.9.4",
    "vite": "^4.1.0"
  }
}
```

### Configuración Tailwind + Ant Design
- **Configurar tailwind.config.js** para no conflictuar con Ant Design
- **Usar principalmente Ant Design para componentes UI**
- **Tailwind para spacing, responsive y utilidades**

## Instrucciones Específicas para Cursor

1. **Generar estructura completa de carpetas y archivos iniciales**
2. **Configurar Vite con TypeScript y todas las dependencias**
3. **Implementar sistema de autenticación básico primero**
4. **Crear layout principal con header y menú lateral**
5. **Implementar dashboard con las 4 métricas mostradas**
6. **Generar servicios mock con datos realistas**
7. **Crear formularios CRUD para cada entidad con modales**
8. **Implementar sistema de internacionalización**
9. **Añadir validaciones en formularios**
10. **Asegurar responsive design**

## Datos Mock Iniciales

### Empleados (2 registrados):
- Juan Pérez - Activo - Tipo: Directo
- María González - Activa - Tipo: Contratista

### Distritos (2 activos):
- Distrito Norte - Responsable: Juan Pérez
- Distrito Sur - Responsable: María González

### Tareas:
- 1 En progreso
- 1 Completada

### Empresas:
- Funcional Kids - CUIT: 27276695091

## Notas Adicionales

- **Comentarios en español en todo el código**
- **Funciones simples y comprensibles**
- **Manejo de errores básico**
- **Loading states en operaciones async**
- **Notificaciones de éxito/error con Ant Design**

## Referencias Visuales

Usar la imagen del dashboard proporcionada como referencia para:
- Colores del tema
- Disposición de elementos
- Estilo de las cards de métricas
- Estructura del menú lateral
- Iconografía general

¡Genera toda la aplicación siguiendo estas especificaciones exactas!