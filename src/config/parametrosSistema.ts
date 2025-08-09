// ========================================
// PARÁMETROS DEL SISTEMA - VARIABLES GLOBALES
// ========================================
// Este archivo contiene las variables de configuración del sistema
// que se utilizan de manera continua en toda la aplicación

export const PARAMETROS_SISTEMA = {
  // ========================================
  // VARIABLES DE ESTILO - GRADIENTS
  // ========================================
  
  // Color de fondo para formularios (headers)
  BackGroundColorForm: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  
  // Color de fondo para títulos
  BackGroundColorTitules: 'linear-gradient(90deg,rgba(114, 233, 242, 1) 19%, rgba(147, 138, 242, 0.92) 55%, rgba(137, 134, 196, 1) 100%)',
  
  // Color de fondo para cabeceras de tablas
  BackGroundColorTablasCabecera: 'linear-gradient(90deg,rgba(114, 242, 204, 1) 0%, rgba(157, 242, 138, 1) 49%, rgba(196, 196, 134, 1) 100%)',
  
  // ========================================
  // VARIABLES DE CONFIGURACIÓN FUTURAS
  // ========================================
  // Aquí se pueden agregar más parámetros del sistema
  // como configuraciones de paginación, límites, etc.
  
  // Ejemplo de futuras variables:
  // LIMITE_REGISTROS_PAGINA: 20,
  // TIEMPO_SESION_MINUTOS: 30,
  // IDIOMA_PREDETERMINADO: 'es',
  // ZONA_HORARIA: 'America/Argentina/Buenos_Aires',
} as const;

// ========================================
// TIPOS PARA LOS PARÁMETROS
// ========================================
export type ParametrosSistema = typeof PARAMETROS_SISTEMA;

// ========================================
// FUNCIONES DE ACCESO
// ========================================
export const obtenerParametro = <K extends keyof ParametrosSistema>(
  clave: K
): ParametrosSistema[K] => {
  return PARAMETROS_SISTEMA[clave];
};

// Función para obtener todos los parámetros
export const obtenerTodosLosParametros = (): ParametrosSistema => {
  return { ...PARAMETROS_SISTEMA };
};

// ========================================
// EXPORTACIÓN POR DEFECTO
// ========================================
export default PARAMETROS_SISTEMA;
