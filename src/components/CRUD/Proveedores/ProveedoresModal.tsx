import React, { useEffect, useState } from 'react';
import { FiEdit, FiPlus, FiSearch, FiTrash2, FiX } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import ProveedorForm from './ProveedorForm';
import './ProveedoresModal.css';

interface Proveedor {
  id: string;
  nombre: string;
  fantasia: string;
  telefono_principal: string;
  email: string;
  cuil_cuit: string;
  direccion: string;
  activo: boolean;
}

interface ProveedoresModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const ProveedoresModal: React.FC<ProveedoresModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [proveedorEditando, setProveedorEditando] = useState<Proveedor | null>(null);
  const { obtenerTexto } = usarTiendaIdioma();

  const datosEjemplo: Proveedor[] = [
    { id: '1', nombre: 'Proveedor Uno', fantasia: 'Prov Uno', telefono_principal: '+54 11 1111-1111', email: 'contacto@provuno.com', cuil_cuit: '30-99999999-9', direccion: 'Av. Rivadavia 100, CABA', activo: true },
    { id: '2', nombre: 'Proveedor Dos', fantasia: 'Prov Dos', telefono_principal: '+54 11 2222-2222', email: 'info@provdos.com', cuil_cuit: '30-88888888-8', direccion: 'Av. Santa Fe 200, CABA', activo: false },
  ];

  useEffect(() => { setProveedores(datosEjemplo); }, []);

  const filtrar = (lista: Proveedor[], activos: boolean) => lista.filter(p => {
    const q = busqueda.toLowerCase();
    const coincide = p.nombre.toLowerCase().includes(q) || p.fantasia.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || p.cuil_cuit.toLowerCase().includes(q);
    return p.activo === activos && coincide;
  });

  const activos = filtrar(proveedores, true);
  const inactivos = filtrar(proveedores, false);

  const abrirNuevo = () => { setProveedorEditando(null); setMostrarFormulario(true); };
  const editar = (p: Proveedor) => { setProveedorEditando(p); setMostrarFormulario(true); };
  const eliminar = (id: string) => { if (confirm(obtenerTexto('confirmar_eliminar'))) { setProveedores(proveedores.filter(p => p.id !== id)); setBusqueda(''); } };
  const guardar = (data: Omit<Proveedor, 'id'>) => {
    if (proveedorEditando) setProveedores(proveedores.map(p => p.id === proveedorEditando.id ? { ...data, id: proveedorEditando.id } : p));
    else setProveedores([...proveedores, { ...data, id: Date.now().toString() }]);
    cerrarFormulario(); setBusqueda('');
  };
  const cerrarFormulario = () => { setMostrarFormulario(false); setProveedorEditando(null); };

  const renderTabla = (items: Proveedor[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="proveedores-tabla">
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
            <tr><td colSpan={6} className="sin-resultados">{obtenerTexto('sin_proveedores') || 'Sin proveedores'}</td></tr>
          ) : items.map(p => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.fantasia}</td>
              <td>{p.email}</td>
              <td>{p.telefono_principal}</td>
              <td>{p.cuil_cuit}</td>
              <td>
                <div className="acciones-botones">
                  <button className="accion-boton editar" onClick={() => editar(p)}><FiEdit /></button>
                  <button className="accion-boton eliminar" onClick={() => eliminar(p.id)}><FiTrash2 /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (!estaAbierto) return null;
  if (mostrarFormulario) return <ProveedorForm proveedor={proveedorEditando} onGuardar={guardar} onCancelar={cerrarFormulario} />;

  return (
    <div className="proveedores-container" onClick={cerrarModal}>
      <div className="proveedores-content" onClick={(e) => e.stopPropagation()}>
        <div className="proveedores-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_proveedores') || 'Gestionar Proveedores'}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}><FiX /></button>
        </div>

        <div className="proveedores-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input type="text" placeholder={obtenerTexto('buscar_proveedores') || 'Buscar proveedores...'} value={busqueda} onChange={(e) => setBusqueda(e.target.value)} className="busqueda-input" />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevo}><FiPlus />{obtenerTexto('nuevo_proveedor') || 'Nuevo Proveedor'}</button>
        </div>

        <div className="filtros-container">
          <button className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(false)}>
            {obtenerTexto('activo')} ({activos.length})
          </button>
          <button className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(!mostrarInactivos)}>
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({inactivos.length})
          </button>
        </div>

        <div className="tabla-container">
          {renderTabla(activos, obtenerTexto('proveedores_activos') || 'Proveedores Activos')}
          {mostrarInactivos && inactivos.length > 0 && (
            <div className="tabla-inactivos">
              {renderTabla(inactivos, obtenerTexto('proveedores_inactivos') || 'Proveedores Inactivos')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProveedoresModal;


