import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import EstadoProveedorForm from './EstadoProveedorForm';
import type { EstadoProveedor } from '../../../types';
import './EstadosProveedorModal.css';

interface EstadosProveedorModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const EstadosProveedorModal: React.FC<EstadosProveedorModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [estadosProveedor, setEstadosProveedor] = useState<EstadoProveedor[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [estadoProveedorEditando, setEstadoProveedorEditando] = useState<EstadoProveedor | null>(null);

  // Datos de ejemplo basados en la información proporcionada
  const datosEjemplo: EstadoProveedor[] = [
    {
      id: 1,
      nombre: 'Prospecto',
      descripcion: 'Proveedor potencial, identificado pero sin contacto formal aún.',
      orden: 1,
      es_estado_final: true
    },
    {
      id: 2,
      nombre: 'Contactado',
      descripcion: 'Se ha establecido algún contacto para obtener información o iniciar negociaciones.',
      orden: 2,
      es_estado_final: true
    },
    {
      id: 3,
      nombre: 'Precalificado',
      descripcion: 'Se validaron requisitos básicos (documentación, referencias, capacidad).',
      orden: 3,
      es_estado_final: true
    },
    {
      id: 4,
      nombre: 'Aprobado',
      descripcion: 'Cumple los criterios internos y puede ser incluido en el catálogo de proveedores.',
      orden: 4,
      es_estado_final: true
    },
    {
      id: 5,
      nombre: 'Activo',
      descripcion: 'Actualmente está autorizado y suministrando productos o servicios.',
      orden: 5,
      es_estado_final: true
    },
    {
      id: 6,
      nombre: 'Suspendido',
      descripcion: 'Proveedor estaba activo pero está temporalmente fuera del proceso (por incumplimiento, auditoría, etc.).',
      orden: 6,
      es_estado_final: true
    },
    {
      id: 7,
      nombre: 'Inactivo',
      descripcion: 'Ya no es proveedor, cerrado por decisión interna o petición del proveedor.',
      orden: 7,
      es_estado_final: true
    }
  ];

  // Cargar datos de ejemplo al montar el componente
  useEffect(() => {
    setEstadosProveedor(datosEjemplo);
  }, []);

  // Función para filtrar estados de proveedor por búsqueda y estado final
  const filtrarEstadosProveedor = (estados: EstadoProveedor[], esFinal: boolean) => {
    return estados.filter(estado => {
      const coincideBusqueda = 
        estado.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        estado.descripcion.toLowerCase().includes(busqueda.toLowerCase());
      
      return estado.es_estado_final === esFinal && coincideBusqueda;
    });
  };

  // Estados de proveedor no finales filtrados
  const estadosProveedorNoFinales = filtrarEstadosProveedor(estadosProveedor, false);
  
  // Estados de proveedor finales filtrados
  const estadosProveedorFinales = filtrarEstadosProveedor(estadosProveedor, true);

  // Funciones CRUD
  const abrirNuevoEstadoProveedor = () => {
    setEstadoProveedorEditando(null);
    setMostrarFormulario(true);
  };

  const editarEstadoProveedor = (estadoProveedor: EstadoProveedor) => {
    setEstadoProveedorEditando(estadoProveedor);
    setMostrarFormulario(true);
  };

  const eliminarEstadoProveedor = (id: number) => {
    if (window.confirm('¿Está seguro de que desea eliminar este estado de proveedor?')) {
      setEstadosProveedor(estadosProveedor.filter(ep => ep.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarEstadoProveedor = (estadoProveedor: Omit<EstadoProveedor, 'id'>) => {
    if (estadoProveedorEditando) {
      // Editar estado de proveedor existente
      setEstadosProveedor(estadosProveedor.map(ep => 
        ep.id === estadoProveedorEditando.id 
          ? { ...estadoProveedor, id: estadoProveedorEditando.id }
          : ep
      ));
    } else {
      // Crear nuevo estado de proveedor
      const nuevoEstadoProveedor: EstadoProveedor = {
        ...estadoProveedor,
        id: Math.max(...estadosProveedor.map(ep => ep.id)) + 1
      };
      setEstadosProveedor([...estadosProveedor, nuevoEstadoProveedor]);
    }
    setMostrarFormulario(false);
    setEstadoProveedorEditando(null);
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setEstadoProveedorEditando(null);
  };

  // Función para renderizar una tabla de estados de proveedor
  const renderizarTablaEstadosProveedor = (estados: EstadoProveedor[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="estados-proveedor-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>Orden</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Estado Final</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {estados.map((estado) => (
            <tr key={estado.id}>
              <td>
                <span className="orden-badge">
                  {estado.orden}
                </span>
              </td>
              <td>
                <span className="nombre-badge">
                  {estado.nombre}
                </span>
              </td>
              <td>
                <span className="descripcion-texto" title={estado.descripcion}>
                  {estado.descripcion.length > 60 
                    ? `${estado.descripcion.substring(0, 60)}...` 
                    : estado.descripcion}
                </span>
              </td>
              <td>
                <span 
                  className={`estado-final-badge ${estado.es_estado_final ? 'final' : 'no-final'}`}
                >
                  {estado.es_estado_final ? 'Sí' : 'No'}
                </span>
              </td>
              <td>
                <div className="acciones-botones">
                  <button 
                    className="accion-boton editar" 
                    onClick={() => editarEstadoProveedor(estado)}
                    title="Editar estado de proveedor"
                  >
                    <FiEdit />
                  </button>
                  <button 
                    className="accion-boton eliminar" 
                    onClick={() => eliminarEstadoProveedor(estado.id)}
                    title="Eliminar estado de proveedor"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {estados.length === 0 && (
        <div className="sin-resultados">
          <p>No hay estados de proveedor {titulo.toLowerCase()}</p>
        </div>
      )}
    </div>
  );

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <EstadoProveedorForm
        estadoProveedor={estadoProveedorEditando}
        onGuardar={guardarEstadoProveedor}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="estados-proveedor-container" onClick={cerrarModal}>
      <div className="estados-proveedor-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="estados-proveedor-header">
          <h1 className="BackGroundColorTitules">Gestionar Estados de Proveedor</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="estados-proveedor-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder="Buscar estados de proveedor..." 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevoEstadoProveedor}>
            <FiPlus />
            Nuevo Estado de Proveedor
          </button>
        </div>

        {/* Botones de filtro */}
        <div className="filtros-container">
          <button 
            className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(false)}
          >
            En Proceso ({estadosProveedorNoFinales.length})
          </button>
          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
          >
            {mostrarInactivos ? 'Ocultar Finales' : 'Mostrar Finales'} ({estadosProveedorFinales.length})
          </button>
        </div>
        
        {/* Contenedor de tablas */}
        <div className="tabla-container">
          {/* Tabla de estados de proveedor en proceso */}
          {renderizarTablaEstadosProveedor(estadosProveedorNoFinales, 'Estados de Proveedor en Proceso')}
          
          {/* Tabla de estados de proveedor finales */}
          {mostrarInactivos && estadosProveedorFinales.length > 0 && (
            <div className="tabla-finales">
              {renderizarTablaEstadosProveedor(estadosProveedorFinales, 'Estados de Proveedor Finales')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EstadosProveedorModal;
