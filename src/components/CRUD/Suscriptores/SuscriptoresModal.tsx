import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit, FiTrash2, FiSearch, FiX } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import SuscriptorForm from './SuscriptorForm';
import './SuscriptoresModal.css';

interface Suscriptor {
  id: string;
  nombre: string;
  fantasia: string;
  telefono_principal: string;
  email: string;
  cuil_cuit: string;
  estado_suscripcion: 'active' | 'suspended' | 'cancelled';
  fecha_suscripcion: Date;
  fecha_vencimiento: Date;
}

interface SuscriptoresModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const SuscriptoresModal: React.FC<SuscriptoresModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [suscriptores, setSuscriptores] = useState<Suscriptor[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [suscriptorEditando, setSuscriptorEditando] = useState<Suscriptor | null>(null);
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo simplificados
  const datosEjemplo: Suscriptor[] = [
    {
      id: '1',
      nombre: 'Empresa ABC S.A.',
      fantasia: 'ABC',
      telefono_principal: '+54 11 1234-5678',
      email: 'contacto@abc.com',
      cuil_cuit: '30-12345678-9',
      estado_suscripcion: 'active',
      fecha_suscripcion: new Date('2024-01-15'),
      fecha_vencimiento: new Date('2025-01-15')
    },
    {
      id: '2',
      nombre: 'Compañía XYZ Ltda.',
      fantasia: 'XYZ',
      telefono_principal: '+54 11 9876-5432',
      email: 'info@xyz.com',
      cuil_cuit: '30-87654321-0',
      estado_suscripcion: 'suspended',
      fecha_suscripcion: new Date('2023-06-20'),
      fecha_vencimiento: new Date('2024-06-20')
    },
    {
      id: '3',
      nombre: 'Servicios Delta S.R.L.',
      fantasia: 'Delta',
      telefono_principal: '+54 11 5555-1234',
      email: 'admin@delta.com',
      cuil_cuit: '30-11223344-5',
      estado_suscripcion: 'active',
      fecha_suscripcion: new Date('2024-03-10'),
      fecha_vencimiento: new Date('2025-03-10')
    },
    {
      id: '4',
      nombre: 'Industrias Gamma S.A.',
      fantasia: 'Gamma',
      telefono_principal: '+54 11 7777-8888',
      email: 'ventas@gamma.com',
      cuil_cuit: '30-99887766-1',
      estado_suscripcion: 'cancelled',
      fecha_suscripcion: new Date('2023-12-01'),
      fecha_vencimiento: new Date('2024-12-01')
    },
    {
      id: '5',
      nombre: 'Comercial Omega Ltda.',
      fantasia: 'Omega',
      telefono_principal: '+54 11 4444-3333',
      email: 'info@omega.com',
      cuil_cuit: '30-55443322-3',
      estado_suscripcion: 'active',
      fecha_suscripcion: new Date('2024-02-15'),
      fecha_vencimiento: new Date('2025-02-15')
    }
  ];

  // Cargar datos solo una vez al montar el componente
  useEffect(() => {
    setSuscriptores(datosEjemplo);
  }, []);

  // Función para filtrar suscriptores por búsqueda y estado
  const filtrarSuscriptores = (suscriptores: Suscriptor[], activos: boolean) => {
    return suscriptores.filter(suscriptor => {
      const coincideBusqueda = 
        suscriptor.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        suscriptor.fantasia.toLowerCase().includes(busqueda.toLowerCase()) ||
        suscriptor.email.toLowerCase().includes(busqueda.toLowerCase());
      
      // Considerar activos solo los que tienen estado 'active'
      const esActivo = suscriptor.estado_suscripcion === 'active';
      
      return esActivo === activos && coincideBusqueda;
    });
  };

  // Suscriptores activos filtrados
  const suscriptoresActivos = filtrarSuscriptores(suscriptores, true);
  
  // Suscriptores inactivos filtrados (suspended y cancelled)
  const suscriptoresInactivos = filtrarSuscriptores(suscriptores, false);

  // Función para obtener el color del estado
  const obtenerColorEstado = (estado: string) => {
    switch (estado) {
      case 'active': return '#4CAF50';
      case 'suspended': return '#FF9800';
      case 'cancelled': return '#F44336';
      default: return '#6c757d';
    }
  };

  // Función para obtener el texto del estado
  const obtenerTextoEstado = (estado: string) => {
    switch (estado) {
      case 'active': return obtenerTexto('activo');
      case 'suspended': return obtenerTexto('suspendido');
      case 'cancelled': return obtenerTexto('cancelado');
      default: return estado;
    }
  };

  // Función para formatear fecha
  const formatearFecha = (fecha: Date) => {
    return fecha.toLocaleDateString('es-ES');
  };

  // Funciones CRUD
  const abrirNuevoSuscriptor = () => {
    setSuscriptorEditando(null);
    setMostrarFormulario(true);
  };

  const editarSuscriptor = (suscriptor: Suscriptor) => {
    setSuscriptorEditando(suscriptor);
    setMostrarFormulario(true);
  };

  const eliminarSuscriptor = (id: string) => {
    if (window.confirm(obtenerTexto('confirmar_eliminacion_suscriptor'))) {
      setSuscriptores(prev => prev.filter(s => s.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarSuscriptor = (suscriptor: Omit<Suscriptor, 'id'>) => {
    if (suscriptorEditando) {
      // Editar
      setSuscriptores(prev => prev.map(s => 
        s.id === suscriptorEditando.id 
          ? { ...suscriptor, id: suscriptorEditando.id }
          : s
      ));
    } else {
      // Crear nuevo
      const nuevoSuscriptor: Suscriptor = {
        ...suscriptor,
        id: Date.now().toString()
      };
      setSuscriptores(prev => [...prev, nuevoSuscriptor]);
    }
    cerrarFormulario();
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setSuscriptorEditando(null);
  };

  // Función para renderizar una tabla de suscriptores
  const renderizarTablaSuscriptores = (suscriptores: Suscriptor[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="suscriptores-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>{obtenerTexto('nombre')}</th>
            <th>{obtenerTexto('fantasia')}</th>
            <th>{obtenerTexto('email')}</th>
            <th>{obtenerTexto('telefono')}</th>
            <th>{obtenerTexto('estado')}</th>
            <th>{obtenerTexto('vencimiento')}</th>
            <th>{obtenerTexto('acciones')}</th>
          </tr>
        </thead>
        <tbody>
          {suscriptores.map((suscriptor) => (
            <tr key={suscriptor.id}>
              <td>{suscriptor.nombre}</td>
              <td>{suscriptor.fantasia}</td>
              <td>{suscriptor.email}</td>
              <td>{suscriptor.telefono_principal}</td>
              <td>
                <span 
                  className="estado-badge"
                  style={{ backgroundColor: obtenerColorEstado(suscriptor.estado_suscripcion) }}
                >
                  {obtenerTextoEstado(suscriptor.estado_suscripcion)}
                </span>
              </td>
              <td>{formatearFecha(suscriptor.fecha_vencimiento)}</td>
              <td>
                <div className="acciones-botones">
                  <button 
                    className="accion-boton editar" 
                    onClick={() => editarSuscriptor(suscriptor)}
                    title={obtenerTexto('editar_suscriptor')}
                  >
                    <FiEdit />
                  </button>
                  <button 
                    className="accion-boton eliminar" 
                    onClick={() => eliminarSuscriptor(suscriptor.id)}
                    title={obtenerTexto('eliminar_suscriptor')}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {suscriptores.length === 0 && (
        <div className="sin-resultados">
          <p>{obtenerTexto('sin_suscriptores')}</p>
        </div>
      )}
    </div>
  );

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <SuscriptorForm
        suscriptor={suscriptorEditando}
        onGuardar={guardarSuscriptor}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="suscriptores-container" onClick={cerrarModal}>
      <div className="suscriptores-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="suscriptores-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_suscriptores')}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="suscriptores-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder={obtenerTexto('buscar_suscriptores')} 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevoSuscriptor}>
            <FiPlus />
            {obtenerTexto('nuevo_suscriptor')}
          </button>
        </div>

        {/* Botones de filtro */}
        <div className="filtros-container">
          <button 
            className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(false)}
          >
            {obtenerTexto('activo')} ({suscriptoresActivos.length})
          </button>
          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
          >
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({suscriptoresInactivos.length})
          </button>
        </div>
        
        {/* Contenedor de tablas */}
        <div className="tabla-container">
          {/* Tabla de suscriptores activos */}
          {renderizarTablaSuscriptores(suscriptoresActivos, obtenerTexto('suscriptores_activos'))}
          
          {/* Tabla de suscriptores inactivos */}
          {mostrarInactivos && suscriptoresInactivos.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTablaSuscriptores(suscriptoresInactivos, obtenerTexto('suscriptores_inactivos'))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuscriptoresModal; 