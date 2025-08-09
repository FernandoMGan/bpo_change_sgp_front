// Componente principal del Dashboard
// Muestra estadísticas y información relevante según el rol del usuario

import React, { useState } from 'react';
import { FiUsers, FiMapPin, FiTrendingUp, FiCreditCard, FiFlag, FiActivity, FiCheckCircle, FiAlertCircle, FiHome, FiTruck, FiTag } from 'react-icons/fi';
import { usarTiendaAutenticacion } from '../../store/tiendaAutenticacion';
import { usarTiendaIdioma } from '../../store/tiendaIdioma';
import EmpleadosModal from '../CRUD/Empleados/EmpleadosModal';
import DistritosModal from '../CRUD/Distritos/DistritosModal';
import EmpresasModal from '../CRUD/Empresas/EmpresasModal';
import TareasModal from '../CRUD/Tareas/TareasModal';
import SuscriptoresModal from '../CRUD/Suscriptores/SuscriptoresModal';
import TipoClientesModal from '../CRUD/TipoClientes/TipoClientesModal';
import CategoriasClienteModal from '../CRUD/CategoriasCliente/CategoriasClienteModal';
import CondicionesPagoModal from '../CRUD/CondicionesPago/CondicionesPagoModal';
import EstadosClienteModal from '../CRUD/EstadosCliente/EstadosClienteModal';
import EstadosProveedorModal from '../CRUD/EstadosProveedor/EstadosProveedorModal';
import ModalOpciones from '../ModalOpciones/ModalOpciones';
import './Dashboard.css';
import type { TarjetaDashboard } from '../../types';
import RubrosClienteModal from '../CRUD/RubrosCliente/RubrosClienteModal';

interface DashboardProps {
  mostrarModalSuscriptores?: boolean;
  cerrarModalSuscriptores?: () => void;
}

