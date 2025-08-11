// Tipos de datos para la aplicación de gestión profesional
// Definición de interfaces para todas las entidades del sistema

// ========================================
// TIPOS BÁSICOS DEL SISTEMA
// ========================================

// Usuario del sistema
export interface Usuario {
  id: string;           // UUIDV7 autogenerado
  username: string;     // Nombre de usuario para login
  password: string;     // Contraseña (en producción debe estar hasheada)
  nombre: string;       // Nombre completo del usuario
  rol: 'admin' | 'gerencia' | 'usuario'; // Rol del usuario en el sistema
  email: string;        // Email del usuario
  activo: boolean;      // Si el usuario está activo
}

// Estado de autenticación
export interface EstadoAutenticacion {
  usuario: Usuario | null;    // Usuario actual logueado
  autenticado: boolean;       // Si está autenticado
  cargando: boolean;          // Estado de carga
}

// Idioma del sistema
export type Idioma = 'es' | 'en' | 'pt' | 'zh';

// Traducciones
export interface Traducciones {
  es: { [key: string]: string };  // Español
  en: { [key: string]: string };  // Inglés
  pt: { [key: string]: string };  // Portugués
  zh: { [key: string]: string };  // Chino simplificado
}

// ========================================
// ENTIDADES PRINCIPALES DEL SISTEMA
// ========================================

// Ubicación geográfica
export interface Ubicacion {
  direccion: string;        // Dirección completa
  telefono: string;         // Teléfono de contacto
  gps_latitud: number;      // Latitud GPS (-90 a 90)
  gps_longitud: number;     // Longitud GPS (-180 a 180)
  localidad: string;        // Ciudad/localidad
  pais: string;             // Código ISO 3166-1 (3 caracteres)
  codigo_postal: string;    // Código postal
}

// Suscriptor (cliente principal)
export interface Suscriptor {
  id: string;                           // UUIDV7 autogenerado
  nombre: string;                       // Nombre de la empresa
  fantasia: string;                     // Nombre comercial
  ubicacion: Ubicacion;                 // Información de ubicación
  telefono_principal: string;           // Teléfono principal
  email: string;                        // Email de contacto
  instagram: string;                    // Usuario de Instagram
  cuil_cuit: string;                    // CUIL/CUIT
  clave_recuperacion: string;           // Hash de recuperación
  fecha_suscripcion: Date;              // Fecha de suscripción
  fecha_vencimiento: Date;              // Fecha de vencimiento
  estado_suscripcion: 'active' | 'suspended' | 'cancelled'; // Estado
  created_at: Date;                     // Fecha de creación
  created_by: string;                   // Usuario que creó
  updated_at: Date;                     // Fecha de última modificación
  updated_by: string;                   // Usuario que modificó
  deleted_at: Date | null;              // Fecha de eliminación lógica
}

// Empresa
export interface Empresa {
  id: string;               // UUIDV7 autogenerado
  id_suscriptor: string;    // Referencia al suscriptor
  descripcion: string;      // Nombre de la empresa
  cuil_cuit: string;        // CUIL/CUIT de la empresa
  created_at: Date;         // Fecha de creación
  created_by: string;       // Usuario que creó
  updated_at: Date;         // Fecha de última modificación
  updated_by: string;       // Usuario que modificó
  deleted_at: Date | null;  // Fecha de eliminación lógica
}

// Empleado
export interface Empleado {
  id: string;                           // UUIDV7 autogenerado
  id_suscriptor: string;                // Referencia al suscriptor
  nombre: string;                       // Nombre completo
  tiene_licencia: boolean;              // Si tiene licencia de conducir
  licencia_categoria: 'A1' | 'A2' | 'A3' | 'A4' | 'B1' | 'B2' | 'B3' | 'B4' | 'C1' | 'C2' | 'C3' | 'D' | 'E'; // Categoría de licencia
  licencia_vencimiento: Date;           // Fecha de vencimiento de licencia
  tipo_empleado: 'directo' | 'contratista' | 'subcontratista'; // Tipo de empleado
  empresa_contratista_id: string | null; // Empresa contratista (si aplica)
  documento_identidad: string;          // Número de documento
  tipo_documento: 'dni' | 'pasaporte' | 'cedula'; // Tipo de documento
  fecha_ingreso: Date;                  // Fecha de ingreso
  estado: 'activo' | 'inactivo' | 'licencia'; // Estado del empleado
  created_at: Date;                     // Fecha de creación
  created_by: string;                   // Usuario que creó
  updated_at: Date;                     // Fecha de última modificación
  updated_by: string;                   // Usuario que modificó
  deleted_at: Date | null;              // Fecha de eliminación lógica
}

// Distrito
export interface Distrito {
  id: string;               // UUIDV7 autogenerado
  id_suscriptor: string;    // Referencia al suscriptor
  nombre: string;           // Nombre del distrito
  descripcion: string;      // Descripción del distrito
  responsable_id: string;   // Empleado responsable
  codigo_interno: string;   // Código interno del distrito
  activo: boolean;          // Si está activo
  created_at: Date;         // Fecha de creación
  created_by: string;       // Usuario que creó
  updated_at: Date;         // Fecha de última modificación
  updated_by: string;       // Usuario que modificó
  deleted_at: Date | null;  // Fecha de eliminación lógica
}

