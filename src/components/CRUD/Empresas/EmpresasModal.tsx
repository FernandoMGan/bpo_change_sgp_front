import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import EmpresaForm from './EmpresaForm';
import './EmpresasModal.css';

interface Empresa {
  id: string;
  nombre: string;
  fantasia: string;
  telefono_principal: string;
  email: string;
  cuil_cuit: string;
  direccion: string;
  activo: boolean;
}

interface EmpresasModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const EmpresasModal: React.FC<EmpresasModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [empresaEditando, setEmpresaEditando] = useState<Empresa | null>(null);
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo
  const datosEjemplo: Empresa[] = [
    {
      id: '1',
      nombre: 'Tech Solutions S.A.',
      fantasia: 'Tech Solutions',
      cuil_cuit: '30-12345678-9',
      email: 'contacto@techsolutions.com',
      telefono_principal: '+54 11 1234-5678',
      direccion: 'Av. Corrientes 1234, CABA',
      activo: true
    },
    {
      id: '2',
      nombre: 'Innovación Digital Ltda.',
      fantasia: 'Innovación Digital',
      cuil_cuit: '30-87654321-0',
      email: 'info@innovaciondigital.com',
      telefono_principal: '+54 11 9876-5432',
      direccion: 'Calle Florida 567, CABA',
      activo: true
    },
    {
      id: '3',
      nombre: 'Servicios Web S.R.L.',
      fantasia: 'Servicios Web',
      cuil_cuit: '30-11223344-5',
      email: 'admin@serviciosweb.com',
      telefono_principal: '+54 11 5555-1234',
      direccion: 'Belgrano 789, CABA',
      activo: false
    },
    {
      id: '4',
      nombre: 'Consultoría IT S.A.',
      fantasia: 'Consultoría IT',
      cuil_cuit: '30-99887766-1',
      email: 'ventas@consultoriait.com',
      telefono_principal: '+54 11 7777-8888',
      direccion: 'San Martín 456, CABA',
      activo: true
    },
    {
      id: '5',
      nombre: 'Desarrollo Software Ltda.',
      fantasia: 'Desarrollo Software',
      cuil_cuit: '30-55443322-3',
      email: 'info@desarrollosoftware.com',
      telefono_principal: '+54 11 4444-3333',
      direccion: 'Rivadavia 321, CABA',
      activo: true
    }
  ];

  // Cargar datos solo una vez al montar el componente
  useEffect(() => {
    setEmpresas(datosEjemplo);
  }, []);

  // Función para filtrar empresas por búsqueda y estado
  const filtrarEmpresas = (empresas: Empresa[], activas: boolean) => {
    return empresas.filter(empresa => {
      const coincideBusqueda = 
        empresa.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        empresa.fantasia.toLowerCase().includes(busqueda.toLowerCase()) ||
        empresa.email.toLowerCase().includes(busqueda.toLowerCase()) ||
        empresa.cuil_cuit.toLowerCase().includes(busqueda.toLowerCase());
      
      return empresa.activo === activas && coincideBusqueda;
    });
  };

  const empresasActivas = filtrarEmpresas(empresas, true);
  const empresasInactivas = filtrarEmpresas(empresas, false);

  // Funciones para manejar acciones
  const abrirNuevaEmpresa = () => {
    setEmpresaEditando(null);
    setMostrarFormulario(true);
  };

  const editarEmpresa = (empresa: Empresa) => {
    setEmpresaEditando(empresa);
    setMostrarFormulario(true);
  };

  const eliminarEmpresa = (id: string) => {
    if (confirm(obtenerTexto('confirmar_eliminar'))) {
      setEmpresas(empresas.filter(empresa => empresa.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarEmpresa = (empresaData: Omit<Empresa, 'id'>) => {
    if (empresaEditando) {
      // Editar empresa existente
      setEmpresas(empresas.map(empresa => 
        empresa.id === empresaEditando.id 
          ? { ...empresaData, id: empresaEditando.id }
          : empresa
      ));
    } else {
      // Crear nueva empresa
      const nuevaEmpresa: Empresa = {
        ...empresaData,
        id: Date.now().toString()
      };
      setEmpresas([...empresas, nuevaEmpresa]);
    }
    cerrarFormulario();
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setEmpresaEditando(null);
  };

  // Función para renderizar una tabla de empresas
  const renderizarTablaEmpresas = (empresas: Empresa[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="empresas-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>{obtenerTexto('nombre')}</th>
            <th>{obtenerTexto('fantasia')}</th>
            <th>{obtenerTexto('cuil_cuit')}</th>
            <th>{obtenerTexto('email')}</th>
            <th>{obtenerTexto('telefono')}</th>
            <th>{obtenerTexto('estado')}</th>
            <th>{obtenerTexto('acciones')}</th>
          </tr>
        </thead>
        <tbody>
          {empresas.map((empresa) => (
            <tr key={empresa.id}>
              <td>{empresa.nombre}</td>
              <td>{empresa.fantasia}</td>
              <td>{empresa.cuil_cuit}</td>
              <td>{empresa.email}</td>
              <td>{empresa.telefono_principal}</td>
              <td>
                <span 
                  className={`estado-badge ${empresa.activo ? 'activo' : 'inactivo'}`}
                >
                  {empresa.activo ? obtenerTexto('activo') : obtenerTexto('inactivo')}
                </span>
              </td>
              <td>
                <div className="acciones-botones">
                  <button 
                    className="accion-boton editar" 
                    onClick={() => editarEmpresa(empresa)}
                    title={obtenerTexto('editar_empresa')}
                  >
                    <FiEdit />
                  </button>
                  <button 
                    className="accion-boton eliminar" 
                    onClick={() => eliminarEmpresa(empresa.id)}
                    title={obtenerTexto('eliminar_empresa')}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {empresas.length === 0 && (
        <div className="sin-resultados">
          <p>{obtenerTexto('sin_empresas')}</p>
        </div>
      )}
    </div>
  );

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <EmpresaForm
        empresa={empresaEditando}
        onGuardar={guardarEmpresa}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="empresas-container" onClick={cerrarModal}>
      <div className="empresas-content" onClick={(e) => e.stopPropagation()}>
        <div className="empresas-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_empresas')}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="empresas-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder={obtenerTexto('buscar_empresas')} 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevaEmpresa}>
            <FiPlus />
            {obtenerTexto('nueva_empresa')}
          </button>
        </div>

        {/* Botones de filtro */}
        <div className="filtros-container">
          <button 
            className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(false)}
          >
            {obtenerTexto('activo')} ({empresasActivas.length})
          </button>
          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
          >
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({empresasInactivas.length})
          </button>
        </div>
        
        {/* Contenedor de tablas */}
        <div className="tabla-container">
          {/* Tabla de empresas activas */}
          {renderizarTablaEmpresas(empresasActivas, obtenerTexto('empresas_activas'))}
          
          {/* Tabla de empresas inactivas */}
          {mostrarInactivos && empresasInactivas.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTablaEmpresas(empresasInactivas, obtenerTexto('empresas_inactivas'))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmpresasModal;