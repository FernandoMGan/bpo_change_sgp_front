import React, { useState, useEffect } from 'react';
import { FiX, FiSave, FiPackage, FiTag, FiBox, FiTruck, FiCalendar, FiTrendingUp, FiMinus, FiPlus } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import type { Insumo } from '../../../types';
import './InsumoForm.css';

interface InsumoFormProps {
  insumo?: Insumo | null;
  onGuardar: (insumo: Omit<Insumo, 'id'>) => void;
  onCancelar: () => void;
}

interface FormData {
  codigo_barras: string;
  codigo_nemotecnico: string;
  descripcion: string;
  familia_id: string;
  producto_id: string;
  tipo_articulo_id: string;
  lista_destino: 'Articulos' | 'Insumos' | 'Materias Primas';
  tamano_impresion: 'Rotulo 1 1/4 Pulg' | 'Rotulo 3 1/2 Pulg' | 'Rotulo 5 1/2 Pulg';
  unidad_compra: string;
  unidad_stock: string;
  constante_conversion: number;
  stock_actual: number;
  stock_ok: number;
  stock_compromiso: number;
  stock_proceso: number;
  stock_minimo: number;
  stock_reposicion: number;
  stock_punto_pedido: number;
  ultima_entrega_cnt: number;
  ultima_entrega_fecha: string;
  proxima_entrega_cnt: number;
  proxima_entrega_fecha: string;
  activo: boolean;
}

const InsumoForm: React.FC<InsumoFormProps> = ({ insumo, onGuardar, onCancelar }) => {
  const { obtenerTexto } = usarTiendaIdioma();
  const esEdicion = !!insumo;

  // Estado del formulario
  const [formData, setFormData] = useState<FormData>({
    codigo_barras: '',
    codigo_nemotecnico: '',
    descripcion: '',
    familia_id: '',
    producto_id: '',
    tipo_articulo_id: '',
    lista_destino: 'Insumos' as const,
    tamano_impresion: 'Rotulo 1 1/4 Pulg' as const,
    unidad_compra: '',
    unidad_stock: '',
    constante_conversion: 1.000000,
    stock_actual: 0.0000,
    stock_ok: 0.0000,
    stock_compromiso: 0.0000,
    stock_proceso: 0.0000,
    stock_minimo: 0.0000,
    stock_reposicion: 0.0000,
    stock_punto_pedido: 0.0000,
    ultima_entrega_cnt: 0.0000,
    ultima_entrega_fecha: new Date().toISOString().split('T')[0],
    proxima_entrega_cnt: 0.0000,
    proxima_entrega_fecha: new Date().toISOString().split('T')[0],
    activo: true
  });

  // Cargar datos del insumo si es edición
  useEffect(() => {
    if (insumo) {
      setFormData({
        codigo_barras: insumo.codigo_barras,
        codigo_nemotecnico: insumo.codigo_nemotecnico,
        descripcion: insumo.descripcion,
        familia_id: insumo.familia_id,
        producto_id: insumo.producto_id,
        tipo_articulo_id: insumo.tipo_articulo_id,
        lista_destino: insumo.lista_destino,
        tamano_impresion: insumo.tamano_impresion,
        unidad_compra: insumo.unidad_compra,
        unidad_stock: insumo.unidad_stock,
        constante_conversion: insumo.constante_conversion,
        stock_actual: insumo.stock_actual,
        stock_ok: insumo.stock_ok,
        stock_compromiso: insumo.stock_compromiso,
        stock_proceso: insumo.stock_proceso,
        stock_minimo: insumo.stock_minimo,
        stock_reposicion: insumo.stock_reposicion,
        stock_punto_pedido: insumo.stock_punto_pedido,
        ultima_entrega_cnt: insumo.ultima_entrega_cnt,
        ultima_entrega_fecha: insumo.ultima_entrega_fecha instanceof Date 
          ? insumo.ultima_entrega_fecha.toISOString().split('T')[0]
          : insumo.ultima_entrega_fecha,
        proxima_entrega_cnt: insumo.proxima_entrega_cnt,
        proxima_entrega_fecha: insumo.proxima_entrega_fecha instanceof Date 
          ? insumo.proxima_entrega_fecha.toISOString().split('T')[0]
          : insumo.proxima_entrega_fecha,
        activo: insumo.activo
      });
    }
  }, [insumo]);

  // Datos de ejemplo para los selects
  const familias = [
    { id: 'fam-001', nombre: 'Tornillería' },
    { id: 'fam-002', nombre: 'Herramientas' },
    { id: 'fam-003', nombre: 'Materiales' }
  ];

  const productos = [
    { id: 'prod-001', nombre: 'Tornillos' },
    { id: 'prod-002', nombre: 'Tuercas' },
    { id: 'prod-003', nombre: 'Arandelas' }
  ];

  const tiposArticulo = [
    { id: 'tipo-001', nombre: 'Estándar' },
    { id: 'tipo-002', nombre: 'Especial' },
    { id: 'tipo-003', nombre: 'Importado' }
  ];

  const unidades = [
    { id: 'unid-001', nombre: 'Piezas' },
    { id: 'unid-002', nombre: 'Kilogramos' },
    { id: 'unid-003', nombre: 'Metros' }
  ];

  // Manejadores de cambios
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      const numValue = parseFloat(value) || 0;
      setFormData(prev => ({ ...prev, [name]: numValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!formData.codigo_barras.trim()) {
      alert(obtenerTexto('error_codigo_barras_requerido'));
      return;
    }
    
    if (!formData.descripcion.trim()) {
      alert(obtenerTexto('error_descripcion_requerida'));
      return;
    }

    // Convertir fechas de string a Date
    const insumoData = {
      ...formData,
      ultima_entrega_fecha: new Date(formData.ultima_entrega_fecha),
      proxima_entrega_fecha: new Date(formData.proxima_entrega_fecha)
    };

    onGuardar(insumoData);
  };

  // Función para generar código nemotécnico automáticamente
  const generarCodigoNemotecnico = () => {
    if (formData.descripcion.trim()) {
      const palabras = formData.descripcion.split(' ').slice(0, 3);
      const codigo = palabras.map(p => p.charAt(0).toUpperCase()).join('') + 
                    Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      setFormData(prev => ({ ...prev, codigo_nemotecnico: codigo }));
    }
  };

  return (
    <div className="insumo-form-container">
      <div className="insumo-form-content">
        {/* Header del formulario */}
        <div className="form-header">
          <h1 className="BackGroundColorTitules">
            {esEdicion ? obtenerTexto('editar_insumo') : obtenerTexto('nuevo_insumo')}
          </h1>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="insumo-form">
          {/* Sección 1: Información básica */}
          <div className="form-seccion">
            <h3 className="seccion-titulo">
              <FiPackage className="seccion-icono" />
              {obtenerTexto('informacion_basica')}
            </h3>
            
            <div className="form-grid">
              <div className="form-grupo">
                <label htmlFor="codigo_barras">
                  <FiTag className="input-icono" />
                  {obtenerTexto('codigo_barras')} *
                </label>
                <input
                  type="text"
                  id="codigo_barras"
                  name="codigo_barras"
                  value={formData.codigo_barras}
                  onChange={handleInputChange}
                  maxLength={20}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="codigo_nemotecnico">
                  <FiTag className="input-icono" />
                  {obtenerTexto('codigo_nemotecnico')}
                </label>
                <div className="input-con-boton">
                  <input
                    type="text"
                    id="codigo_nemotecnico"
                    name="codigo_nemotecnico"
                    value={formData.codigo_nemotecnico}
                    onChange={handleInputChange}
                    maxLength={25}
                    className="form-input"
                  />
                  <button
                    type="button"
                    onClick={generarCodigoNemotecnico}
                    className="boton-generar"
                    title={obtenerTexto('generar_automaticamente')}
                  >
                    <FiPlus />
                  </button>
                </div>
              </div>

              <div className="form-grupo form-grupo-completo">
                <label htmlFor="descripcion">
                  <FiBox className="input-icono" />
                  {obtenerTexto('descripcion')} *
                </label>
                <input
                  type="text"
                  id="descripcion"
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleInputChange}
                  maxLength={100}
                  required
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Sección 2: Clasificación */}
          <div className="form-seccion">
            <h3 className="seccion-titulo">
              <FiBox className="seccion-icono" />
              {obtenerTexto('clasificacion')}
            </h3>
            
            <div className="form-grid">
              <div className="form-grupo">
                <label htmlFor="familia_id">
                  <FiPackage className="input-icono" />
                  {obtenerTexto('familia')}
                </label>
                <select
                  id="familia_id"
                  name="familia_id"
                  value={formData.familia_id}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">{obtenerTexto('seleccionar_familia')}</option>
                  {familias.map(fam => (
                    <option key={fam.id} value={fam.id}>{fam.nombre}</option>
                  ))}
                </select>
              </div>

              <div className="form-grupo">
                <label htmlFor="producto_id">
                  <FiBox className="input-icono" />
                  {obtenerTexto('producto')}
                </label>
                <select
                  id="producto_id"
                  name="producto_id"
                  value={formData.producto_id}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">{obtenerTexto('seleccionar_producto')}</option>
                  {productos.map(prod => (
                    <option key={prod.id} value={prod.id}>{prod.nombre}</option>
                  ))}
                </select>
              </div>

              <div className="form-grupo">
                <label htmlFor="tipo_articulo_id">
                  <FiBox className="input-icono" />
                  {obtenerTexto('tipo_articulo')}
                </label>
                <select
                  id="tipo_articulo_id"
                  name="tipo_articulo_id"
                  value={formData.tipo_articulo_id}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">{obtenerTexto('seleccionar_tipo')}</option>
                  {tiposArticulo.map(tipo => (
                    <option key={tipo.id} value={tipo.id}>{tipo.nombre}</option>
                  ))}
                </select>
              </div>

              <div className="form-grupo">
                <label htmlFor="lista_destino">
                  <FiBox className="input-icono" />
                  {obtenerTexto('lista_destino')}
                </label>
                <select
                  id="lista_destino"
                  name="lista_destino"
                  value={formData.lista_destino}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="Articulos">{obtenerTexto('articulos')}</option>
                  <option value="Insumos">{obtenerTexto('insumos')}</option>
                  <option value="Materias Primas">{obtenerTexto('materias_primas')}</option>
                </select>
              </div>

              <div className="form-grupo">
                <label htmlFor="tamano_impresion">
                  <FiBox className="input-icono" />
                  {obtenerTexto('tamano_impresion')}
                </label>
                <select
                  id="tamano_impresion"
                  name="tamano_impresion"
                  value={formData.tamano_impresion}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="Rotulo 1 1/4 Pulg">1 1/4"</option>
                  <option value="Rotulo 3 1/2 Pulg">3 1/2"</option>
                  <option value="Rotulo 5 1/2 Pulg">5 1/2"</option>
                </select>
              </div>
            </div>
          </div>

          {/* Sección 3: Unidades y conversión */}
          <div className="form-seccion">
            <h3 className="seccion-titulo">
              <FiTrendingUp className="seccion-icono" />
              {obtenerTexto('unidades_conversion')}
            </h3>
            
            <div className="form-grid">
              <div className="form-grupo">
                <label htmlFor="unidad_compra">
                  <FiBox className="input-icono" />
                  {obtenerTexto('unidad_compra')}
                </label>
                <select
                  id="unidad_compra"
                  name="unidad_compra"
                  value={formData.unidad_compra}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">{obtenerTexto('seleccionar_unidad')}</option>
                  {unidades.map(unid => (
                    <option key={unid.id} value={unid.id}>{unid.nombre}</option>
                  ))}
                </select>
              </div>

              <div className="form-grupo">
                <label htmlFor="unidad_stock">
                  <FiBox className="input-icono" />
                  {obtenerTexto('unidad_stock')}
                </label>
                <select
                  id="unidad_stock"
                  name="unidad_stock"
                  value={formData.unidad_stock}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">{obtenerTexto('seleccionar_unidad')}</option>
                  {unidades.map(unid => (
                    <option key={unid.id} value={unid.id}>{unid.nombre}</option>
                  ))}
                </select>
              </div>

              <div className="form-grupo">
                <label htmlFor="constante_conversion">
                  <FiTrendingUp className="input-icono" />
                  {obtenerTexto('constante_conversion')}
                </label>
                <input
                  type="number"
                  id="constante_conversion"
                  name="constante_conversion"
                  value={formData.constante_conversion}
                  onChange={handleInputChange}
                  step="0.000001"
                  min="0"
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Sección 4: Stock */}
          <div className="form-seccion">
            <h3 className="seccion-titulo">
              <FiBox className="seccion-icono" />
              {obtenerTexto('stock')}
            </h3>
            
            <div className="form-grid">
              <div className="form-grupo">
                <label htmlFor="stock_actual">
                  <FiBox className="input-icono" />
                  {obtenerTexto('stock_actual')}
                </label>
                <input
                  type="number"
                  id="stock_actual"
                  name="stock_actual"
                  value={formData.stock_actual}
                  onChange={handleInputChange}
                  step="0.0001"
                  min="0"
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="stock_ok">
                  <FiBox className="input-icono" />
                  {obtenerTexto('stock_ok')}
                </label>
                <input
                  type="number"
                  id="stock_ok"
                  name="stock_ok"
                  value={formData.stock_ok}
                  onChange={handleInputChange}
                  step="0.0001"
                  min="0"
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="stock_compromiso">
                  <FiBox className="input-icono" />
                  {obtenerTexto('stock_compromiso')}
                </label>
                <input
                  type="number"
                  id="stock_compromiso"
                  name="stock_compromiso"
                  value={formData.stock_compromiso}
                  onChange={handleInputChange}
                  step="0.0001"
                  min="0"
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="stock_proceso">
                  <FiBox className="input-icono" />
                  {obtenerTexto('stock_proceso')}
                </label>
                <input
                  type="number"
                  id="stock_proceso"
                  name="stock_proceso"
                  value={formData.stock_proceso}
                  onChange={handleInputChange}
                  step="0.0001"
                  min="0"
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="stock_minimo">
                  <FiMinus className="input-icono" />
                  {obtenerTexto('stock_minimo')}
                </label>
                <input
                  type="number"
                  id="stock_minimo"
                  name="stock_minimo"
                  value={formData.stock_minimo}
                  onChange={handleInputChange}
                  step="0.0001"
                  min="0"
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="stock_reposicion">
                  <FiPlus className="input-icono" />
                  {obtenerTexto('stock_reposicion')}
                </label>
                <input
                  type="number"
                  id="stock_reposicion"
                  name="stock_reposicion"
                  value={formData.stock_reposicion}
                  onChange={handleInputChange}
                  step="0.0001"
                  min="0"
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="stock_punto_pedido">
                  <FiTrendingUp className="input-icono" />
                  {obtenerTexto('stock_punto_pedido')}
                </label>
                <input
                  type="number"
                  id="stock_punto_pedido"
                  name="stock_punto_pedido"
                  value={formData.stock_punto_pedido}
                  onChange={handleInputChange}
                  step="0.0001"
                  min="0"
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Sección 5: Entregas */}
          <div className="form-seccion">
            <h3 className="seccion-titulo">
              <FiTruck className="seccion-icono" />
              {obtenerTexto('entregas')}
            </h3>
            
            <div className="form-grid">
              <div className="form-grupo">
                <label htmlFor="ultima_entrega_cnt">
                  <FiTruck className="input-icono" />
                  {obtenerTexto('ultima_entrega_cantidad')}
                </label>
                <input
                  type="number"
                  id="ultima_entrega_cnt"
                  name="ultima_entrega_cnt"
                  value={formData.ultima_entrega_cnt}
                  onChange={handleInputChange}
                  step="0.0001"
                  min="0"
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="ultima_entrega_fecha">
                  <FiCalendar className="input-icono" />
                  {obtenerTexto('ultima_entrega_fecha')}
                </label>
                <input
                  type="date"
                  id="ultima_entrega_fecha"
                  name="ultima_entrega_fecha"
                  value={formData.ultima_entrega_fecha}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="proxima_entrega_cnt">
                  <FiTruck className="input-icono" />
                  {obtenerTexto('proxima_entrega_cantidad')}
                </label>
                <input
                  type="number"
                  id="proxima_entrega_cnt"
                  name="proxima_entrega_cnt"
                  value={formData.proxima_entrega_cnt}
                  onChange={handleInputChange}
                  step="0.0001"
                  min="0"
                  className="form-input"
                />
              </div>

              <div className="form-grupo">
                <label htmlFor="proxima_entrega_fecha">
                  <FiCalendar className="input-icono" />
                  {obtenerTexto('proxima_entrega_fecha')}
                </label>
                <input
                  type="date"
                  id="proxima_entrega_fecha"
                  name="proxima_entrega_fecha"
                  value={formData.proxima_entrega_fecha}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Sección 6: Estado */}
          <div className="form-seccion">
            <div className="form-grupo form-grupo-checkbox">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="activo"
                  checked={formData.activo}
                  onChange={handleInputChange}
                  className="form-checkbox"
                />
                <span className="checkbox-text">{obtenerTexto('activo')}</span>
              </label>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="form-acciones">
            <button type="submit" className="boton-guardar">
              <FiSave className="boton-icono" />
              {esEdicion ? obtenerTexto('actualizar') : obtenerTexto('crear')}
            </button>
            <button type="button" onClick={onCancelar} className="boton-cancelar">
              {obtenerTexto('cancelar')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InsumoForm;
