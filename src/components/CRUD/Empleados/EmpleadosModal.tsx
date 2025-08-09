import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import EmpleadoForm from './EmpleadoForm';
import './EmpleadosModal.css';

interface Empleado {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  cargo: string;
  departamento: string;
  activo: boolean;
}

interface EmpleadosModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const EmpleadosModal: React.FC<EmpleadosModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [empleadoEditando, setEmpleadoEditando] = useState<Empleado | null>(null);
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo
  const datosEjemplo: Empleado[] = [
    {
      id: '1',
      nombre: 'Juan',
      apellido: 'Pérez',
      email: 'juan.perez@empresa.com',
      telefono: '+54 11 1234-5678',
      cargo: 'Operario',
      departamento: 'Mantenimiento',
      activo: true
    },
    {
      id: '2',
      nombre: 'María',
      apellido: 'González',
      email: 'maria.gonzalez@empresa.com',
      telefono: '+54 11 2345-6789',
      cargo: 'Supervisor',
      departamento: 'Operaciones',
      activo: true
    },
    {
      id: '3',
      nombre: 'Carlos',
      apellido: 'López',
      email: 'carlos.lopez@empresa.com',
      telefono: '+54 11 3456-7890',
      cargo: 'Técnico',
      departamento: 'Sistemas',
      activo: false
    },
    {
      id: '4',
      nombre: 'Ana',
      apellido: 'Martínez',
      email: 'ana.martinez@empresa.com',
      telefono: '+54 11 4567-8901',
      cargo: 'Analista',
      departamento: 'Finanzas',
      activo: false
    },
    {
      id: '5',
      nombre: 'Roberto',
      apellido: 'Fernández',
      email: 'roberto.fernandez@empresa.com',
      telefono: '+54 11 5678-9012',
      cargo: 'Gerente',
      departamento: 'Recursos Humanos',
      activo: true
    }
  ];

  // Cargar datos de ejemplo al montar el componente
  useEffect(() => {
    setEmpleados(datosEjemplo);
  }, []);

  // Función para filtrar empleados por búsqueda y estado
  const filtrarEmpleados = (empleados: Empleado[], activos: boolean) => {
    return empleados.filter(empleado => {
      const coincideBusqueda = 
        empleado.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        empleado.apellido.toLowerCase().includes(busqueda.toLowerCase()) ||
        empleado.email.toLowerCase().includes(busqueda.toLowerCase()) ||
        empleado.cargo.toLowerCase().includes(busqueda.toLowerCase());
      
      return empleado.activo === activos && coincideBusqueda;
    });
  };

  // Empleados activos filtrados
  const empleadosActivos = filtrarEmpleados(empleados, true);
  
  // Empleados inactivos filtrados
  const empleadosInactivos = filtrarEmpleados(empleados, false);

  // Funciones CRUD
  const abrirNuevoEmpleado = () => {
    setEmpleadoEditando(null);
    setMostrarFormulario(true);
  };

  const editarEmpleado = (empleado: Empleado) => {
    setEmpleadoEditando(empleado);
    setMostrarFormulario(true);
  };

  const eliminarEmpleado = (id: string) => {
    if (window.confirm(obtenerTexto('confirmar_eliminacion_empleado'))) {
      setEmpleados(empleados.filter(emp => emp.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarEmpleado = (empleado: Omit<Empleado, 'id'>) => {
    if (empleadoEditando) {
      // Editar empleado existente
      setEmpleados(empleados.map(emp => 
        emp.id === empleadoEditando.id 
          ? { ...empleado, id: empleadoEditando.id }
          : emp
      ));
    } else {
      // Crear nuevo empleado
      const nuevoEmpleado: Empleado = {
        ...empleado,
        id: Date.now().toString()
      };
      setEmpleados([...empleados, nuevoEmpleado]);
    }
    setMostrarFormulario(false);
    setEmpleadoEditando(null);
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setEmpleadoEditando(null);
  };

  // Función para renderizar una tabla de empleados
  const renderizarTablaEmpleados = (empleados: Empleado[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="empleados-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>{obtenerTexto('nombre')}</th>
            <th>{obtenerTexto('apellido')}</th>
            <th>{obtenerTexto('email')}</th>
            <th>{obtenerTexto('telefono')}</th>
            <th>{obtenerTexto('cargo')}</th>
            <th>{obtenerTexto('departamento')}</th>
            <th>{obtenerTexto('estado')}</th>
            <th>{obtenerTexto('acciones')}</th>
          </tr>
        </thead>
        <tbody>
          {empleados.map((empleado) => (
            <tr key={empleado.id}>
              <td>{empleado.nombre}</td>
              <td>{empleado.apellido}</td>
              <td>{empleado.email}</td>
              <td>{empleado.telefono}</td>
              <td>{empleado.cargo}</td>
              <td>{empleado.departamento}</td>
              <td>
                <span 
                  className={`estado-badge ${empleado.activo ? 'activo' : 'inactivo'}`}
                >
                  {empleado.activo ? obtenerTexto('activo') : obtenerTexto('inactivo')}
                </span>
              </td>
              <td>
                <div className="acciones-botones">
                  <button 
                    className="accion-boton editar" 
                    onClick={() => editarEmpleado(empleado)}
                    title={obtenerTexto('editar_empleado')}
                  >
                    <FiEdit />
                  </button>
                  <button 
                    className="accion-boton eliminar" 
                    onClick={() => eliminarEmpleado(empleado.id)}
                    title={obtenerTexto('eliminar_empleado')}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {empleados.length === 0 && (
        <div className="sin-resultados">
          <p>{obtenerTexto('sin_empleados')}</p>
        </div>
      )}
    </div>
  );

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <EmpleadoForm
        empleado={empleadoEditando}
        onGuardar={guardarEmpleado}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="empleados-container" onClick={cerrarModal}>
      <div className="empleados-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="empleados-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_empleados')}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="empleados-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder={obtenerTexto('buscar_empleados')} 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevoEmpleado}>
            <FiPlus />
            {obtenerTexto('nuevo_empleado')}
          </button>
        </div>

        {/* Botones de filtro */}
        <div className="filtros-container">
          <button 
            className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(false)}
          >
            {obtenerTexto('activo')} ({empleadosActivos.length})
          </button>
          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
          >
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({empleadosInactivos.length})
          </button>
        </div>
        
        {/* Contenedor de tablas */}
        <div className="tabla-container">
          {/* Tabla de empleados activos */}
          {renderizarTablaEmpleados(empleadosActivos, obtenerTexto('empleados_activos'))}
          
          {/* Tabla de empleados inactivos */}
          {mostrarInactivos && empleadosInactivos.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTablaEmpleados(empleadosInactivos, obtenerTexto('empleados_inactivos'))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmpleadosModal; 