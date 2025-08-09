import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import TipoClienteForm from './TipoClienteForm';
import type { TipoCliente } from '../../../types';
import './TipoClientesModal.css';

interface TipoClientesModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const TipoClientesModal: React.FC<TipoClientesModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [tipoClientes, setTipoClientes] = useState<TipoCliente[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [tipoClienteEditando, setTipoClienteEditando] = useState<TipoCliente | null>(null);

  // Datos de ejemplo basados en la información proporcionada
  const datosEjemplo: TipoCliente[] = [
    {
      id: '1',
      nemotecnico: 'B2B',
      descripcion: 'las operaciones tienden a ser por volumen, precios negociados y relaciones de largo plazo.',
      activo: true
    },
    {
      id: '2',
      nemotecnico: 'B2C',
      descripcion: 'ventas directas a quienes usan el producto, habitualmente con foco en experiencia e inmediatez.',
      activo: true
    },
    {
      id: '3',
      nemotecnico: 'Distribuidor',
      descripcion: 'fundamentales para llegar a nuevas regiones, clientes pequeños o especialidades de mercado.',
      activo: true
    },
    {
      id: '4',
      nemotecnico: 'B2G',
      descripcion: 'ventas dirigidas a entidades gubernamentales, con procesos de licitación y contratos públicos.',
      activo: false
    }
  ];

  // Cargar datos de ejemplo al montar el componente
  useEffect(() => {
    setTipoClientes(datosEjemplo);
  }, []);

  // Función para filtrar tipos de cliente por búsqueda y estado
  const filtrarTipoClientes = (tipoClientes: TipoCliente[], activos: boolean) => {
    return tipoClientes.filter(tipoCliente => {
      const coincideBusqueda = 
        tipoCliente.nemotecnico.toLowerCase().includes(busqueda.toLowerCase()) ||
        tipoCliente.descripcion.toLowerCase().includes(busqueda.toLowerCase());
      
      return tipoCliente.activo === activos && coincideBusqueda;
    });
  };

  // Tipos de cliente activos filtrados
  const tipoClientesActivos = filtrarTipoClientes(tipoClientes, true);
  
  // Tipos de cliente inactivos filtrados
  const tipoClientesInactivos = filtrarTipoClientes(tipoClientes, false);

  // Funciones CRUD
  const abrirNuevoTipoCliente = () => {
    setTipoClienteEditando(null);
    setMostrarFormulario(true);
  };

  const editarTipoCliente = (tipoCliente: TipoCliente) => {
    setTipoClienteEditando(tipoCliente);
    setMostrarFormulario(true);
  };

  const eliminarTipoCliente = (id: string) => {
    if (window.confirm('¿Está seguro de que desea eliminar este tipo de cliente?')) {
      setTipoClientes(tipoClientes.filter(tc => tc.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarTipoCliente = (tipoCliente: Omit<TipoCliente, 'id'>) => {
    if (tipoClienteEditando) {
      // Editar tipo de cliente existente
      setTipoClientes(tipoClientes.map(tc => 
        tc.id === tipoClienteEditando.id 
          ? { ...tipoCliente, id: tipoClienteEditando.id }
          : tc
      ));
    } else {
      // Crear nuevo tipo de cliente
      const nuevoTipoCliente: TipoCliente = {
        ...tipoCliente,
        id: Date.now().toString()
      };
      setTipoClientes([...tipoClientes, nuevoTipoCliente]);
    }
    setMostrarFormulario(false);
    setTipoClienteEditando(null);
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setTipoClienteEditando(null);
  };

  // Función para renderizar una tabla de tipos de cliente
  const renderizarTablaTipoClientes = (tipoClientes: TipoCliente[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="tipo-clientes-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>Nemotécnico</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {tipoClientes.map((tipoCliente) => (
            <tr key={tipoCliente.id}>
              <td>
                <span className="nemotecnico-badge">
                  {tipoCliente.nemotecnico}
                </span>
              </td>
              <td>
                <span className="descripcion-texto" title={tipoCliente.descripcion}>
                  {tipoCliente.descripcion.length > 80 
                    ? `${tipoCliente.descripcion.substring(0, 80)}...` 
                    : tipoCliente.descripcion}
                </span>
              </td>
              <td>
                <span 
                  className={`estado-badge ${tipoCliente.activo ? 'activo' : 'inactivo'}`}
                >
                  {tipoCliente.activo ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td>
                <div className="acciones-botones">
                  <button 
                    className="accion-boton editar" 
                    onClick={() => editarTipoCliente(tipoCliente)}
                    title="Editar tipo de cliente"
                  >
                    <FiEdit />
                  </button>
                  <button 
                    className="accion-boton eliminar" 
                    onClick={() => eliminarTipoCliente(tipoCliente.id)}
                    title="Eliminar tipo de cliente"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {tipoClientes.length === 0 && (
        <div className="sin-resultados">
          <p>No hay tipos de cliente {titulo.toLowerCase()}</p>
        </div>
      )}
    </div>
  );

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <TipoClienteForm
        tipoCliente={tipoClienteEditando}
        onGuardar={guardarTipoCliente}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="tipo-clientes-container" onClick={cerrarModal}>
      <div className="tipo-clientes-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="tipo-clientes-header">
          <h1 className="BackGroundColorTitules">Gestionar Tipos de Cliente</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="tipo-clientes-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder="Buscar tipos de cliente..." 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevoTipoCliente}>
            <FiPlus />
            Nuevo Tipo de Cliente
          </button>
        </div>

        {/* Botones de filtro */}
        <div className="filtros-container">
          <button 
            className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(false)}
          >
            Activos ({tipoClientesActivos.length})
          </button>
          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
          >
            {mostrarInactivos ? 'Ocultar Inactivos' : 'Mostrar Inactivos'} ({tipoClientesInactivos.length})
          </button>
        </div>
        
        {/* Contenedor de tablas */}
        <div className="tabla-container">
          {/* Tabla de tipos de cliente activos */}
          {renderizarTablaTipoClientes(tipoClientesActivos, 'Tipos de Cliente Activos')}
          
          {/* Tabla de tipos de cliente inactivos */}
          {mostrarInactivos && tipoClientesInactivos.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTablaTipoClientes(tipoClientesInactivos, 'Tipos de Cliente Inactivos')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TipoClientesModal;
