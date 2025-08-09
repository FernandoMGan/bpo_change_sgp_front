import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2, FiClock, FiUser, FiMapPin } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import TareaForm from './TareaForm';
import './TareasModal.css';

interface Tarea {
  id: string;
  titulo: string;
  descripcion: string;
  prioridad: 'baja' | 'media' | 'alta' | 'urgente';
  estado: 'pendiente' | 'en_progreso' | 'completada' | 'cancelada';
  fecha_inicio: string;
  fecha_vencimiento: string;
  empleado_asignado: string;
  distrito_id: string;
  observaciones: string;
  activo: boolean;
}

interface TareasModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const TareasModal: React.FC<TareasModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState<string>('todas');
  const [filtroPrioridad, setFiltroPrioridad] = useState<string>('todas');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [tareaEditando, setTareaEditando] = useState<Tarea | null>(null);
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo
  const datosEjemplo: Tarea[] = [
    {
      id: '1',
      titulo: 'Mantenimiento Sistema Eléctrico',
      descripcion: 'Revisión completa del sistema eléctrico del sector A',
      prioridad: 'alta',
      estado: 'en_progreso',
      fecha_inicio: '2024-01-15',
      fecha_vencimiento: '2024-01-25',
      empleado_asignado: 'juan-perez',
      distrito_id: 'distrito-norte',
      observaciones: 'Revisar tableros principales',
      activo: true
    },
    {
      id: '2',
      titulo: 'Inspección de Seguridad',
      descripcion: 'Inspección mensual de equipos de seguridad',
      prioridad: 'media',
      estado: 'pendiente',
      fecha_inicio: '2024-01-20',
      fecha_vencimiento: '2024-01-30',
      empleado_asignado: 'maria-gonzalez',
      distrito_id: 'distrito-sur',
      observaciones: '',
      activo: true
    },
    {
      id: '3',
      titulo: 'Reparación Bomba de Agua',
      descripcion: 'Reparar bomba de agua del edificio principal',
      prioridad: 'urgente',
      estado: 'completada',
      fecha_inicio: '2024-01-10',
      fecha_vencimiento: '2024-01-15',
      empleado_asignado: 'carlos-rodriguez',
      distrito_id: 'distrito-centro',
      observaciones: 'Completado exitosamente',
      activo: false
    },
    {
      id: '4',
      titulo: 'Limpieza General',
      descripcion: 'Limpieza profunda de todas las instalaciones',
      prioridad: 'baja',
      estado: 'cancelada',
      fecha_inicio: '2024-01-05',
      fecha_vencimiento: '2024-01-12',
      empleado_asignado: 'ana-martinez',
      distrito_id: 'distrito-norte',
      observaciones: 'Cancelada por cambio de prioridades',
      activo: false
    },
    {
      id: '5',
      titulo: 'Actualización Software',
      descripcion: 'Actualizar software de gestión en todas las estaciones',
      prioridad: 'alta',
      estado: 'en_progreso',
      fecha_inicio: '2024-01-18',
      fecha_vencimiento: '2024-02-01',
      empleado_asignado: 'juan-perez',
      distrito_id: 'distrito-sur',
      observaciones: 'En progreso, 60% completado',
      activo: true
    }
  ];

  // Cargar datos solo una vez al montar el componente
  useEffect(() => {
    setTareas(datosEjemplo);
  }, []);

  // Helpers de filtrado y splits de activas/inactivas
  const cumpleFiltrosBasicos = (tarea: Tarea) => {
    const coincideBusqueda = 
      tarea.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      tarea.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
      tarea.empleado_asignado.toLowerCase().includes(busqueda.toLowerCase()) ||
      tarea.distrito_id.toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = filtroEstado === 'todas' || tarea.estado === filtroEstado;
    const coincidePrioridad = filtroPrioridad === 'todas' || tarea.prioridad === filtroPrioridad;
    return coincideBusqueda && coincideEstado && coincidePrioridad;
  };

  const tareasActivas = tareas.filter(t => t.activo).filter(cumpleFiltrosBasicos);
  const tareasInactivas = tareas.filter(t => !t.activo).filter(cumpleFiltrosBasicos);

  // Funciones para manejar acciones
  const abrirNuevaTarea = () => {
    setTareaEditando(null);
    setMostrarFormulario(true);
  };

  const editarTarea = (tarea: Tarea) => {
    setTareaEditando(tarea);
    setMostrarFormulario(true);
  };

  const eliminarTarea = (id: string) => {
    if (confirm(obtenerTexto('confirmar_eliminar'))) {
      setTareas(tareas.filter(tarea => tarea.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarTarea = (tareaData: Omit<Tarea, 'id'>) => {
    if (tareaEditando) {
      // Editar tarea existente
      setTareas(tareas.map(tarea => 
        tarea.id === tareaEditando.id 
          ? { ...tareaData, id: tareaEditando.id }
          : tarea
      ));
    } else {
      // Crear nueva tarea
      const nuevaTarea: Tarea = {
        ...tareaData,
        id: Date.now().toString()
      };
      setTareas([...tareas, nuevaTarea]);
    }
    cerrarFormulario();
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setTareaEditando(null);
  };

  // Función para obtener el color de la prioridad
  const obtenerColorPrioridad = (prioridad: string) => {
    const colores = {
      'baja': '#28a745',
      'media': '#ffc107',
      'alta': '#fd7e14',
      'urgente': '#dc3545'
    };
    return colores[prioridad as keyof typeof colores] || '#6c757d';
  };

  // Función para obtener el color del estado
  const obtenerColorEstado = (estado: string) => {
    const colores = {
      'pendiente': '#6c757d',
      'en_progreso': '#007bff',
      'completada': '#28a745',
      'cancelada': '#dc3545'
    };
    return colores[estado as keyof typeof colores] || '#6c757d';
  };

  // Función para formatear nombres
  const formatearNombre = (nombre: string) => {
    return nombre.split('-').map(palabra => 
      palabra.charAt(0).toUpperCase() + palabra.slice(1)
    ).join(' ');
  };

  // Función para formatear fecha
  const formatearFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-ES');
  };

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <TareaForm
        tarea={tareaEditando}
        onGuardar={guardarTarea}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="tareas-container" onClick={cerrarModal}>
      <div className="tareas-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="tareas-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_tareas')}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="tareas-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder={obtenerTexto('buscar_tareas')} 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevaTarea}>
            <FiPlus />
            {obtenerTexto('nueva_tarea')}
          </button>
        </div>

        {/* Filtros */}
        <div className="filtros-container">
          <div className="filtro-grupo">
            <label>{obtenerTexto('estado')}:</label>
            <select 
              value={filtroEstado} 
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="filtro-select"
            >
              <option value="todas">{obtenerTexto('todas')}</option>
              <option value="pendiente">{obtenerTexto('pendiente')}</option>
              <option value="en_progreso">{obtenerTexto('en_progreso')}</option>
              <option value="completada">{obtenerTexto('completada')}</option>
              <option value="cancelada">{obtenerTexto('cancelada')}</option>
            </select>
          </div>
          
          <div className="filtro-grupo">
            <label>{obtenerTexto('prioridad')}:</label>
            <select 
              value={filtroPrioridad} 
              onChange={(e) => setFiltroPrioridad(e.target.value)}
              className="filtro-select"
            >
              <option value="todas">{obtenerTexto('todas')}</option>
              <option value="baja">{obtenerTexto('baja')}</option>
              <option value="media">{obtenerTexto('media')}</option>
              <option value="alta">{obtenerTexto('alta')}</option>
              <option value="urgente">{obtenerTexto('urgente')}</option>
            </select>
          </div>

          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos((prev) => !prev)}
          >
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({tareasInactivas.length})
          </button>
        </div>
        
        <div className="tabla-container">
          <div className="tabla-seccion">
            <h3 className="tabla-titulo BackGroundColorTitules">{obtenerTexto('lista_tareas')} ({tareasActivas.length})</h3>
            <table className="tareas-tabla">
              <thead className="BackGroundColorTablasCabecera">
                <tr>
                  <th>{obtenerTexto('titulo')}</th>
                  <th>{obtenerTexto('prioridad')}</th>
                  <th>{obtenerTexto('estado')}</th>
                  <th>{obtenerTexto('empleado')}</th>
                  <th>{obtenerTexto('distrito')}</th>
                  <th>{obtenerTexto('vencimiento')}</th>
                  <th>{obtenerTexto('acciones')}</th>
                </tr>
              </thead>
              <tbody>
                {tareasActivas.map((tarea) => (
                  <tr key={tarea.id}>
                    <td>
                      <div className="tarea-titulo">
                        <strong>{tarea.titulo}</strong>
                        <p className="tarea-descripcion">{tarea.descripcion}</p>
                      </div>
                    </td>
                    <td>
                      <span 
                        className="prioridad-badge"
                        style={{ backgroundColor: obtenerColorPrioridad(tarea.prioridad) }}
                      >
                        {obtenerTexto(tarea.prioridad)}
                      </span>
                    </td>
                    <td>
                      <span 
                        className="estado-badge"
                        style={{ backgroundColor: obtenerColorEstado(tarea.estado) }}
                      >
                        {obtenerTexto(tarea.estado)}
                      </span>
                    </td>
                    <td>
                      <div className="empleado-info">
                        <FiUser className="empleado-icono" />
                        {formatearNombre(tarea.empleado_asignado)}
                      </div>
                    </td>
                    <td>
                      <div className="distrito-info">
                        <FiMapPin className="distrito-icono" />
                        {formatearNombre(tarea.distrito_id)}
                      </div>
                    </td>
                    <td>
                      <div className="fecha-info">
                        <FiClock className="fecha-icono" />
                        {formatearFecha(tarea.fecha_vencimiento)}
                      </div>
                    </td>
                    <td>
                      <div className="acciones-botones">
                        <button 
                          className="accion-boton editar" 
                          onClick={() => editarTarea(tarea)}
                          title={obtenerTexto('editar_tarea')}
                        >
                          <FiEdit />
                        </button>
                        <button 
                          className="accion-boton eliminar" 
                          onClick={() => eliminarTarea(tarea.id)}
                          title={obtenerTexto('eliminar_tarea')}
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {tareasActivas.length === 0 && (
              <div className="sin-resultados">
                <p>{obtenerTexto('sin_tareas')}</p>
              </div>
            )}
          </div>

          {mostrarInactivos && tareasInactivas.length > 0 && (
            <div className="tabla-inactivos">
              <h3 className="tabla-titulo BackGroundColorTitules">{obtenerTexto('mostrar_inactivos')} ({tareasInactivas.length})</h3>
              <table className="tareas-tabla">
                <thead className="BackGroundColorTablasCabecera">
                  <tr>
                    <th>{obtenerTexto('titulo')}</th>
                    <th>{obtenerTexto('prioridad')}</th>
                    <th>{obtenerTexto('estado')}</th>
                    <th>{obtenerTexto('empleado')}</th>
                    <th>{obtenerTexto('distrito')}</th>
                    <th>{obtenerTexto('vencimiento')}</th>
                    <th>{obtenerTexto('acciones')}</th>
                  </tr>
                </thead>
                <tbody>
                  {tareasInactivas.map((tarea) => (
                    <tr key={tarea.id}>
                      <td>
                        <div className="tarea-titulo">
                          <strong>{tarea.titulo}</strong>
                          <p className="tarea-descripcion">{tarea.descripcion}</p>
                        </div>
                      </td>
                      <td>
                        <span className="prioridad-badge" style={{ backgroundColor: obtenerColorPrioridad(tarea.prioridad) }}>
                          {obtenerTexto(tarea.prioridad)}
                        </span>
                      </td>
                      <td>
                        <span className="estado-badge" style={{ backgroundColor: obtenerColorEstado(tarea.estado) }}>
                          {obtenerTexto(tarea.estado)}
                        </span>
                      </td>
                      <td>
                        <div className="empleado-info">
                          <FiUser className="empleado-icono" />
                          {formatearNombre(tarea.empleado_asignado)}
                        </div>
                      </td>
                      <td>
                        <div className="distrito-info">
                          <FiMapPin className="distrito-icono" />
                          {formatearNombre(tarea.distrito_id)}
                        </div>
                      </td>
                      <td>
                        <div className="fecha-info">
                          <FiClock className="fecha-icono" />
                          {formatearFecha(tarea.fecha_vencimiento)}
                        </div>
                      </td>
                      <td>
                        <div className="acciones-botones">
                          <button className="accion-boton editar" onClick={() => editarTarea(tarea)} title={obtenerTexto('editar_tarea')}>
                            <FiEdit />
                          </button>
                          <button className="accion-boton eliminar" onClick={() => eliminarTarea(tarea.id)} title={obtenerTexto('eliminar_tarea')}>
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TareasModal;