import React, { useEffect, useState } from 'react';
import { FiEdit, FiPlus, FiSearch, FiTrash2, FiX } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import ClienteForm from './ClienteForm';
import './ClientesModal.css';

interface Cliente {
  id: string;
  nombre: string;
  fantasia: string;
  telefono_principal: string;
  email: string;
  cuil_cuit: string;
  direccion: string;
  activo: boolean;
}

interface ClientesModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const ClientesModal: React.FC<ClientesModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [clienteEditando, setClienteEditando] = useState<Cliente | null>(null);
  const { obtenerTexto } = usarTiendaIdioma();

  const datosEjemplo: Cliente[] = [
    {
      id: '1',
      nombre: 'Cliente Uno S.A.',
      fantasia: 'Cliente Uno',
      telefono_principal: '+54 11 2222-1111',
      email: 'contacto@clienteuno.com',
      cuil_cuit: '30-11111111-1',
      direccion: 'Av. Siempreviva 742, CABA',
      activo: true,
    },
    {
      id: '2',
      nombre: 'Cliente Dos SRL',
      fantasia: 'Cliente Dos',
      telefono_principal: '+54 11 3333-2222',
      email: 'info@clientedos.com',
      cuil_cuit: '30-22222222-2',
      direccion: 'Calle Lima 123, CABA',
      activo: false,
    },
  ];

  useEffect(() => {
    setClientes(datosEjemplo);
  }, []);

  const filtrarClientes = (lista: Cliente[], activos: boolean) =>
    lista.filter((c) => {
      const coincideBusqueda =
        c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        c.fantasia.toLowerCase().includes(busqueda.toLowerCase()) ||
        c.email.toLowerCase().includes(busqueda.toLowerCase()) ||
        c.cuil_cuit.toLowerCase().includes(busqueda.toLowerCase());
      return c.activo === activos && coincideBusqueda;
    });

  const clientesActivos = filtrarClientes(clientes, true);
  const clientesInactivos = filtrarClientes(clientes, false);

  const abrirNuevoCliente = () => {
    setClienteEditando(null);
    setMostrarFormulario(true);
  };

  const editarCliente = (cliente: Cliente) => {
    setClienteEditando(cliente);
    setMostrarFormulario(true);
  };

  const eliminarCliente = (id: string) => {
    if (confirm(obtenerTexto('confirmar_eliminar'))) {
      setClientes(clientes.filter((c) => c.id !== id));
      setBusqueda('');
    }
  };

  const guardarCliente = (clienteData: Omit<Cliente, 'id'>) => {
    if (clienteEditando) {
      setClientes(
        clientes.map((c) => (c.id === clienteEditando.id ? { ...clienteData, id: clienteEditando.id } : c))
      );
    } else {
      const nuevo: Cliente = { ...clienteData, id: Date.now().toString() };
      setClientes([...clientes, nuevo]);
    }
    cerrarFormulario();
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setClienteEditando(null);
  };

  const renderizarTabla = (items: Cliente[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="clientes-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>{obtenerTexto('nombre')}</th>
            <th>{obtenerTexto('fantasia')}</th>
            <th>{obtenerTexto('email')}</th>
            <th>{obtenerTexto('telefono')}</th>
            <th>{obtenerTexto('cuil_cuit')}</th>
            <th>{obtenerTexto('acciones')}</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={6} className="sin-resultados">{obtenerTexto('sin_clientes') || 'Sin clientes'}</td>
            </tr>
          ) : (
            items.map((c) => (
              <tr key={c.id}>
                <td>{c.nombre}</td>
                <td>{c.fantasia}</td>
                <td>{c.email}</td>
                <td>{c.telefono_principal}</td>
                <td>{c.cuil_cuit}</td>
                <td>
                  <div className="acciones-botones">
                    <button className="accion-boton editar" onClick={() => editarCliente(c)}>
                      <FiEdit />
                    </button>
                    <button className="accion-boton eliminar" onClick={() => eliminarCliente(c.id)}>
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  if (!estaAbierto) return null;

  if (mostrarFormulario) {
    return (
      <ClienteForm
        cliente={clienteEditando}
        onGuardar={guardarCliente}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="clientes-container" onClick={cerrarModal}>
      <div className="clientes-content" onClick={(e) => e.stopPropagation()}>
        <div className="clientes-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_clientes') || 'Gestionar Clientes'}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>

        <div className="clientes-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input
              type="text"
              placeholder={obtenerTexto('buscar_clientes') || 'Buscar clientes...'}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="busqueda-input"
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevoCliente}>
            <FiPlus />
            {obtenerTexto('nuevo_cliente') || 'Nuevo Cliente'}
          </button>
        </div>

        <div className="filtros-container">
          <button className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(false)}>
            {obtenerTexto('activo')} ({clientesActivos.length})
          </button>
          <button className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(!mostrarInactivos)}>
            {mostrarInactivos ? (obtenerTexto('ocultar_inactivos')) : (obtenerTexto('mostrar_inactivos'))} ({clientesInactivos.length})
          </button>
        </div>

        <div className="tabla-container">
          {renderizarTabla(clientesActivos, obtenerTexto('clientes_activos') || 'Clientes Activos')}
          {mostrarInactivos && clientesInactivos.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTabla(clientesInactivos, obtenerTexto('clientes_inactivos') || 'Clientes Inactivos')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientesModal;


