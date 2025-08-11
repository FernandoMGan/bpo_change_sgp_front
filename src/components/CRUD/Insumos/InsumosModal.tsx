import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2, FiPackage, FiTag } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import InsumoForm from './InsumoForm';
import type { Insumo } from '../../../types';
import './InsumosModal.css';

interface InsumosModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const InsumosModal: React.FC<InsumosModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [insumos, setInsumos] = useState<Insumo[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroListaDestino, setFiltroListaDestino] = useState<string>('todas');
  const [filtroTamanoImpresion, setFiltroTamanoImpresion] = useState<string>('todos');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [insumoEditando, setInsumoEditando] = useState<Insumo | null>(null);
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo para insumos
  const datosEjemplo: Insumo[] = [
    {
      id: '1',
      codigo_barras: '7891234567890',
      codigo_nemotecnico: 'INS001',
      descripcion: 'Tornillo Phillips cabeza plana 3x20mm',
      familia_id: 'fam-001',
      producto_id: 'prod-001',
      tipo_articulo_id: 'tipo-001',
      lista_destino: 'Insumos',
      tamano_impresion: 'Rotulo 1 1/4 Pulg',
      unidad_compra: 'unid-001',
      unidad_stock: 'unid-001',
      constante_conversion: 1.000000,
      stock_actual: 1500.0000,
      stock_ok: 1200.0000,
      stock_compromiso: 200.0000,
      stock_proceso: 100.0000,
      stock_minimo: 500.0000,
      stock_reposicion: 800.0000,
      stock_punto_pedido: 600.0000,
      ultima_entrega_cnt: 2000.0000,
      ultima_entrega_fecha: new Date('2024-01-15'),
      proxima_entrega_cnt: 1500.0000,
      proxima_entrega_fecha: new Date('2024-02-01'),
      activo: true
    },
    {
      id: '2',
      codigo_barras: '7891234567891',
      codigo_nemotecnico: 'INS002',
      descripcion: 'Tuerca hexagonal M8 clase 8.8',
      familia_id: 'fam-001',
      producto_id: 'prod-001',
      tipo_articulo_id: 'tipo-001',
      lista_destino: 'Insumos',
      tamano_impresion: 'Rotulo 1 1/4 Pulg',
      unidad_compra: 'unid-002',
      unidad_stock: 'unid-002',
      constante_conversion: 1.000000,
      stock_actual: 800.0000,
      stock_ok: 600.0000,
      stock_compromiso: 150.0000,
      stock_proceso: 50.0000,
      stock_minimo: 300.0000,
      stock_reposicion: 400.0000,
      stock_punto_pedido: 350.0000,
      ultima_entrega_cnt: 1000.0000,
      ultima_entrega_fecha: new Date('2024-01-10'),
      proxima_entrega_cnt: 800.0000,
      proxima_entrega_fecha: new Date('2024-01-25'),
      activo: true
    },
    {
      id: '3',
      codigo_barras: '7891234567892',
      codigo_nemotecnico: 'INS003',
      descripcion: 'Arandela plana M8 DIN 125',
      familia_id: 'fam-001',
      producto_id: 'prod-001',
      tipo_articulo_id: 'tipo-001',
      lista_destino: 'Insumos',
      tamano_impresion: 'Rotulo 3 1/2 Pulg',
      unidad_compra: 'unid-002',
      unidad_stock: 'unid-002',
      constante_conversion: 1.000000,
      stock_actual: 2500.0000,
      stock_ok: 2000.0000,
      stock_compromiso: 300.0000,
      stock_proceso: 200.0000,
      stock_minimo: 800.0000,
      stock_reposicion: 1000.0000,
      stock_punto_pedido: 900.0000,
      ultima_entrega_cnt: 3000.0000,
      ultima_entrega_fecha: new Date('2024-01-12'),
      proxima_entrega_cnt: 2500.0000,
      proxima_entrega_fecha: new Date('2024-01-28'),
      activo: false
    }
  ];

  // Cargar datos solo una vez al montar el componente
  useEffect(() => {
    setInsumos(datosEjemplo);
  }, []);

  // Helpers de filtrado y splits de activas/inactivas
  const cumpleFiltrosBasicos = (insumo: Insumo) => {
    const coincideBusqueda = 
      insumo.codigo_barras.toLowerCase().includes(busqueda.toLowerCase()) ||
      insumo.codigo_nemotecnico.toLowerCase().includes(busqueda.toLowerCase()) ||
      insumo.descripcion.toLowerCase().includes(busqueda.toLowerCase());
    
    const coincideListaDestino = filtroListaDestino === 'todas' || insumo.lista_destino === filtroListaDestino;
    const coincideTamanoImpresion = filtroTamanoImpresion === 'todos' || insumo.tamano_impresion === filtroTamanoImpresion;
    
    return coincideBusqueda && coincideListaDestino && coincideTamanoImpresion;
  };

  const insumosActivos = insumos.filter(i => i.activo).filter(cumpleFiltrosBasicos);
  const insumosInactivos = insumos.filter(i => !i.activo).filter(cumpleFiltrosBasicos);

  // Funciones para manejar acciones
  const abrirNuevoInsumo = () => {
    setInsumoEditando(null);
    setMostrarFormulario(true);
  };

  const editarInsumo = (insumo: Insumo) => {
    setInsumoEditando(insumo);
    setMostrarFormulario(true);
  };

  const eliminarInsumo = (id: string) => {
    if (confirm(obtenerTexto('confirmar_eliminar'))) {
      setInsumos(insumos.map(insumo => 
        insumo.id === id 
          ? { ...insumo, activo: false }
          : insumo
      ));
      setBusqueda('');
    }
  };

  const guardarInsumo = (insumoData: Omit<Insumo, 'id'>) => {
    if (insumoEditando) {
      // Editar insumo existente
      setInsumos(insumos.map(insumo => 
        insumo.id === insumoEditando.id 
          ? { ...insumoData, id: insumoEditando.id }
          : insumo
      ));
    } else {
      // Crear nuevo insumo
      const nuevoInsumo: Insumo = {
        ...insumoData,
        id: Date.now().toString()
      };
      setInsumos([...insumos, nuevoInsumo]);
    }
    cerrarFormulario();
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setInsumoEditando(null);
  };

  // Función para obtener el color de la lista destino
  const obtenerColorListaDestino = (listaDestino: string) => {
    const colores = {
      'Articulos': '#28a745',
      'Insumos': '#007bff',
      'Materias Primas': '#fd7e14'
    };
    return colores[listaDestino as keyof typeof colores] || '#6c757d';
  };

  // Función para obtener el color del tamaño de impresión
  const obtenerColorTamanoImpresion = (tamano: string) => {
    const colores = {
      'Rotulo 1 1/4 Pulg': '#6f42c1',
      'Rotulo 3 1/2 Pulg': '#e83e8c',
      'Rotulo 5 1/2 Pulg': '#fd7e14'
    };
    return colores[tamano as keyof typeof colores] || '#6c757d';
  };

  // Función para formatear fecha
  const formatearFecha = (fecha: Date) => {
    return fecha.toLocaleDateString('es-ES');
  };

  // Función para formatear número decimal
  const formatearDecimal = (numero: number) => {
    return numero.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  };

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <InsumoForm
        insumo={insumoEditando}
        onGuardar={guardarInsumo}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="insumos-container" onClick={cerrarModal}>
      <div className="insumos-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="insumos-header">
          <h1 className="BackGroundColorTitules">{obtenerTexto('gestionar_insumos')}</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="insumos-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder={obtenerTexto('buscar_insumos')} 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevoInsumo}>
            <FiPlus />
            {obtenerTexto('nuevo_insumo')}
          </button>
        </div>

        {/* Filtros */}
        <div className="filtros-container">
          <div className="filtro-grupo">
            <label>{obtenerTexto('lista_destino')}:</label>
            <select 
              value={filtroListaDestino} 
              onChange={(e) => setFiltroListaDestino(e.target.value)}
              className="filtro-select"
            >
              <option value="todas">{obtenerTexto('todas')}</option>
              <option value="Articulos">{obtenerTexto('articulos')}</option>
              <option value="Insumos">{obtenerTexto('insumos')}</option>
              <option value="Materias Primas">{obtenerTexto('materias_primas')}</option>
            </select>
          </div>

          <div className="filtro-grupo">
            <label>{obtenerTexto('tamano_impresion')}:</label>
            <select 
              value={filtroTamanoImpresion} 
              onChange={(e) => setFiltroTamanoImpresion(e.target.value)}
              className="filtro-select"
            >
              <option value="todos">{obtenerTexto('todos')}</option>
              <option value="Rotulo 1 1/4 Pulg">1 1/4"</option>
              <option value="Rotulo 3 1/2 Pulg">3 1/2"</option>
              <option value="Rotulo 5 1/2 Pulg">5 1/2"</option>
            </select>
          </div>

          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos((prev) => !prev)}
          >
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({insumosInactivos.length})
          </button>
        </div>
        
        <div className="tabla-container">
          <div className="tabla-seccion">
            <h3 className="tabla-titulo BackGroundColorTitules">{obtenerTexto('lista_insumos')} ({insumosActivos.length})</h3>
            <table className="insumos-tabla">
              <thead className="BackGroundColorTablasCabecera">
                <tr>
                  <th>{obtenerTexto('codigo')}</th>
                  <th>{obtenerTexto('descripcion')}</th>
                  <th>{obtenerTexto('lista_destino')}</th>
                  <th>{obtenerTexto('tamano_impresion')}</th>
                  <th>{obtenerTexto('stock_actual')}</th>
                  <th>{obtenerTexto('stock_minimo')}</th>
                  <th>{obtenerTexto('proxima_entrega')}</th>
                  <th>{obtenerTexto('acciones')}</th>
                </tr>
              </thead>
              <tbody>
                {insumosActivos.map((insumo) => (
                  <tr key={insumo.id}>
                    <td>
                      <div className="insumo-codigos">
                        <div className="codigo-barras">
                          <FiPackage className="codigo-icono" />
                          {insumo.codigo_barras}
                        </div>
                        <div className="codigo-nemotecnico">
                          <FiTag className="codigo-icono" />
                          {insumo.codigo_nemotecnico}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="insumo-descripcion">
                        <strong>{insumo.descripcion}</strong>
                      </div>
                    </td>
                    <td>
                      <span 
                        className="lista-destino-badge"
                        style={{ backgroundColor: obtenerColorListaDestino(insumo.lista_destino) }}
                      >
                        {obtenerTexto(insumo.lista_destino.toLowerCase())}
                      </span>
                    </td>
                    <td>
                      <span 
                        className="tamano-impresion-badge"
                        style={{ backgroundColor: obtenerColorTamanoImpresion(insumo.tamano_impresion) }}
                      >
                        {insumo.tamano_impresion.replace('Rotulo ', '')}
                      </span>
                    </td>
                    <td>
                      <div className="stock-info">
                        <span className="stock-actual">{formatearDecimal(insumo.stock_actual)}</span>
                        <span className="stock-compromiso">({formatearDecimal(insumo.stock_compromiso)})</span>
                      </div>
                    </td>
                    <td>
                      <div className="stock-minimo">
                        <span className="stock-valor">{formatearDecimal(insumo.stock_minimo)}</span>
                      </div>
                    </td>
                    <td>
                      <div className="entrega-info">
                        <div className="entrega-cantidad">{formatearDecimal(insumo.proxima_entrega_cnt)}</div>
                        <div className="entrega-fecha">{formatearFecha(insumo.proxima_entrega_fecha)}</div>
                      </div>
                    </td>
                    <td>
                      <div className="acciones-botones">
                        <button 
                          className="accion-boton editar" 
                          onClick={() => editarInsumo(insumo)}
                          title={obtenerTexto('editar_insumo')}
                        >
                          <FiEdit />
                        </button>
                        <button 
                          className="accion-boton eliminar" 
                          onClick={() => eliminarInsumo(insumo.id)}
                          title={obtenerTexto('eliminar_insumo')}
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tabla de inactivos */}
          {mostrarInactivos && insumosInactivos.length > 0 && (
            <div className="tabla-seccion tabla-inactivos">
              <h3 className="tabla-titulo BackGroundColorTitules">{obtenerTexto('insumos_inactivos')} ({insumosInactivos.length})</h3>
              <table className="insumos-tabla">
                <thead className="BackGroundColorTablasCabecera">
                  <tr>
                    <th>{obtenerTexto('codigo')}</th>
                    <th>{obtenerTexto('descripcion')}</th>
                    <th>{obtenerTexto('lista_destino')}</th>
                    <th>{obtenerTexto('tamano_impresion')}</th>
                    <th>{obtenerTexto('stock_actual')}</th>
                    <th>{obtenerTexto('stock_minimo')}</th>
                    <th>{obtenerTexto('proxima_entrega')}</th>
                    <th>{obtenerTexto('acciones')}</th>
                  </tr>
                </thead>
                <tbody>
                  {insumosInactivos.map((insumo) => (
                    <tr key={insumo.id}>
                      <td>
                        <div className="insumo-codigos">
                          <div className="codigo-barras">
                            <FiPackage className="codigo-icono" />
                            {insumo.codigo_barras}
                          </div>
                          <div className="codigo-nemotecnico">
                            <FiTag className="codigo-icono" />
                            {insumo.codigo_nemotecnico}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="insumo-descripcion">
                          <strong>{insumo.descripcion}</strong>
                        </div>
                      </td>
                      <td>
                        <span 
                          className="lista-destino-badge"
                          style={{ backgroundColor: obtenerColorListaDestino(insumo.lista_destino) }}
                        >
                          {obtenerTexto(insumo.lista_destino.toLowerCase())}
                        </span>
                      </td>
                      <td>
                        <span 
                          className="tamano-impresion-badge"
                          style={{ backgroundColor: obtenerColorTamanoImpresion(insumo.tamano_impresion) }}
                        >
                          {insumo.tamano_impresion.replace('Rotulo ', '')}
                        </span>
                      </td>
                      <td>
                        <div className="stock-info">
                          <span className="stock-actual">{formatearDecimal(insumo.stock_actual)}</span>
                          <span className="stock-compromiso">({formatearDecimal(insumo.stock_compromiso)})</span>
                        </div>
                      </td>
                      <td>
                        <div className="stock-minimo">
                          <span className="stock-valor">{formatearDecimal(insumo.stock_minimo)}</span>
                        </div>
                      </td>
                      <td>
                        <div className="entrega-info">
                          <div className="entrega-cantidad">{formatearDecimal(insumo.proxima_entrega_cnt)}</div>
                          <div className="entrega-fecha">{formatearFecha(insumo.proxima_entrega_fecha)}</div>
                        </div>
                      </td>
                      <td>
                        <div className="acciones-botones">
                          <button 
                            className="accion-boton editar" 
                            onClick={() => editarInsumo(insumo)}
                            title={obtenerTexto('editar_insumo')}
                          >
                            <FiEdit />
                          </button>
                          <button 
                            className="accion-boton eliminar" 
                            onClick={() => eliminarInsumo(insumo.id)}
                            title={obtenerTexto('eliminar_insumo')}
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Sin resultados */}
          {insumosActivos.length === 0 && insumosInactivos.length === 0 && (
            <div className="sin-resultados">
              <p>{obtenerTexto('sin_insumos_encontrados')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InsumosModal;
