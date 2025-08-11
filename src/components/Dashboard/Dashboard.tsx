// Componente principal del Dashboard
// Muestra estadísticas e información relevante según el rol del usuario

import React, { useState, useEffect } from 'react';
import { 
  FiActivity, 
  FiAlertCircle, 
  FiCheckCircle, 
  FiCreditCard, 
  FiFlag, 
  FiHome, 
  FiMapPin, 
  FiPackage, 
  FiTag, 
  FiTrendingUp, 
  FiTruck, 
  FiUsers 
} from 'react-icons/fi';

// Imports de componentes CRUD
import CategoriasClienteModal from '../CRUD/CategoriasCliente/CategoriasClienteModal';
import ClientesModal from '../CRUD/Clientes/ClientesModal';
import CondicionesPagoModal from '../CRUD/CondicionesPago/CondicionesPagoModal';
import DistritosModal from '../CRUD/Distritos/DistritosModal';
import EmpleadosModal from '../CRUD/Empleados/EmpleadosModal';
import EmpresasModal from '../CRUD/Empresas/EmpresasModal';
import EstadosClienteModal from '../CRUD/EstadosCliente/EstadosClienteModal';
import EstadosProveedorModal from '../CRUD/EstadosProveedor/EstadosProveedorModal';
import FamiliasInsumosModal from '../CRUD/FamiliasInsumos/FamiliasInsumosModal';
import InsumosModal from '../CRUD/Insumos/InsumosModal';
import ProductosInsumosModal from '../CRUD/ProductosInsumos/ProductosInsumosModal';
import ProveedoresModal from '../CRUD/Proveedores/ProveedoresModal';
import RubrosClienteModal from '../CRUD/RubrosCliente/RubrosClienteModal';
import SuscriptoresModal from '../CRUD/Suscriptores/SuscriptoresModal';
import TareasModal from '../CRUD/Tareas/TareasModal';
import TipoClientesModal from '../CRUD/TipoClientes/TipoClientesModal';
import TiposInsumosModal from '../CRUD/TiposInsumo/TiposInsumosModal';
import UnidadesModal from '../CRUD/Unidades/UnidadesModal';

// Imports de otros componentes
import ModalOpciones from '../ModalOpciones/ModalOpciones';

// Imports de store y tipos
import { usarTiendaAutenticacion } from '../../store/tiendaAutenticacion';
import { usarTiendaIdioma } from '../../store/tiendaIdioma';
import type { TarjetaDashboard } from '../../types';

// Imports de estilos
import './Dashboard.css';

// Interfaces
interface DashboardProps {
  mostrarModalSuscriptores?: boolean;
  cerrarModalSuscriptores?: () => void;
  mostrarModalClientes?: boolean;
  cerrarModalClientes?: () => void;
  mostrarModalProveedores?: boolean;
  cerrarModalProveedores?: () => void;
  mostrarModalProductosInsumos?: boolean;
  cerrarModalProductosInsumos?: () => void;
  mostrarModalInsumos?: boolean;
  cerrarModalInsumos?: () => void;
}

interface FamiliaInsumo {
  id: string;
  nombre: string;
  descripcion: string;
  activo: boolean;
}

interface ProductoInsumo {
  id: string;
  familia_id: string;
  nombre: string;
  descripcion: string;
  activo: boolean;
}