// Componente principal del Dashboard
const Dashboard: React.FC<DashboardProps> = ({ 
  mostrarModalSuscriptores = false, 
  cerrarModalSuscriptores 
}) => {
  // Estados locales
  const [mostrarModalOpciones, setMostrarModalOpciones] = useState(false);
  const [mostrarModalSuscriptoresLocal, setMostrarModalSuscriptoresLocal] = useState(false);
  const [mostrarModalDistritos, setMostrarModalDistritos] = useState(false);
  const [mostrarModalEmpleados, setMostrarModalEmpleados] = useState(false);
  const [mostrarModalEmpresas, setMostrarModalEmpresas] = useState(false);
  const [mostrarModalTareas, setMostrarModalTareas] = useState(false);
  const [mostrarModalTipoClientes, setMostrarModalTipoClientes] = useState(false);
  const [mostrarModalCategoriasCliente, setMostrarModalCategoriasCliente] = useState(false);
  const [mostrarModalCondicionesPago, setMostrarModalCondicionesPago] = useState(false);
  const [mostrarModalEstadosCliente, setMostrarModalEstadosCliente] = useState(false);
  const [mostrarModalEstadosProveedor, setMostrarModalEstadosProveedor] = useState(false);
  const [mostrarModalRubrosCliente, setMostrarModalRubrosCliente] = useState(false);
  const [tarjetaSeleccionada, setTarjetaSeleccionada] = useState<TarjetaDashboard | null>(null);

  // Obtener datos de las tiendas
  const { usuario } = usarTiendaAutenticacion();
  const { obtenerTexto } = usarTiendaIdioma();

  // Función para obtener estadísticas según el rol del usuario
  const obtenerEstadisticas = (): TarjetaDashboard[] => {
    const estadisticasBase = [
      {
        titulo: obtenerTexto('tareas_activas'),
        valor: '1',
        descripcion: obtenerTexto('en_progreso'),
        icono: 'FiActivity',
        color: '#3498db'
      },
      {
        titulo: obtenerTexto('empleados'),
        valor: '2',
        descripcion: obtenerTexto('registrados'),
        icono: 'FiUsers',
        color: '#2ecc71'
      },
      {
        titulo: obtenerTexto('distritos'),
        valor: '2',
        descripcion: obtenerTexto('activos'),
        icono: 'FiMapPin',
        color: '#e74c3c'
      },
      {
        titulo: obtenerTexto('tareas_completadas'),
        valor: '1',
        descripcion: obtenerTexto('este_mes'),
        icono: 'FiCheckCircle',
        color: '#f39c12'
      }
    ];

    // Agregar estadísticas específicas según el rol
    if (usuario?.rol === 'admin') {
      estadisticasBase.push(
        {
          titulo: 'Suscriptores',
          valor: '3',
          descripcion: 'Activos',
          icono: 'FiTrendingUp',
          color: '#9b59b6'
        },
        {
          titulo: 'Empresas',
          valor: '5',
          descripcion: 'Registradas',
          icono: 'FiHome',
          color: '#1abc9c'
        },
        {
          titulo: 'Tipos Cliente',
          valor: '3',
          descripcion: 'Configurados',
          icono: 'FiUsers',
          color: '#8e44ad'
        },
        {
          titulo: 'Categorías Cliente',
          valor: '3',
          descripcion: 'Definidas',
          icono: 'FiTrendingUp',
          color: '#27ae60'
        },
        {
          titulo: 'Condiciones Pago',
          valor: '5',
          descripcion: 'Configuradas',
          icono: 'FiCreditCard',
          color: '#e67e22'
        },
        {
          titulo: 'Estados Cliente',
          valor: '7',
          descripcion: 'Definidos',
          icono: 'FiFlag',
          color: '#9b59b6'
        },
        {
          titulo: 'Estados Proveedor',
          valor: '5',
          descripcion: 'Configurados',
          icono: 'FiTruck',
          color: '#3498db'
        },
        {
          titulo: 'Rubros Cliente',
          valor: '5',
          descripcion: 'Definidos',
          icono: 'FiTag',
          color: '#16a085'
        }
      );
    }

    if (usuario?.rol === 'gerencia') {
      estadisticasBase.push(
        {
          titulo: 'Presupuestos',
          valor: '8',
          descripcion: 'Pendientes',
          icono: 'FiAlertCircle',
          color: '#e67e22'
        }
      );
    }

    return estadisticasBase;
  };

  // Función para obtener icono por nombre
  const obtenerIcono = (nombreIcono: string) => {
    const iconos: {[key: string]: React.ReactNode} = {
      'FiActivity': <FiActivity />,
      'FiUsers': <FiUsers />,
      'FiMapPin': <FiMapPin />,
      'FiCheckCircle': <FiCheckCircle />,
      'FiTrendingUp': <FiTrendingUp />,
      'FiAlertCircle': <FiAlertCircle />,
      'FiHome': <FiHome />,
      'FiCreditCard': <FiCreditCard />,
      'FiFlag': <FiFlag />,
      'FiTruck': <FiTruck />,
      'FiTag': <FiTag />
    };
    return iconos[nombreIcono] || <FiActivity />;
  };

  // Función para manejar clic en tarjeta
  const manejarClicTarjeta = (tarjeta: TarjetaDashboard) => {
    setTarjetaSeleccionada(tarjeta);
    
    // Si es distritos, abrir directamente el modal de distritos
    if (tarjeta.titulo === obtenerTexto('distritos')) {
      setMostrarModalDistritos(true);
    } else if (tarjeta.titulo === obtenerTexto('empleados')) {
      // Si es empleados, abrir directamente el modal de empleados
      setMostrarModalEmpleados(true);
    } else if (tarjeta.titulo === 'Suscriptores') {
      // Si es suscriptores, abrir directamente el modal de suscriptores
      setMostrarModalSuscriptoresLocal(true);
    } else if (tarjeta.titulo === 'Empresas') {
      // Si es empresas, abrir directamente el modal de empresas
      setMostrarModalEmpresas(true);
    } else if (tarjeta.titulo === obtenerTexto('tareas_activas')) {
      // Si es tareas activas, abrir directamente el modal de tareas
      setMostrarModalTareas(true);
    } else if (tarjeta.titulo === 'Tipos Cliente') {
      // Si es tipos de cliente, abrir directamente el modal de tipos de cliente
      setMostrarModalTipoClientes(true);
    } else if (tarjeta.titulo === 'Categorías Cliente') {
      // Si es categorías cliente, abrir directamente el modal de categorías cliente
      setMostrarModalCategoriasCliente(true);
    } else if (tarjeta.titulo === 'Condiciones Pago') {
      // Si es condiciones de pago, abrir directamente el modal de condiciones de pago
      setMostrarModalCondicionesPago(true);
    } else if (tarjeta.titulo === 'Estados Cliente') {
      // Si es estados de cliente, abrir directamente el modal de estados de cliente
      setMostrarModalEstadosCliente(true);
    } else if (tarjeta.titulo === 'Estados Proveedor') {
      // Si es estados de proveedor, abrir directamente el modal de estados de proveedor
      setMostrarModalEstadosProveedor(true);
    } else if (tarjeta.titulo === 'Rubros Cliente') {
      // Si es rubros de cliente, abrir directamente el modal de rubros de cliente
      setMostrarModalRubrosCliente(true);
    } else {
      // Para otras tarjetas, abrir el modal de opciones
      setMostrarModalOpciones(true);
    }
  };

  // Función para cerrar modal de opciones
  const cerrarModalOpciones = () => {
    setMostrarModalOpciones(false);
    setTarjetaSeleccionada(null);
  };

  // Función para cerrar modal de suscriptores (local)
  const cerrarModalSuscriptoresLocal = () => {
    setMostrarModalSuscriptoresLocal(false);
  };

  // Función para cerrar modal de distritos
  const cerrarModalDistritos = () => {
    setMostrarModalDistritos(false);
  };

  // Función para cerrar modal de empleados
  const cerrarModalEmpleados = () => {
    setMostrarModalEmpleados(false);
  };

  // Función para cerrar modal de empresas
  const cerrarModalEmpresas = () => {
    setMostrarModalEmpresas(false);
  };

  // Función para cerrar modal de tareas
  const cerrarModalTareas = () => {
    setMostrarModalTareas(false);
  };

  // Función para cerrar modal de tipos de cliente
  const cerrarModalTipoClientes = () => {
    setMostrarModalTipoClientes(false);
  };

  // Función para cerrar modal de categorías cliente
  const cerrarModalCategoriasCliente = () => {
    setMostrarModalCategoriasCliente(false);
  };

  // Función para cerrar modal de condiciones de pago
  const cerrarModalCondicionesPago = () => {
    setMostrarModalCondicionesPago(false);
  };

  // Función para cerrar modal de estados de cliente
  const cerrarModalEstadosCliente = () => {
    setMostrarModalEstadosCliente(false);
  };

  // Función para cerrar modal de estados de proveedor
  const cerrarModalEstadosProveedor = () => {
    setMostrarModalEstadosProveedor(false);
  };

  // Función para cerrar modal de rubros de cliente
  const cerrarModalRubrosCliente = () => {
    setMostrarModalRubrosCliente(false);
  };

  // Función para manejar la selección de Gestor desde el modal de opciones
  const manejarSeleccionarGestor = () => {
    setMostrarModalOpciones(false);
    setMostrarModalSuscriptoresLocal(true);
  };

  // Función para obtener mensaje de bienvenida según el rol
  const obtenerMensajeBienvenida = (): string => {
    if (!usuario) return '';

    const mensajes = {
      'admin': 'Bienvenido al panel de administración del sistema. Tienes acceso completo a todas las funcionalidades.',
      'gerencia': 'Bienvenido al panel de gerencia. Puedes gestionar empresas, distritos y tareas.',
      'usuario': 'Bienvenido al panel de usuario. Puedes ver y gestionar tareas asignadas.'
    };

    return mensajes[usuario.rol] || mensajes.usuario;
  };

  // Función para obtener título del dashboard según el rol
  const obtenerTituloDashboard = (): string => {
    if (!usuario) return obtenerTexto('dashboard_principal');

    const titulos = {
      'admin': 'Dashboard de Administración',
      'gerencia': 'Dashboard de Gerencia',
      'usuario': 'Dashboard de Usuario'
    };

    return titulos[usuario.rol] || obtenerTexto('dashboard_principal');
  };

  const estadisticas = obtenerEstadisticas();

  return (
    <div className="dashboard">
      {/* Encabezado del dashboard */}
      <div className="dashboard-header">
        <div className="dashboard-titulo">
          <h1>{obtenerTituloDashboard()}</h1>
          <p>{obtenerTexto('resumen_sistema')}</p>
        </div>
        
        {usuario && (
          <div className="dashboard-usuario">
            <div className="usuario-info">
              <span className="usuario-saludo">
                {obtenerTexto('bienvenido')}, {usuario.nombre}
              </span>
              <span className="usuario-rol">
                Rol: {usuario.rol.charAt(0).toUpperCase() + usuario.rol.slice(1)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Mensaje de bienvenida */}
      {usuario && (
        <div className="mensaje-bienvenida">
          <p>{obtenerMensajeBienvenida()}</p>
        </div>
      )}

      {/* Tarjetas de estadísticas */}
      <div className="dashboard-estadisticas">
        <h2>Estadísticas Generales</h2>
        <div className="tarjetas-grid">
          {estadisticas.map((tarjeta, index) => (
            <div 
              key={index} 
              className="tarjeta-estadistica"
              style={{ borderLeftColor: tarjeta.color }}
              onClick={() => manejarClicTarjeta(tarjeta)}
            >
              <div className="tarjeta-header">
                <div className="tarjeta-icono" style={{ color: tarjeta.color }}>
                  {obtenerIcono(tarjeta.icono)}
                </div>
                <div className="tarjeta-info">
                  <h3>{tarjeta.titulo}</h3>
                  <p className="tarjeta-descripcion">{tarjeta.descripcion}</p>
                </div>
              </div>
              <div className="tarjeta-valor">
                <span className="valor-numero">{tarjeta.valor}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sección de actividades recientes */}
      <div className="dashboard-actividades">
        <h2>Actividades Recientes</h2>
        <div className="actividades-lista">
          <div className="actividad-item">
            <div className="actividad-icono">
              <FiCheckCircle />
            </div>
            <div className="actividad-contenido">
              <h4>Tarea completada</h4>
              <p>Mantenimiento de sistema eléctrico - Sector A</p>
              <span className="actividad-tiempo">Hace 2 horas</span>
            </div>
          </div>
          
          <div className="actividad-item">
            <div className="actividad-icono">
              <FiUsers />
            </div>
            <div className="actividad-contenido">
              <h4>Nuevo empleado registrado</h4>
              <p>Juan Pérez - Operario de mantenimiento</p>
              <span className="actividad-tiempo">Hace 1 día</span>
            </div>
          </div>
          
          <div className="actividad-item">
            <div className="actividad-icono">
              <FiMapPin />
            </div>
            <div className="actividad-contenido">
              <h4>Nuevo distrito creado</h4>
              <p>Distrito Sur - Responsable: María González</p>
              <span className="actividad-tiempo">Hace 3 días</span>
            </div>
          </div>
        </div>
      </div>

      {/* Información adicional según el rol */}
      {usuario?.rol === 'admin' && (
        <div className="dashboard-admin-info">
          <h2>Información de Administración</h2>
          <div className="admin-stats">
            <div className="admin-stat">
              <h4>Usuarios Activos</h4>
              <span>12 usuarios</span>
            </div>
            <div className="admin-stat">
              <h4>Sistema</h4>
              <span>Estado: Óptimo</span>
            </div>
            <div className="admin-stat">
              <h4>Última Actualización</h4>
              <span>Hace 5 minutos</span>
            </div>
          </div>
        </div>
      )}

      {/* Modal de opciones */}
      <ModalOpciones 
        estaAbierto={mostrarModalOpciones}
        cerrarModal={cerrarModalOpciones}
        tarjeta={tarjetaSeleccionada}
        onSeleccionarGestor={manejarSeleccionarGestor}
      />

      {/* Modal de suscriptores - desde sidebar */}
      <SuscriptoresModal 
        estaAbierto={mostrarModalSuscriptores}
        cerrarModal={cerrarModalSuscriptores || (() => {})}
      />

      {/* Modal de suscriptores - desde tarjeta */}
      <SuscriptoresModal 
        estaAbierto={mostrarModalSuscriptoresLocal}
        cerrarModal={cerrarModalSuscriptoresLocal}
      />

      {/* Modal de distritos */}
      <DistritosModal 
        estaAbierto={mostrarModalDistritos}
        cerrarModal={cerrarModalDistritos}
      />

      {/* Modal de empleados */}
      <EmpleadosModal 
        estaAbierto={mostrarModalEmpleados}
        cerrarModal={cerrarModalEmpleados}
      />

      {/* Modal de empresas */}
      <EmpresasModal 
        estaAbierto={mostrarModalEmpresas}
        cerrarModal={cerrarModalEmpresas}
      />

      {/* Modal de tareas */}
      <TareasModal 
        estaAbierto={mostrarModalTareas}
        cerrarModal={cerrarModalTareas}
      />

      {/* Modal de tipos de cliente */}
      <TipoClientesModal 
        estaAbierto={mostrarModalTipoClientes}
        cerrarModal={cerrarModalTipoClientes}
      />

      {/* Modal de categorías cliente */}
      <CategoriasClienteModal 
        estaAbierto={mostrarModalCategoriasCliente}
        cerrarModal={cerrarModalCategoriasCliente}
      />

      {/* Modal de condiciones de pago */}
      <CondicionesPagoModal 
        estaAbierto={mostrarModalCondicionesPago}
        cerrarModal={cerrarModalCondicionesPago}
      />

      {/* Modal de estados de cliente */}
      <EstadosClienteModal 
        estaAbierto={mostrarModalEstadosCliente}
        cerrarModal={cerrarModalEstadosCliente}
      />

      {/* Modal de estados de proveedor */}
      <EstadosProveedorModal 
        estaAbierto={mostrarModalEstadosProveedor}
        cerrarModal={cerrarModalEstadosProveedor}
      />

      {/* Modal de rubros de cliente */}
      <RubrosClienteModal
        estaAbierto={mostrarModalRubrosCliente}
        cerrarModal={cerrarModalRubrosCliente}
      />
    </div>
  );
};

export default Dashboard; 