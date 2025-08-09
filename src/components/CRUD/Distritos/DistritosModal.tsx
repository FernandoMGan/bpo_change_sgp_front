import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiX } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import DistritoForm from './DistritoForm';
import './DistritosModal.css';

interface Distrito {
  id: string;
  nombre: string;
  codigo_interno: string;
  responsable: string;
  activo: boolean;
}

interface DistritosModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const DistritosModal: React.FC<DistritosModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [distritos, setDistritos] = useState<Distrito[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [distritoEditando, setDistritoEditando] = useState<Distrito | null>(null);
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo simplificados
  const datosEjemplo: Distrito[] = [
    {
      id: '1',
      nombre: 'Distrito Norte',
      codigo_interno: 'DN-001',
      responsable: 'Juan Carlos Pérez',
      activo: true
    },
    {
      id: '2',
      nombre: 'Distrito Sur',
      codigo_interno: 'DS-001',
      responsable: 'María González',
      activo: true
    },
    {
      id: '3',
      nombre: 'Distrito Centro',
      codigo_interno: 'DC-001',
      responsable: 'Carlos Rodríguez',
      activo: false
    },
    {
      id: '4',
      nombre: 'Distrito Este',
      codigo_interno: 'DE-001',
      responsable: 'Ana Martínez',
      activo: false
    },
    {
      id: '5',
      nombre: 'Distrito Oeste',
      codigo_interno: 'DO-001',
      responsable: 'Roberto Fernández',
      activo: true
    }
  ];

  // Cargar datos solo una vez al montar el componente
  useEffect(() => {
    setDistritos(datosEjemplo);
  }, []);

  // Función para filtrar distritos por búsqueda y estado
  const filtrarDistritos = (distritos: Distrito[], activos: boolean) => {
    return distritos.filter(distrito => {
      const coincideBusqueda = 
        distrito.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        distrito.codigo_interno.toLowerCase().includes(busqueda.toLowerCase()) ||
        distrito.responsable.toLowerCase().includes(busqueda.toLowerCase());
      
      return distrito.activo === activos && coincideBusqueda;
    });
  };

  // Distritos activos filtrados
  const distritosActivos = filtrarDistritos(distritos, true);
  
  // Distritos inactivos filtrados
  const distritosInactivos = filtrarDistritos(distritos, false);

  // Funciones CRUD
  const abrirNuevoDistrito = () => {
    setDistritoEditando(null);
    setMostrarFormulario(true);
  };

  const editarDistrito = (distrito: Distrito) => {
    setDistritoEditando(distrito);
    setMostrarFormulario(true);
  };

  const eliminarDistrito = (id: string) => {
    if (window.confirm(obtenerTexto('confirmar_eliminacion_distrito'))) {
      setDistritos(prev => prev.filter(d => d.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarDistrito = (distrito: Omit<Distrito, 'id'>) => {
    if (distritoEditando) {
      // Editar
      setDistritos(prev => prev.map(d => 
        d.id === distritoEditando.id 
          ? { ...distrito, id: distritoEditando.id }
          : d
      ));
    } else {
      // Crear nuevo
      const nuevoDistrito: Distrito = {
        ...distrito,
        id: Date.now().toString()
      };
      setDistritos(prev => [...prev, nuevoDistrito]);
    }
    cerrarFormulario();
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setDistritoEditando(null);
  };

  // Función para renderizar una tabla de distritos
  const renderizarTablaDistritos = (distritos: Distrito[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="distritos-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>{obtenerTexto('nombre')}</th>
            <th>{obtenerTexto('codigo_interno')}</th>
            <th>{obtenerTexto('responsable')}</th>
            <th>{obtenerTexto('estado')}</th>
            <th>{obtenerTexto('acciones')}</th>
          </tr>
        </thead>
        <tbody>
          {distritos.map((distrito) => (
            <tr key={distrito.id}>
              <td>{distrito.nombre}</td>
              <td>{distrito.codigo_interno}</td>
              <td>{distrito.responsable}</td>
              <td>
                <span 
                  className={`estado-badge ${distrito.activo ? 'activo' : 'inactivo'}`}
                >
                  {distrito.activo ? obtenerTexto('activo') : obtenerTexto('inactivo')}
                </span>
              </td>
              <td>
                <div className="acciones-botones">
                  <button 
                    className="accion-boton editar" 
                    onClick={() => editarDistrito(distrito)}
                    title={obtenerTexto('editar_distrito')}
                  >
                    <FiEdit />
                  </button>
                  <button 
                    className="accion-boton eliminar" 
                    onClick={() => eliminarDistrito(distrito.id)}
                    title={obtenerTexto('eliminar_distrito')}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {distritos.length === 0 && (
        <div className="sin-resultados">
          <p>{obtenerTexto('sin_distritos')}</p>
        </div>
      )}
    </div>
  );

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <DistritoForm
        distrito={distritoEditando}
        onGuardar={guardarDistrito}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="distritos-container" onClick={cerrarModal}>
      <div className="distritos-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="distritos-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_distritos')}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="distritos-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder={obtenerTexto('buscar_distritos')} 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevoDistrito}>
            <FiPlus />
            {obtenerTexto('nuevo_distrito')}
          </button>
        </div>

        {/* Botones de filtro */}
        <div className="filtros-container">
          <button 
            className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(false)}
          >
            {obtenerTexto('activo')} ({distritosActivos.length})
          </button>
          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
          >
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({distritosInactivos.length})
          </button>
        </div>
        
        {/* Contenedor de tablas */}
        <div className="tabla-container">
          {/* Tabla de distritos activos */}
          {renderizarTablaDistritos(distritosActivos, obtenerTexto('distritos_activos'))}
          
          {/* Tabla de distritos inactivos */}
          {mostrarInactivos && distritosInactivos.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTablaDistritos(distritosInactivos, obtenerTexto('distritos_inactivos'))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DistritosModal; 