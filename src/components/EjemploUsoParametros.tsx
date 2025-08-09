import React, { useEffect } from 'react';
import { PARAMETROS_SISTEMA, obtenerParametro } from '../config/parametrosSistema';

/**
 * Componente de ejemplo que demuestra cómo usar los parámetros del sistema
 * en componentes React
 */
const EjemploUsoParametros: React.FC = () => {
  
  // Ejemplo 1: Establecer variables CSS desde JavaScript
  useEffect(() => {
    // Establecer las variables CSS en el root del documento
    document.documentElement.style.setProperty(
      '--background-color-form', 
      PARAMETROS_SISTEMA.BackGroundColorForm
    );
    document.documentElement.style.setProperty(
      '--background-color-titules', 
      PARAMETROS_SISTEMA.BackGroundColorTitules
    );
    document.documentElement.style.setProperty(
      '--background-color-tablas-cabecera', 
      PARAMETROS_SISTEMA.BackGroundColorTablasCabecera
    );
  }, []);

  // Ejemplo 2: Usar parámetros directamente en estilos inline
  const estilosFormulario = {
    background: PARAMETROS_SISTEMA.BackGroundColorForm,
    padding: '20px',
    borderRadius: '8px',
    color: 'white',
    marginBottom: '20px'
  };

  const estilosTitulo = {
    background: PARAMETROS_SISTEMA.BackGroundColorTitules,
    padding: '15px',
    borderRadius: '6px',
    color: 'white',
    marginBottom: '15px'
  };

  const estilosTabla = {
    background: PARAMETROS_SISTEMA.BackGroundColorTablasCabecera,
    padding: '10px',
    borderRadius: '4px',
    color: '#333',
    marginBottom: '10px'
  };

  // Ejemplo 3: Usar función de acceso
  const colorFormulario = obtenerParametro('BackGroundColorForm');

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Ejemplo de Uso de Parámetros del Sistema</h1>
      
      {/* Ejemplo 1: Header de formulario usando parámetro del sistema */}
      <div style={estilosFormulario}>
        <h2>Header de Formulario</h2>
        <p>Este header usa el parámetro BackGroundColorForm</p>
      </div>

      {/* Ejemplo 2: Título de sección usando parámetro del sistema */}
      <div style={estilosTitulo}>
        <h3>Título de Sección</h3>
        <p>Este título usa el parámetro BackGroundColorTitules</p>
      </div>

      {/* Ejemplo 3: Cabecera de tabla usando parámetro del sistema */}
      <div style={estilosTabla}>
        <h4>Cabecera de Tabla</h4>
        <p>Esta cabecera usa el parámetro BackGroundColorTablasCabecera</p>
      </div>

      {/* Ejemplo 4: Usando función de acceso */}
      <div style={{ 
        background: colorFormulario, 
        padding: '15px', 
        borderRadius: '6px',
        color: 'white',
        marginBottom: '15px'
      }}>
        <h4>Usando Función de Acceso</h4>
        <p>Este elemento usa obtenerParametro('BackGroundColorForm')</p>
      </div>

      {/* Ejemplo 5: Tabla completa con parámetros del sistema */}
      <div style={{ marginTop: '30px' }}>
        <h3>Tabla con Parámetros del Sistema</h3>
        <table style={{ 
          width: '100%', 
          borderCollapse: 'collapse',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <thead className="BackGroundColorTablasCabecera">
            <tr>
              <th style={{ padding: '12px', textAlign: 'left', color: '#333' }}>
                Columna 1
              </th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#333' }}>
                Columna 2
              </th>
              <th style={{ padding: '12px', textAlign: 'left', color: '#333' }}>
                Columna 3
              </th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ background: '#f8f9fa' }}>
              <td style={{ padding: '12px', borderBottom: '1px solid #e1e5e9' }}>
                Dato 1
              </td>
              <td style={{ padding: '12px', borderBottom: '1px solid #e1e5e9' }}>
                Dato 2
              </td>
              <td style={{ padding: '12px', borderBottom: '1px solid #e1e5e9' }}>
                Dato 3
              </td>
            </tr>
            <tr>
              <td style={{ padding: '12px', borderBottom: '1px solid #e1e5e9' }}>
                Dato 4
              </td>
              <td style={{ padding: '12px', borderBottom: '1px solid #e1e5e9' }}>
                Dato 5
              </td>
              <td style={{ padding: '12px', borderBottom: '1px solid #e1e5e9' }}>
                Dato 6
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Ejemplo 6: Información de los parámetros */}
      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        background: '#f8f9fa', 
        borderRadius: '8px',
        border: '1px solid #e1e5e9'
      }}>
        <h3>Información de los Parámetros</h3>
        <ul>
          <li><strong>BackGroundColorForm:</strong> {PARAMETROS_SISTEMA.BackGroundColorForm}</li>
          <li><strong>BackGroundColorTitules:</strong> {PARAMETROS_SISTEMA.BackGroundColorTitules}</li>
          <li><strong>BackGroundColorTablasCabecera:</strong> {PARAMETROS_SISTEMA.BackGroundColorTablasCabecera}</li>
        </ul>
      </div>
    </div>
  );
};

export default EjemploUsoParametros;
