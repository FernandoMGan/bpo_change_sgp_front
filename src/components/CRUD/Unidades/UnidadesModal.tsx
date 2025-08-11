import React, { useEffect, useState } from 'react';
import { FiEdit, FiPlus, FiSearch, FiTrash2, FiX } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import UnidadForm from './UnidadForm';
import './UnidadesModal.css';

interface Unidad {
  id: string;
  nombre: string;
  simbolo: string;
  descripcion: string;
  activo: boolean;
}

interface UnidadesModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const UnidadesModal: React.FC<UnidadesModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [unidades, setUnidades] = useState<Unidad[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [unidadEditando, setUnidadEditando] = useState<Unidad | null>(null);
  const [renderKey, setRenderKey] = useState(0); // Force re-render key
  const { obtenerTexto } = usarTiendaIdioma();

  const datosEjemplo: Unidad[] = [
    { "id": "018ea3b3-b6a8-77ee-9a1d-7cf62b13d9e0", "nombre": "10 METROS CUADRADOS", "simbolo": "10m2", "descripcion": "Unidad de medida para superficies de 10 metros cuadrados", "activo": true },
    { "id": "018ea3b4-d308-77e2-b4a7-bc6b685ff90e", "nombre": "BOBINAS", "simbolo": "BOB", "descripcion": "Unidad de medida para bobinas de material", "activo": true },
    { "id": "018ea3b4-d6d6-7a0a-ab10-4f2bbde6a424", "nombre": "CAJAS", "simbolo": "CAJ", "descripcion": "Unidad de medida para cajas de productos", "activo": true },
    { "id": "018ea3b4-d88e-7231-81b0-70ce7d9e4a16", "nombre": "CENTIMETROS", "simbolo": "CM", "descripcion": "Unidad de medida de longitud en centímetros", "activo": true },
    { "id": "018ea3b4-d902-7990-9fc4-7580b36d76c3", "nombre": "CENTIMETROS CUADRADO", "simbolo": "CM2", "descripcion": "Unidad de medida para superficies en centímetros cuadrados", "activo": true },
    { "id": "018ea3b4-d988-739a-b13c-e9615261b3d8", "nombre": "DOLARES", "simbolo": "U$S", "descripcion": "Unidad de moneda en dólares estadounidenses", "activo": true },
    { "id": "018ea3b4-d9e4-7015-8595-74cdf7ea1440", "nombre": "GRAMOS", "simbolo": "GR", "descripcion": "Unidad de medida de peso en gramos", "activo": true },
    { "id": "018ea3b4-da64-74f2-af66-665b679f0e2c", "nombre": "HORA", "simbolo": "HS", "descripcion": "Unidad de medida de tiempo en horas", "activo": true },
    { "id": "018ea3b4-dae4-7ad6-9604-4797208ddbe1", "nombre": "KILOS", "simbolo": "KG", "descripcion": "Unidad de medida de peso en kilogramos", "activo": true },
    { "id": "018ea3b4-db44-755b-8f63-1be7831c3527", "nombre": "LITROS", "simbolo": "LT", "descripcion": "Unidad de medida de volumen en litros", "activo": true },
    { "id": "018ea3b4-dba8-7414-99e9-1be7bf7fac8d", "nombre": "METRO CUADRADO", "simbolo": "M2", "descripcion": "Unidad de medida para superficies en metros cuadrados", "activo": true },
    { "id": "018ea3b4-dc04-7206-927b-2d9d0df49f2d", "nombre": "METRO LINEAL", "simbolo": "ML", "descripcion": "Unidad de medida de longitud en metros lineales", "activo": true },
    { "id": "018ea3b4-dc60-736c-82d1-bf3876ecc2bb", "nombre": "MILLARES", "simbolo": "MIL", "descripcion": "Unidad de medida para cantidades en millares", "activo": true },
    { "id": "018ea3b4-dcc0-7895-97e1-97d18f229f8d", "nombre": "PALETS", "simbolo": "PLT", "descripcion": "Unidad de medida para palets de productos", "activo": true },
    { "id": "018ea3b4-dd18-715c-ae49-61694e1c4054", "nombre": "PESOS", "simbolo": "$", "descripcion": "Unidad de moneda en pesos argentinos", "activo": true },
    { "id": "018ea3b4-dd7a-796e-ad2c-cbb547a226b9", "nombre": "PIES", "simbolo": "FT", "descripcion": "Unidad de medida de longitud en pies", "activo": true },
    { "id": "018ea3b4-dde0-73e8-be8f-d13fcc6f9887", "nombre": "PORCENTAJE", "simbolo": "%", "descripcion": "Unidad de medida para porcentajes", "activo": true },
    { "id": "018ea3b4-de36-7b0c-a5a6-0512e5b4e7e7", "nombre": "PULGADAS", "simbolo": "INC", "descripcion": "Unidad de medida de longitud en pulgadas", "activo": true },
    { "id": "018ea3b4-de90-7d0c-af2c-2b4704877c10", "nombre": "RESMAS", "simbolo": "RES", "descripcion": "Unidad de medida para resmas de papel", "activo": true },
    { "id": "018ea3b4-dee2-759a-b09d-0c9a7f462fce", "nombre": "UNIDAD", "simbolo": "UNI", "descripcion": "Unidad de medida básica para productos individuales", "activo": true },
    // Unidades inactivas para pruebas
    { "id": "018ea3b4-dee3-759b-b09e-0c9a7f462fcf", "nombre": "YARDAS", "simbolo": "YD", "descripcion": "Unidad de medida de longitud en yardas (obsoleta)", "activo": false },
    { "id": "018ea3b4-dee4-759c-b09f-0c9a7f462fd0", "nombre": "GALONES", "simbolo": "GAL", "descripcion": "Unidad de medida de volumen en galones (obsoleta)", "activo": false }
  ];

  useEffect(() => {
    setUnidades(datosEjemplo);
  }, []);

  // Debug effect to monitor unidades state changes
  useEffect(() => {
    console.log('Estado de unidades actualizado:', unidades.length, 'unidades');
  }, [unidades]);

  const filtrarUnidades = (lista: Unidad[], activos: boolean) => {
    const resultado = lista.filter((u) => {
      const coincideBusqueda =
        u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        u.simbolo.toLowerCase().includes(busqueda.toLowerCase());
      return u.activo === activos && coincideBusqueda;
    });
    
    console.log(`Filtrando unidades ${activos ? 'activas' : 'inactivas'}:`, resultado.length);
    return resultado;
  };

  const unidadesActivas = filtrarUnidades(unidades, true);
  const unidadesInactivas = filtrarUnidades(unidades, false);

  const abrirNuevaUnidad = () => {
    setUnidadEditando(null);
    setMostrarFormulario(true);
  };

  const editarUnidad = (unidad: Unidad) => {
    setUnidadEditando(unidad);
    setMostrarFormulario(true);
  };

  const eliminarUnidad = (id: string) => {
    if (confirm(obtenerTexto('confirmar_eliminar'))) {
      console.log('Eliminando unidad con ID:', id);
      console.log('Unidades antes de eliminar:', unidades.length);
      
      setUnidades(prevUnidades => {
        const nuevasUnidades = prevUnidades.filter((u) => u.id !== id);
        console.log('Unidades después de filtrar:', nuevasUnidades.length);
        return nuevasUnidades;
      });
      
      setBusqueda(''); // Clear search to show all results
      setRenderKey(prev => prev + 1); // Force re-render
      
      console.log('Estado actualizado, nuevas unidades:', unidades.length);
    }
  };

  const guardarUnidad = (unidadData: Unidad) => {
    console.log('Guardando unidad:', unidadData);
    console.log('Unidades antes de guardar:', unidades.length);
    
    if (unidadEditando) {
      // Editing existing unit
      setUnidades(prevUnidades => {
        const nuevasUnidades = prevUnidades.map((u) => 
          u.id === unidadEditando.id ? { ...unidadData } : u
        );
        console.log('Unidad editada, nuevas unidades:', nuevasUnidades.length);
        return nuevasUnidades;
      });
    } else {
      // Adding new unit
      setUnidades(prevUnidades => {
        const nuevasUnidades = [...prevUnidades, { ...unidadData }];
        console.log('Nueva unidad agregada, total unidades:', nuevasUnidades.length);
        return nuevasUnidades;
      });
    }
    
    setRenderKey(prev => prev + 1); // Force re-render
    cerrarFormulario();
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setUnidadEditando(null);
  };

  const renderizarTabla = (items: Unidad[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="unidades-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>ID</th>
            <th>{obtenerTexto('nombre')}</th>
            <th>{obtenerTexto('simbolo')}</th>
            <th>{obtenerTexto('descripcion')}</th>
            <th>{obtenerTexto('acciones')}</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={5} className="sin-resultados">{obtenerTexto('sin_unidades') || 'Sin unidades'}</td>
            </tr>
          ) : (
            items.map((u) => (
              <tr key={u.id}>
                <td className="id-cell">
                  <span className="id-text" title={u.id}>{u.id.substring(0, 8)}...</span>
                </td>
                <td>{u.nombre}</td>
                <td>{u.simbolo}</td>
                <td>{u.descripcion}</td>
                <td>
                  <div className="acciones-botones">
                    <button className="accion-boton editar" onClick={() => editarUnidad(u)}>
                      <FiEdit />
                    </button>
                    <button className="accion-boton eliminar" onClick={() => eliminarUnidad(u.id)}>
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
      <UnidadForm
        unidad={unidadEditando || undefined}
        onSave={guardarUnidad}
        onCancel={cerrarFormulario}
      />
    );
  }

  return (
    <div className="unidades-container" onClick={cerrarModal} key={renderKey}>
      <div className="unidades-content" onClick={(e) => e.stopPropagation()}>
        <div className="unidades-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_unidades') || 'Gestionar Unidades'}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>

        <div className="unidades-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input
              type="text"
              placeholder={obtenerTexto('buscar_unidades') || 'Buscar unidades...'}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="busqueda-input"
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevaUnidad}>
            <FiPlus />
            {obtenerTexto('nueva_unidad') || 'Nueva Unidad'}
          </button>
        </div>

        <div className="filtros-container">
          <button className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(false)}>
            {obtenerTexto('activo')} ({unidadesActivas.length})
          </button>
          <button className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(!mostrarInactivos)}>
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({unidadesInactivas.length})
          </button>
        </div>

        <div className="tabla-container">
          {renderizarTabla(unidadesActivas, obtenerTexto('unidades_activas') || 'Unidades Activas')}
          {mostrarInactivos && unidadesInactivas.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTabla(unidadesInactivas, obtenerTexto('unidades_inactivas') || 'Unidades Inactivas')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UnidadesModal;
