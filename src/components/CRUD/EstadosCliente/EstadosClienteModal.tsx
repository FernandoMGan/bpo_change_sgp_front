import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import EstadoClienteForm from './EstadoClienteForm';
import type { EstadoCliente } from '../../../types';
import './EstadosClienteModal.css';

interface EstadosClienteModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const EstadosClienteModal: React.FC<EstadosClienteModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [estadosCliente, setEstadosCliente] = useState<EstadoCliente[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [estadoClienteEditando, setEstadoClienteEditando] = useState<EstadoCliente | null>(null);

  // Datos de ejemplo basados en la información proporcionada
  const datosEjemplo: EstadoCliente[] = [
    {
      id: 1,
      nombre: 'Prospecto',
      descripcion: 'Cliente potencial, aún no ha sido contactado',
      orden: 1,
      es_estado_final: false
    },
    {
      id: 2,
      nombre: 'Contactado',
      descripcion: 'Primer contacto realizado',
      orden: 2,
      es_estado_final: false
    },
    {
      id: 3,
      nombre: 'Interesado',
      descripcion: 'Mostró interés, acepta recibir información',
      orden: 3,
      es_estado_final: false
    },
    {
      id: 4,
      nombre: 'Visitado',
      descripcion: 'Se realizó o agendó una reunión o visita',
      orden: 4,
      es_estado_final: false
    },
    {
      id: 5,
      nombre: 'Negociacion',
      descripcion: 'Envío de propuesta/oferta y negociaciones',
      orden: 5,
      es_estado_final: false
    },
    {
      id: 6,
      nombre: 'Vendido',
      descripcion: 'La venta se concretó o se cerró el contrato',
      orden: 6,
      es_estado_final: true
    },
    {
      id: 7,
      nombre: 'No Interesado',
      descripcion: 'Cliente perdió interés o decidió no avanzar',
      orden: 7,
      es_estado_final: true
    }
  ];

  // Cargar datos de ejemplo al montar el componente
  useEffect(() => {
    setEstadosCliente(datosEjemplo);
  }, []);

  // Función para filtrar estados de cliente por búsqueda y estado final
  const filtrarEstadosCliente = (estados: EstadoCliente[], esFinal: boolean) => {
    return estados.filter(estado => {
      const coincideBusqueda = 
        estado.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        estado.descripcion.toLowerCase().includes(busqueda.toLowerCase());
      
      return estado.es_estado_final === esFinal && coincideBusqueda;
    });
  };

  // Estados de cliente no finales filtrados
  const estadosClienteNoFinales = filtrarEstadosCliente(estadosCliente, false);
  
  // Estados de cliente finales filtrados
  const estadosClienteFinales = filtrarEstadosCliente(estadosCliente, true);

  // Funciones CRUD
  const abrirNuevoEstadoCliente = () => {
    setEstadoClienteEditando(null);
    setMostrarFormulario(true);
  };

  const editarEstadoCliente = (estadoCliente: EstadoCliente) => {
    setEstadoClienteEditando(estadoCliente);
    setMostrarFormulario(true);
  };

  const eliminarEstadoCliente = (id: number) => {
    if (window.confirm('¿Está seguro de que desea eliminar este estado de cliente?')) {
      setEstadosCliente(estadosCliente.filter(ec => ec.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarEstadoCliente = (estadoCliente: Omit<EstadoCliente, 'id'>) => {
    if (estadoClienteEditando) {
      // Editar estado de cliente existente
      setEstadosCliente(estadosCliente.map(ec => 
        ec.id === estadoClienteEditando.id 
          ? { ...estadoCliente, id: estadoClienteEditando.id }
          : ec
      ));
    } else {
      // Crear nuevo estado de cliente
      const nuevoEstadoCliente: EstadoCliente = {
        ...estadoCliente,
        id: Math.max(...estadosCliente.map(ec => ec.id)) + 1
      };
      setEstadosCliente([...estadosCliente, nuevoEstadoCliente]);
    }
    setMostrarFormulario(false);
    setEstadoClienteEditando(null);
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setEstadoClienteEditando(null);
  };

  // Función para renderizar una tabla de estados de cliente
  const renderizarTablaEstadosCliente = (estados: EstadoCliente[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="estados-cliente-tabla">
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
                    onClick={() => editarEstadoCliente(estado)}
                    title="Editar estado de cliente"
                  >
                    <FiEdit />
                  </button>
                  <button 
                    className="accion-boton eliminar" 
                    onClick={() => eliminarEstadoCliente(estado.id)}
                    title="Eliminar estado de cliente"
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
          <p>No hay estados de cliente {titulo.toLowerCase()}</p>
        </div>
      )}
    </div>
  );

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <EstadoClienteForm
        estadoCliente={estadoClienteEditando}
        onGuardar={guardarEstadoCliente}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="estados-cliente-container" onClick={cerrarModal}>
      <div className="estados-cliente-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="estados-cliente-header">
          <h1 className="BackGroundColorTitules">Gestionar Estados de Cliente</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="estados-cliente-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder="Buscar estados de cliente..." 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevoEstadoCliente}>
            <FiPlus />
            Nuevo Estado de Cliente
          </button>
        </div>

        {/* Botones de filtro */}
        <div className="filtros-container">
          <button 
            className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(false)}
          >
            En Proceso ({estadosClienteNoFinales.length})
          </button>
          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
          >
            {mostrarInactivos ? 'Ocultar Finales' : 'Mostrar Finales'} ({estadosClienteFinales.length})
          </button>
        </div>
        
        {/* Contenedor de tablas */}
        <div className="tabla-container">
          {/* Tabla de estados de cliente en proceso */}
          {renderizarTablaEstadosCliente(estadosClienteNoFinales, 'Estados de Cliente en Proceso')}
          
          {/* Tabla de estados de cliente finales */}
          {mostrarInactivos && estadosClienteFinales.length > 0 && (
            <div className="tabla-finales">
              {renderizarTablaEstadosCliente(estadosClienteFinales, 'Estados de Cliente Finales')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EstadosClienteModal;