// Sector
export interface Sector {
  id: string;               // UUIDV7 autogenerado
  id_distrito: string;      // Referencia al distrito
  nombre: string;           // Nombre del sector
  descripcion: string;      // Descripción del sector
  responsable_id: string | null; // Empleado responsable
  codigo_interno: string;   // Código interno del sector
  created_at: Date;         // Fecha de creación
  created_by: string;       // Usuario que creó
  updated_at: Date;         // Fecha de última modificación
  updated_by: string;       // Usuario que modificó
  deleted_at: Date | null;  // Fecha de eliminación lógica
}

// Historial de tarea
export interface HistorialTarea {
  id: string;               // UUIDV7 autogenerado
  id_tarea: string;         // Referencia a la tarea
  operario_id: string;      // Empleado que realizó la acción
  accion: string;           // Descripción de la acción
  fecha: Date;              // Fecha de la acción
  observaciones: string;    // Observaciones adicionales
}

// Archivo multimedia de tarea
export interface ArchivoTarea {
  id: string;               // UUIDV7 autogenerado
  nombre: string;           // Nombre del archivo
  ruta: string;             // Ruta del archivo
  tipo: 'foto' | 'video';   // Tipo de archivo
  observacion: string;      // Observación descriptiva
  fecha_subida: Date;       // Fecha de subida
}

// Tarea
export interface Tarea {
  id: string;                           // UUIDV7 autogenerado
  id_empresa: string;                   // Referencia a la empresa
  numero_interno: string;               // Número interno de la tarea
  titulo: string;                       // Título corto de la tarea
  descripcion: string;                  // Descripción detallada
  id_distrito: string;                  // Distrito donde se realiza
  id_sector: string;                    // Sector específico
  gps_latitud: number;                  // Latitud GPS
  gps_longitud: number;                 // Longitud GPS
  tipo_necesidad: 'Plomería' | 'Electricidad' | 'Estructural' | 'Gas' | 'Climatización' | 'Servicios de Internet y Comunicaciones' | 'Limpieza' | 'Jardinería' | 'Pintura y revestimientos' | 'Carpintería' | 'Cerrajería' | 'Albañilería y construcción menor' | 'Vidriería' | 'Seguridad' | 'Control de plagas' | 'Mobiliario y equipamiento' | 'Mantenimiento informático' | 'Sistemas de agua y drenaje' | 'Mantenimiento de ascensores y montacargas' | 'Servicios generales/auxiliares';
  id_solicitante: string;               // Empleado que solicitó
  id_asignado: string | null;           // Empleado asignado
  email_contacto: string | null;        // Email de contacto
  telefono_contacto: string | null;     // Teléfono de contacto
  telefono_interno: string;             // Teléfono interno
  telefono_tetra: string;               // Teléfono TETRA
  fecha_solicitud: Date;                // Fecha de solicitud
  fecha_programada: Date | null;        // Fecha programada
  fecha_inicio: Date | null;            // Fecha de inicio
  fecha_completada: Date | null;        // Fecha de completado
  estado: 'borrador' | 'pendiente' | 'asignada' | 'en_progreso' | 'en_revision' | 'completada' | 'cancelada' | 'en_espera';
  prioridad: 'baja' | 'normal' | 'alta' | 'critica';
  historial: HistorialTarea[];          // Historial de la tarea
  archivos: ArchivoTarea[];             // Archivos multimedia
  observacion_general: string;          // Observación general del operario
  created_at: Date;                     // Fecha de creación
  created_by: string;                   // Usuario que creó
  updated_at: Date;                     // Fecha de última modificación
  updated_by: string;                   // Usuario que modificó
  deleted_at: Date | null;              // Fecha de eliminación lógica
}

// Archivo de tarea
export interface TareaArchivo {
  id: string;               // UUIDV7 autogenerado
  id_tarea: string;         // Referencia a la tarea
  nombre_archivo: string;   // Nombre del archivo
  ruta_archivo: string;     // Ruta del archivo
  tipo_archivo: string;     // Tipo de archivo
  tamaño: number;           // Tamaño en bytes
  descripcion: string | null; // Descripción del archivo
  updated_at: Date;         // Fecha de última modificación
  updated_by: string;       // Usuario que modificó
}

// Tipo de Cliente
export interface TipoCliente {
  id: string;               // UUIDV7 autogenerado
  nemotecnico: string;      // VARCHAR(15) - Código corto identificador
  descripcion: string;      // VARCHAR(125) - Descripción del tipo de cliente
  activo: boolean;          // BOOLEAN - Si está activo
}

// Categoría de Cliente
export interface CategoriaCliente {
  id: string;               // VARCHAR(1) - Identificador único de categoría
  descripcion: string;      // VARCHAR(75) - Descripción de la categoría
  orden: number;            // NUMBER - Orden de prioridad de la categoría
  activo: boolean;          // BOOLEAN - Si está activa
}