// Componente principal del Dashboard
const Dashboard: React.FC<DashboardProps> = ({ 
  mostrarModalSuscriptores = false, 
  cerrarModalSuscriptores,
  mostrarModalClientes: mostrarModalClientesProp = false,
  cerrarModalClientes,
  mostrarModalProveedores: mostrarModalProveedoresProp = false,
  cerrarModalProveedores,
  mostrarModalProductosInsumos: mostrarModalProductosInsumosProp = false,
  cerrarModalProductosInsumos,
  mostrarModalInsumos = false,
  cerrarModalInsumos
}) => {
  // Estados de modales CRUD
  const [mostrarModalCategoriasCliente, setMostrarModalCategoriasCliente] = useState(false);
  const [mostrarModalClientes, setMostrarModalClientes] = useState(false);
  const [mostrarModalCondicionesPago, setMostrarModalCondicionesPago] = useState(false);
  const [mostrarModalDistritos, setMostrarModalDistritos] = useState(false);
  const [mostrarModalEmpleados, setMostrarModalEmpleados] = useState(false);
  const [mostrarModalEmpresas, setMostrarModalEmpresas] = useState(false);
  const [mostrarModalEstadosCliente, setMostrarModalEstadosCliente] = useState(false);
  const [mostrarModalEstadosProveedor, setMostrarModalEstadosProveedor] = useState(false);
  const [mostrarModalFamiliasInsumos, setMostrarModalFamiliasInsumos] = useState(false);
  const [mostrarModalInsumosLocal, setMostrarModalInsumosLocal] = useState(false);
  const [mostrarModalProductosInsumos, setMostrarModalProductosInsumos] = useState(false);
  const [mostrarModalProveedores, setMostrarModalProveedores] = useState(false);
  const [mostrarModalRubrosCliente, setMostrarModalRubrosCliente] = useState(false);
  const [mostrarModalSuscriptoresLocal, setMostrarModalSuscriptoresLocal] = useState(false);
  const [mostrarModalTareas, setMostrarModalTareas] = useState(false);
  const [mostrarModalTipoClientes, setMostrarModalTipoClientes] = useState(false);
  const [mostrarModalTiposInsumos, setMostrarModalTiposInsumos] = useState(false);
  const [mostrarModalUnidades, setMostrarModalUnidades] = useState(false);

  // Estados de control
  const [mostrarModalOpciones, setMostrarModalOpciones] = useState(false);
  const [tarjetaSeleccionada, setTarjetaSeleccionada] = useState<TarjetaDashboard | null>(null);

  // Obtener datos de las tiendas
  const { usuario } = usarTiendaAutenticacion();
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo para insumos (usando UUIDs v7 como convención del proyecto)
  const familiasInsumos: FamiliaInsumo[] = [
    {
      id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
      nombre: "AUTOADHESIVOS",
      descripcion: "Materiales autoadhesivos para impresión",
      activo: true
    },
    {
      id: "018ff0c3-d5a4-7786-b201-8cd7f117a111",
      nombre: "EMPAQUE",
      descripcion: "Materiales de empaque y embalaje",
      activo: true
    },
    {
      id: "018ff0c3-d5a4-7786-b201-8cd7f117a112",
      nombre: "TINTAS",
      descripcion: "Tintas para diferentes tipos de impresión",
      activo: true
    }
  ];

  const productosInsumos: ProductoInsumo[] = [
    {
      id: "01900001-0001-7b00-b001-100001000001",
      familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
      nombre: "PAPELES",
      descripcion: "Papeles autoadhesivos",
      activo: true
    },
    {
      id: "01900001-0002-7b00-b001-100001000002",
      familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
      nombre: "SINTETICOS",
      descripcion: "Materiales sintéticos autoadhesivos",
      activo: true
    },
    {
      id: "01900001-0003-7b00-b001-100001000003",
      familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a111",
      nombre: "CAJAS",
      descripcion: "Cajas de cartón y embalaje",
      activo: true
    },
    {
      id: "01900001-0004-7b00-b001-100001000004",
      familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a112",
      nombre: "FLEXO AGUA",
      descripcion: "Tintas flexográficas base agua",
      activo: true
    }
  ];

  // Debug effect para monitorear estado del modal
  useEffect(() => {
    console.log('Estado modal familias insumos cambiado:', mostrarModalFamiliasInsumos);
  }, [mostrarModalFamiliasInsumos]);

  // Effect para sincronizar modal de insumos con la prop
  useEffect(() => {
    if (mostrarModalInsumos) {
      setMostrarModalInsumosLocal(true);
    } else {
      setMostrarModalInsumosLocal(false);
    }
  }, [mostrarModalInsumos]);

  // Función para obtener estadísticas según el rol del usuario
  const obtenerEstadisticas = (): TarjetaDashboard[] => {
    const estadisticasBase = [
      {
        titulo: obtenerTexto('tareas'),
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
          titulo: obtenerTexto('clientes'),
          valor: '12',
          descripcion: 'Registrados',
          icono: 'FiUsers',
          color: '#2980b9'
        },
        {
          titulo: obtenerTexto('proveedores'),
          valor: '7',
          descripcion: 'Registrados',
          icono: 'FiTruck',
          color: '#c0392b'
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
        },
        {
          titulo: 'Unidades',
          valor: '10',
          descripcion: 'Registradas',
          icono: 'FiPackage',
          color: '#f39c12'
        },
        {
          titulo: 'Familias Insumos',
          valor: '17',
          descripcion: 'Definidas',
          icono: 'FiPackage',
          color: '#8e44ad'
        },
        {
          titulo: 'Productos Insumos',
          valor: '25',
          descripcion: 'Registrados',
          icono: 'FiPackage',
          color: '#e74c3c'
        },
        {
          titulo: 'Tipos Insumos',
          valor: '10',
          descripcion: 'Definidos',
          icono: 'FiPackage',
          color: '#2980b9'
        },
        {
          titulo: 'Insumos',
          valor: '150',
          descripcion: 'Registrados',
          icono: 'FiPackage',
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
        },
        {
          titulo: obtenerTexto('clientes'),
          valor: '12',
          descripcion: 'Registrados',
          icono: 'FiUsers',
          color: '#2980b9'
        },
        {
          titulo: obtenerTexto('proveedores'),
          valor: '7',
          descripcion: 'Registrados',
          icono: 'FiTruck',
          color: '#c0392b'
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
      'FiTag': <FiTag />,
      'FiPackage': <FiPackage />
    };
    return iconos[nombreIcono] || <FiActivity />;
  };

  // Función para manejar clic en tarjeta
  const manejarClicTarjeta = (tarjeta: TarjetaDashboard) => {
    console.log('Clic en tarjeta:', tarjeta.titulo);
    setTarjetaSeleccionada(tarjeta);
    
    // Mapeo de tarjetas a modales correspondientes
    const mapeoTarjetas: { [key: string]: () => void } = {
      [obtenerTexto('distritos')]: () => setMostrarModalDistritos(true),
      [obtenerTexto('empleados')]: () => setMostrarModalEmpleados(true),
      'Suscriptores': () => setMostrarModalSuscriptoresLocal(true),
      'Empresas': () => setMostrarModalEmpresas(true),
      [obtenerTexto('clientes')]: () => setMostrarModalClientes(true),
      [obtenerTexto('proveedores')]: () => setMostrarModalProveedores(true),
      [obtenerTexto('tareas')]: () => setMostrarModalTareas(true),
      'Tipos Cliente': () => setMostrarModalTipoClientes(true),
      'Categorías Cliente': () => setMostrarModalCategoriasCliente(true),
      'Condiciones Pago': () => setMostrarModalCondicionesPago(true),
      'Estados Cliente': () => setMostrarModalEstadosCliente(true),
      'Estados Proveedor': () => setMostrarModalEstadosProveedor(true),
      'Rubros Cliente': () => setMostrarModalRubrosCliente(true),
      'Unidades': () => setMostrarModalUnidades(true),
      'Familias Insumos': () => setMostrarModalFamiliasInsumos(true),
      'Productos Insumos': () => setMostrarModalProductosInsumos(true),
      'Tipos Insumos': () => setMostrarModalTiposInsumos(true),
      'Insumos': () => setMostrarModalInsumosLocal(true)
    };

    const abrirModal = mapeoTarjetas[tarjeta.titulo];
    if (abrirModal) {
      console.log('Abriendo modal para:', tarjeta.titulo);
      abrirModal();
    } else {
      console.log('Abriendo modal de opciones para:', tarjeta.titulo);
      setMostrarModalOpciones(true);
    }
  };

  // Funciones para cerrar modales
  const cerrarModalOpciones = () => {
    setMostrarModalOpciones(false);
    setTarjetaSeleccionada(null);
  };

  const cerrarModalSuscriptoresLocal = () => {
    setMostrarModalSuscriptoresLocal(false);
  };

  const cerrarModalDistritos = () => setMostrarModalDistritos(false);
  const cerrarModalEmpleados = () => setMostrarModalEmpleados(false);
  const cerrarModalEmpresas = () => setMostrarModalEmpresas(false);
  const cerrarModalTareas = () => setMostrarModalTareas(false);
  const cerrarModalTipoClientes = () => setMostrarModalTipoClientes(false);
  const cerrarModalCategoriasCliente = () => setMostrarModalCategoriasCliente(false);
  const cerrarModalCondicionesPago = () => setMostrarModalCondicionesPago(false);
  const cerrarModalEstadosCliente = () => setMostrarModalEstadosCliente(false);
  const cerrarModalEstadosProveedor = () => setMostrarModalEstadosProveedor(false);
  const cerrarModalRubrosCliente = () => setMostrarModalRubrosCliente(false);
  const cerrarModalUnidades = () => setMostrarModalUnidades(false);
  const cerrarModalFamiliasInsumos = () => setMostrarModalFamiliasInsumos(false);
  const cerrarModalTiposInsumos = () => setMostrarModalTiposInsumos(false);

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

      {/* Modales */}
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

      {/* Modal de clientes */}
      <ClientesModal 
        estaAbierto={mostrarModalClientes || mostrarModalClientesProp}
        cerrarModal={() => { setMostrarModalClientes(false); cerrarModalClientes && cerrarModalClientes(); }}
      />

      {/* Modal de proveedores */}
      <ProveedoresModal 
        estaAbierto={mostrarModalProveedores || mostrarModalProveedoresProp}
        cerrarModal={() => { setMostrarModalProveedores(false); cerrarModalProveedores && cerrarModalProveedores(); }}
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

      {/* Modal de unidades */}
      <UnidadesModal
        estaAbierto={mostrarModalUnidades}
        cerrarModal={cerrarModalUnidades}
      />

      {/* Modal de familias de insumos */}
      <FamiliasInsumosModal
        estaAbierto={mostrarModalFamiliasInsumos}
        cerrarModal={cerrarModalFamiliasInsumos}
      />

      {/* Modal de productos de insumos */}
      <ProductosInsumosModal
        estaAbierto={mostrarModalProductosInsumos || mostrarModalProductosInsumosProp}
        cerrarModal={() => { setMostrarModalProductosInsumos(false); cerrarModalProductosInsumos && cerrarModalProductosInsumos(); }}
      />

      {/* Modal de tipos de insumos */}
      <TiposInsumosModal
        isOpen={mostrarModalTiposInsumos}
        onClose={cerrarModalTiposInsumos}
        familias={familiasInsumos}
        productos={productosInsumos}
      />

      {/* Modal de insumos */}
      <InsumosModal
        estaAbierto={mostrarModalInsumosLocal}
        cerrarModal={() => { setMostrarModalInsumosLocal(false); cerrarModalInsumos && cerrarModalInsumos(); }}
      />
    </div>
  );
};

export default Dashboard; 