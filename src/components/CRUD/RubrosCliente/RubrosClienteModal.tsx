import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import RubroClienteForm from './RubroClienteForm';
import type { RubroCliente } from '../../../types';
import './RubrosClienteModal.css';

interface RubrosClienteModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const RubrosClienteModal: React.FC<RubrosClienteModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [rubros, setRubros] = useState<RubroCliente[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [rubroEditando, setRubroEditando] = useState<RubroCliente | null>(null);

  const datosEjemplo: RubroCliente[] = [
    { id: '01987ff3-6dc7-7-e1c5eb-4bdc58-ed22607caf2e', nemotecnico: 'METALURGICO', descripcion: 'Industrias de procesamiento de metales y aleaciones', activo: true },
    { id: '01987ff3-6dc7-7-abefe8-20eb83-99a110a58018', nemotecnico: 'QUIMICO', descripcion: 'Productos químicos industriales y farmacéuticos', activo: true },
    { id: '01987ff3-6dc7-7-df9ef4-31da8c-216a29580309', nemotecnico: 'TEXTIL', descripcion: 'Confección y procesamiento de textiles', activo: true },
    { id: '01987ff3-6dc7-7-35e7c2-ac8bea-1cf5dd268ff1', nemotecnico: 'ALIMENTICIO', descripcion: 'Procesamiento y elaboración de alimentos', activo: true },
    { id: '01987ff3-6dc7-7-98e6f2-c8f765-0245672c121a', nemotecnico: 'AUTOMOTRIZ', descripcion: 'Fabricación de vehículos y autopartes', activo: true }
  ];

  useEffect(() => { setRubros(datosEjemplo); }, []);

  const filtrarRubros = (rubrosLista: RubroCliente[], activos: boolean) => {
    return rubrosLista.filter(r => {
      const coincide = r.nemotecnico.toLowerCase().includes(busqueda.toLowerCase()) || r.descripcion.toLowerCase().includes(busqueda.toLowerCase());
      return r.activo === activos && coincide;
    });
  };

  const rubrosActivos = filtrarRubros(rubros, true);
  const rubrosInactivos = filtrarRubros(rubros, false);

  const abrirNuevo = () => { setRubroEditando(null); setMostrarFormulario(true); };
  const editarRubro = (r: RubroCliente) => { setRubroEditando(r); setMostrarFormulario(true); };
  const eliminarRubro = (id: string) => {
    if (window.confirm('¿Está seguro de eliminar este rubro?')) {
      setRubros(rubros.filter(r => r.id !== id));
      setBusqueda('');
    }
  };
  const guardarRubro = (r: Omit<RubroCliente, 'id'>) => {
    if (rubroEditando) {
      setRubros(rubros.map(x => x.id === rubroEditando.id ? { ...r, id: rubroEditando.id } : x));
    } else {
      const nuevo: RubroCliente = { ...r, id: Date.now().toString() };
      setRubros([...rubros, nuevo]);
    }
    setMostrarFormulario(false);
    setRubroEditando(null);
    setBusqueda('');
  };
  const cerrarFormulario = () => { setMostrarFormulario(false); setRubroEditando(null); };

  const renderizarTabla = (lista: RubroCliente[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="rubros-cliente-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>Nemotécnico</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {lista.map(r => (
            <tr key={r.id}>
              <td><span className="nemotecnico-badge">{r.nemotecnico}</span></td>
              <td><span className="descripcion-texto" title={r.descripcion}>{r.descripcion}</span></td>
              <td><span className={`estado-badge ${r.activo ? 'activo' : 'inactivo'}`}>{r.activo ? 'Activo' : 'Inactivo'}</span></td>
              <td>
                <div className="acciones-botones">
                  <button className="accion-boton editar" onClick={() => editarRubro(r)} title="Editar rubro"><FiEdit /></button>
                  <button className="accion-boton eliminar" onClick={() => eliminarRubro(r.id)} title="Eliminar rubro"><FiTrash2 /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {lista.length === 0 && (
        <div className="sin-resultados"><p>No hay rubros {titulo.toLowerCase()}</p></div>
      )}
    </div>
  );

  if (!estaAbierto) return null;

  if (mostrarFormulario) {
    return <RubroClienteForm rubro={rubroEditando} onGuardar={guardarRubro} onCancelar={cerrarFormulario} />;
  }

  return (
    <div className="rubros-cliente-container" onClick={cerrarModal}>
      <div className="rubros-cliente-content" onClick={(e) => e.stopPropagation()}>
        <div className="rubros-cliente-header">
          <h1 className="BackGroundColorTitules">Gestionar Rubros de Cliente</h1>
          <button className="cerrar-boton" onClick={cerrarModal}><FiX /></button>
        </div>

        <div className="rubros-cliente-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input type="text" placeholder="Buscar rubros..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} className="busqueda-input" />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevo}><FiPlus />Nuevo Rubro</button>
        </div>

        <div className="filtros-container">
          <button className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(false)}>Activos ({rubrosActivos.length})</button>
          <button className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(!mostrarInactivos)}>{mostrarInactivos ? 'Ocultar Inactivos' : 'Mostrar Inactivos'} ({rubrosInactivos.length})</button>
        </div>

        <div className="tabla-container">
          {renderizarTabla(rubrosActivos, 'Rubros Activos')}
          {mostrarInactivos && rubrosInactivos.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTabla(rubrosInactivos, 'Rubros Inactivos')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RubrosClienteModal;
