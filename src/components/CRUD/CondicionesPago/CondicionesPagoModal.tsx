import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import CondicionPagoForm from './CondicionPagoForm';
import type { CondicionPago } from '../../../types';
import './CondicionesPagoModal.css';

interface CondicionesPagoModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const CondicionesPagoModal: React.FC<CondicionesPagoModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [condicionesPago, setCondicionesPago] = useState<CondicionPago[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [condicionPagoEditando, setCondicionPagoEditando] = useState<CondicionPago | null>(null);

  // Datos de ejemplo basados en la información proporcionada
  const datosEjemplo: CondicionPago[] = [
    {
      id: '01987ff3-6dc8-7-302dad-db33d6-9429e2264b02',
      nemotecnico: 'CONT',
      descripcion: 'Contado',
      dias: 0,
      descuentoProntoPago: 5.0,
      activo: true
    },
    {
      id: '01987ff3-6dc8-7-80d6f6-390a26-d25e692c4e6b',
      nemotecnico: '30D',
      descripcion: '30 días',
      dias: 30,
      descuentoProntoPago: 2.0,
      activo: true
    },
    {
      id: '01987ff3-6dc8-7-ba62fa-fde105-133551e1e0f3',
      nemotecnico: '60D',
      descripcion: '60 días',
      dias: 60,
      descuentoProntoPago: 0.0,
      activo: true
    },
    {
      id: '01987ff3-6dc8-7-697e54-dc39c2-7addd0a4c8ac',
      nemotecnico: '90D',
      descripcion: '90 días',
      dias: 90,
      descuentoProntoPago: 0.0,
      activo: true
    },
    {
      id: '01987ff3-6dc8-7-3289a0-487b5a-c12a943bf4bd',
      nemotecnico: '120D',
      descripcion: '120 días',
      dias: 120,
      descuentoProntoPago: 0.0,
      activo: true
    }
  ];

  // Cargar datos de ejemplo al montar el componente
  useEffect(() => {
    setCondicionesPago(datosEjemplo);
  }, []);

  // Función para filtrar condiciones de pago por búsqueda y estado
  const filtrarCondicionesPago = (condiciones: CondicionPago[], activas: boolean) => {
    return condiciones.filter(condicion => {
      const coincideBusqueda = 
        condicion.nemotecnico.toLowerCase().includes(busqueda.toLowerCase()) ||
        condicion.descripcion.toLowerCase().includes(busqueda.toLowerCase());
      
      return condicion.activo === activas && coincideBusqueda;
    });
  };

  // Condiciones de pago activas filtradas
  const condicionesPagoActivas = filtrarCondicionesPago(condicionesPago, true);
  
  // Condiciones de pago inactivas filtradas
  const condicionesPagoInactivas = filtrarCondicionesPago(condicionesPago, false);

  // Funciones CRUD
  const abrirNuevaCondicionPago = () => {
    setCondicionPagoEditando(null);
    setMostrarFormulario(true);
  };

  const editarCondicionPago = (condicionPago: CondicionPago) => {
    setCondicionPagoEditando(condicionPago);
    setMostrarFormulario(true);
  };

  const eliminarCondicionPago = (id: string) => {
    if (window.confirm('¿Está seguro de que desea eliminar esta condición de pago?')) {
      setCondicionesPago(condicionesPago.filter(cp => cp.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarCondicionPago = (condicionPago: Omit<CondicionPago, 'id'>) => {
    if (condicionPagoEditando) {
      // Editar condición de pago existente
      setCondicionesPago(condicionesPago.map(cp => 
        cp.id === condicionPagoEditando.id 
          ? { ...condicionPago, id: condicionPagoEditando.id }
          : cp
      ));
    } else {
      // Crear nueva condición de pago
      const nuevaCondicionPago: CondicionPago = {
        ...condicionPago,
        id: Date.now().toString()
      };
      setCondicionesPago([...condicionesPago, nuevaCondicionPago]);
    }
    setMostrarFormulario(false);
    setCondicionPagoEditando(null);
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setCondicionPagoEditando(null);
  };

  // Función para renderizar una tabla de condiciones de pago
  const renderizarTablaCondicionesPago = (condiciones: CondicionPago[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="condiciones-pago-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>Nemotécnico</th>
            <th>Descripción</th>
            <th>Días</th>
            <th>Descuento (%)</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {condiciones.map((condicion) => (
            <tr key={condicion.id}>
              <td>
                <span className="nemotecnico-badge">
                  {condicion.nemotecnico}
                </span>
              </td>
              <td>
                <span className="descripcion-texto" title={condicion.descripcion}>
                  {condicion.descripcion}
                </span>
              </td>
              <td>
                <span className="dias-badge">
                  {condicion.dias} días
                </span>
              </td>
              <td>
                <span className="descuento-badge">
                  {condicion.descuentoProntoPago}%
                </span>
              </td>
              <td>
                <span 
                  className={`estado-badge ${condicion.activo ? 'activo' : 'inactivo'}`}
                >
                  {condicion.activo ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td>
                <div className="acciones-botones">
                  <button 
                    className="accion-boton editar" 
                    onClick={() => editarCondicionPago(condicion)}
                    title="Editar condición de pago"
                  >
                    <FiEdit />
                  </button>
                  <button 
                    className="accion-boton eliminar" 
                    onClick={() => eliminarCondicionPago(condicion.id)}
                    title="Eliminar condición de pago"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {condiciones.length === 0 && (
        <div className="sin-resultados">
          <p>No hay condiciones de pago {titulo.toLowerCase()}</p>
        </div>
      )}
    </div>
  );

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <CondicionPagoForm
        condicionPago={condicionPagoEditando}
        onGuardar={guardarCondicionPago}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="condiciones-pago-container" onClick={cerrarModal}>
      <div className="condiciones-pago-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="condiciones-pago-header">
          <h1 className="BackGroundColorTitules">Gestionar Condiciones de Pago</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="condiciones-pago-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder="Buscar condiciones de pago..." 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevaCondicionPago}>
            <FiPlus />
            Nueva Condición de Pago
          </button>
        </div>

        {/* Botones de filtro */}
        <div className="filtros-container">
          <button 
            className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(false)}
          >
            Activos ({condicionesPagoActivas.length})
          </button>
          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
          >
            {mostrarInactivos ? 'Ocultar Inactivos' : 'Mostrar Inactivos'} ({condicionesPagoInactivas.length})
          </button>
        </div>
        
        {/* Contenedor de tablas */}
        <div className="tabla-container">
          {/* Tabla de condiciones de pago activas */}
          {renderizarTablaCondicionesPago(condicionesPagoActivas, 'Condiciones de Pago Activas')}
          
          {/* Tabla de condiciones de pago inactivas */}
          {mostrarInactivos && condicionesPagoInactivas.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTablaCondicionesPago(condicionesPagoInactivas, 'Condiciones de Pago Inactivas')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CondicionesPagoModal;
