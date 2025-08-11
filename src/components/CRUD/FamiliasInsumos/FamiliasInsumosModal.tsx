import React, { useEffect, useState } from 'react';
import { FiEdit, FiPlus, FiSearch, FiTrash2, FiX } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import FamiliaInsumoForm from './FamiliaInsumoForm';
import './FamiliasInsumosModal.css';

interface FamiliaInsumo {
  id: string;
  nombre: string;
  activo: boolean;
}

interface FamiliasInsumosModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const FamiliasInsumosModal: React.FC<FamiliasInsumosModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [familias, setFamilias] = useState<FamiliaInsumo[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [familiaEditando, setFamiliaEditando] = useState<FamiliaInsumo | null>(null);
  const [renderKey, setRenderKey] = useState(0); // Force re-render key
  const { obtenerTexto } = usarTiendaIdioma();

  const datosEjemplo: FamiliaInsumo[] = [
    { "id": "018ff0c3-d5a4-7786-b201-8cd7f117a110", "nombre": "AUTOADHESIVOS", "activo": true },
    { "id": "018ff0c3-d5ad-7b22-892e-83930179bfc1", "nombre": "BARNICES ADHESIVOS", "activo": true },
    { "id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "nombre": "EMPAQUE", "activo": true },
    { "id": "018ff0c3-d5bf-78ae-a2e3-9c6742e6a487", "nombre": "FOILS PARA STAMPING", "activo": true },
    { "id": "018ff0c3-d5c8-7930-a8e3-040eb9ad82ee", "nombre": "LAMINADOS", "activo": true },
    { "id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "nombre": "MATERIALES", "activo": true },
    { "id": "018ff0c3-d5da-7245-be77-7f9ea66ab8ca", "nombre": "PAPELES", "activo": true },
    { "id": "018ff0c3-d5e3-7bc3-87b6-b6234366e33f", "nombre": "PAPELES OBRA S/ADH.", "activo": true },
    { "id": "018ff0c3-d5ec-7213-93e1-5e36adb04034", "nombre": "PAPELES TERMICOS AUTOADHESIVOS", "activo": true },
    { "id": "018ff0c3-d5f5-7e0e-96b9-3fe8d653e0b3", "nombre": "PAPELES TERMICOS SIN ADHESIVO", "activo": true },
    { "id": "018ff0c3-d5fe-7b67-bf8a-c4b8a4435419", "nombre": "PLANCHAS DE IMPRESIÓN", "activo": true },
    { "id": "018ff0c3-d607-74b4-aeb3-ee592ead5286", "nombre": "SINTETICOS", "activo": true },
    { "id": "018ff0c3-d610-7771-97f6-3c7d1b0aab41", "nombre": "SULFITOS", "activo": true },
    { "id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "nombre": "TINTAS", "activo": true },
    { "id": "018ff0c3-d622-71e5-8ed9-546a3da9787b", "nombre": "TINTAS OFFSET PASTA UV", "activo": true },
    // Familias inactivas para pruebas
    { "id": "018ff0c3-d62b-7b0a-8f1a-123456789abc", "nombre": "MATERIALES OBSOLETOS", "activo": false },
    { "id": "018ff0c3-d634-7c0b-9f2b-234567890bcd", "nombre": "INSUMOS DESCONTINUADOS", "activo": false }
  ];

  useEffect(() => {
    setFamilias(datosEjemplo);
  }, []);

  // Debug effect to monitor familias state changes
  useEffect(() => {
    console.log('Estado de familias actualizado:', familias.length, 'familias');
  }, [familias]);

  const filtrarFamilias = (lista: FamiliaInsumo[], activos: boolean) => {
    const resultado = lista.filter((f) => {
      const coincideBusqueda = f.nombre.toLowerCase().includes(busqueda.toLowerCase());
      return f.activo === activos && coincideBusqueda;
    });
    
    console.log(`Filtrando familias ${activos ? 'activas' : 'inactivas'}:`, resultado.length);
    return resultado;
  };

  const familiasActivas = filtrarFamilias(familias, true);
  const familiasInactivas = filtrarFamilias(familias, false);

  const abrirNuevaFamilia = () => {
    setFamiliaEditando(null);
    setMostrarFormulario(true);
  };

  const editarFamilia = (familia: FamiliaInsumo) => {
    setFamiliaEditando(familia);
    setMostrarFormulario(true);
  };

  const eliminarFamilia = (id: string) => {
    if (confirm(obtenerTexto('confirmar_eliminar'))) {
      console.log('Eliminando familia con ID:', id);
      console.log('Familias antes de eliminar:', familias.length);
      
      setFamilias(prevFamilias => {
        const nuevasFamilias = prevFamilias.filter((f) => f.id !== id);
        console.log('Familias después de filtrar:', nuevasFamilias.length);
        return nuevasFamilias;
      });
      
      setBusqueda(''); // Clear search to show all results
      setRenderKey(prev => prev + 1); // Force re-render
      
      console.log('Estado actualizado, nuevas familias:', familias.length);
    }
  };

  const guardarFamilia = (familiaData: FamiliaInsumo) => {
    console.log('Guardando familia:', familiaData);
    console.log('Familias antes de guardar:', familias.length);
    
    if (familiaEditando) {
      // Editing existing family
      setFamilias(prevFamilias => {
        const nuevasFamilias = prevFamilias.map((f) => 
          f.id === familiaEditando.id ? { ...familiaData } : f
        );
        console.log('Familia editada, nuevas familias:', nuevasFamilias.length);
        return nuevasFamilias;
      });
    } else {
      // Adding new family
      setFamilias(prevFamilias => {
        const nuevasFamilias = [...prevFamilias, { ...familiaData }];
        console.log('Nueva familia agregada, total familias:', nuevasFamilias.length);
        return nuevasFamilias;
      });
    }
    
    setRenderKey(prev => prev + 1); // Force re-render
    cerrarFormulario();
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setFamiliaEditando(null);
  };

  const renderizarTabla = (items: FamiliaInsumo[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="familias-insumos-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>ID</th>
            <th>{obtenerTexto('nombre')}</th>
            <th>{obtenerTexto('acciones')}</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={3} className="sin-resultados">{obtenerTexto('sin_familias_insumos') || 'Sin familias de insumos'}</td>
            </tr>
          ) : (
            items.map((f) => (
              <tr key={f.id}>
                <td className="id-cell">
                  <span className="id-text" title={f.id}>{f.id.substring(0, 8)}...</span>
                </td>
                <td>{f.nombre}</td>
                <td>
                  <div className="acciones-botones">
                    <button className="accion-boton editar" onClick={() => editarFamilia(f)}>
                      <FiEdit />
                    </button>
                    <button className="accion-boton eliminar" onClick={() => eliminarFamilia(f.id)}>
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
      <FamiliaInsumoForm
        familia={familiaEditando || undefined}
        onSave={guardarFamilia}
        onCancel={cerrarFormulario}
      />
    );
  }

  return (
    <div className="familias-insumos-container" onClick={cerrarModal} key={renderKey}>
      <div className="familias-insumos-content" onClick={(e) => e.stopPropagation()}>
        <div className="familias-insumos-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_familias_insumos') || 'Gestionar Familias de Insumos'}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>

        <div className="familias-insumos-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input
              type="text"
              placeholder={obtenerTexto('buscar_familias_insumos') || 'Buscar familias de insumos...'}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="busqueda-input"
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevaFamilia}>
            <FiPlus />
            {obtenerTexto('nueva_familia_insumo') || 'Nueva Familia de Insumo'}
          </button>
        </div>

        <div className="filtros-container">
          <button className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(false)}>
            {obtenerTexto('activo')} ({familiasActivas.length})
          </button>
          <button className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(!mostrarInactivos)}>
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({familiasInactivas.length})
          </button>
        </div>

        <div className="tabla-container">
          {renderizarTabla(familiasActivas, obtenerTexto('familias_insumos_activas') || 'Familias de Insumos Activas')}
          {mostrarInactivos && familiasInactivas.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTabla(familiasInactivas, obtenerTexto('familias_insumos_inactivas') || 'Familias de Insumos Inactivas')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FamiliasInsumosModal;