// Condición de Pago
export interface CondicionPago {
  id: string;               // UUIDV7 autogenerado
  nemotecnico: string;      // VARCHAR(15) - Código corto identificador
  descripcion: string;      // VARCHAR(75) - Descripción de la condición de pago
  dias: number;             // INT - Días de plazo de pago
  descuentoProntoPago: number; // CURRENCY(10,3) - Porcentaje de descuento por pronto pago
  activo: boolean;          // BOOLEAN - Si está activa
}

// Estado de Cliente
export interface EstadoCliente {
  id: number;               // Identificador único del estado
  nombre: string;           // VARCHAR(15) - Nombre del estado
  descripcion: string;      // VARCHAR(75) - Descripción breve del estado
  orden: number;            // Orden secuencial en el flujo
  es_estado_final: boolean; // Indica si es un estado final (ej: vendido o perdido)
}

// Estado de Proveedor
export interface EstadoProveedor {
  id: number;               // Identificador único del estado
  nombre: string;           // VARCHAR(15) - Nombre del estado
  descripcion: string;      // VARCHAR(75) - Descripción breve del estado
  orden: number;            // Orden secuencial en el flujo
  es_estado_final: boolean; // Indica si es un estado final
}

// Rubro de Cliente
export interface RubroCliente {
  id: string;          // UUIDv7
  nemotecnico: string; // VARCHAR(25)
  descripcion: string; // VARCHAR(75)
  activo: boolean;     // BOOLEAN
}

// Unidad de medida
export interface Unidad {
  id: string;          // UUIDv7 autogenerado
  nombre: string;      // VARCHAR(25) - Nombre de la unidad
  simbolo: string;     // VARCHAR(5) - Símbolo de la unidad (ej: kg, m, l)
  descripcion: string; // VARCHAR(100) - Descripción de la unidad
  activo: boolean;     // BOOLEAN - Si está activa
}

// Familia de Insumo
export interface FamiliaInsumo {
  id: string;
  nombre: string;
  activo: boolean;
}

// Producto de Insumo
export interface ProductoInsumo {
  id: string;          // UUIDv7 autogenerado
  familia_id: string;  // Referencia a FamiliaInsumo
  nombre: string;      // VARCHAR(25)
  activo: boolean;     // Si está activo
}

export interface TipoInsumo {
  id: string;          // UUIDv7 autogenerado
  familia_id: string;  // Referencia a FamiliaInsumo
  producto_id: string; // Referencia a ProductoInsumo
  nombre: string;      // VARCHAR(50)
  activo: boolean;     // Si está activo
}

// Insumo
export interface Insumo {
  id: string;                    // UUIDv7 autogenerado
  codigo_barras: string;         // VARCHAR(20)
  codigo_nemotecnico: string;    // VARCHAR(25)
  descripcion: string;           // VARCHAR(100)
  familia_id: string;            // UUIDv7 - Referencia a FamiliaInsumo
  producto_id: string;           // UUIDv7 - Referencia a ProductoInsumo
  tipo_articulo_id: string;      // UUIDv7 - Referencia a TipoInsumo
  lista_destino: 'Articulos' | 'Insumos' | 'Materias Primas';
  tamano_impresion: 'Rotulo 1 1/4 Pulg' | 'Rotulo 3 1/2 Pulg' | 'Rotulo 5 1/2 Pulg';
  unidad_compra: string;         // UUIDv7 - Referencia a Unidad
  unidad_stock: string;          // UUIDv7 - Referencia a Unidad
  constante_conversion: number;  // DECIMAL(10,6)
  stock_actual: number;          // DECIMAL(12,4)
  stock_ok: number;              // DECIMAL(12,4)
  stock_compromiso: number;      // DECIMAL(12,4)
  stock_proceso: number;         // DECIMAL(12,4)
  stock_minimo: number;          // DECIMAL(12,4)
  stock_reposicion: number;      // DECIMAL(12,4)
  stock_punto_pedido: number;    // DECIMAL(12,4)
  ultima_entrega_cnt: number;    // DECIMAL(12,4)
  ultima_entrega_fecha: Date;    // DATE
  proxima_entrega_cnt: number;   // DECIMAL(12,4)
  proxima_entrega_fecha: Date;   // DATE
  activo: boolean;               // BOOLEAN
}

// ========================================
// TIPOS PARA EL DASHBOARD
// ========================================

// Tarjeta del dashboard
export interface TarjetaDashboard {
  titulo: string;           // Título de la tarjeta
  valor: string | number;   // Valor a mostrar
  descripcion: string;      // Descripción del valor
  icono: string;            // Icono a mostrar
  color: string;            // Color de la tarjeta
}

// Elemento del menú lateral
export interface ElementoMenu {
  id: string;               // ID único del elemento
  titulo: string;           // Título a mostrar
  icono: string;            // Icono del elemento
  ruta: string;             // Ruta de navegación
  seccion: string;          // Sección del menú
  visiblePara: string[];    // Roles que pueden ver este elemento
} 