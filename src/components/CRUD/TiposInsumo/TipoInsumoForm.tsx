import React, { useState, useEffect } from 'react';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import './TipoInsumoForm.css';

interface TipoInsumo {
  id: string;
  familia_id: string;
  producto_id: string;
  nombre: string;
  activo: boolean;
}

interface FamiliaInsumo {
  id: string;
  nombre: string;
  activo: boolean;
}

interface ProductoInsumo {
  id: string;
  familia_id: string;
  nombre: string;
  activo: boolean;
}

interface TipoInsumoFormProps {
  tipoInsumo?: TipoInsumo;
  familias: FamiliaInsumo[];
  productos: ProductoInsumo[];
  onSave: (tipoInsumo: TipoInsumo) => void;
  onCancel: () => void;
}

const TipoInsumoForm: React.FC<TipoInsumoFormProps> = ({ 
  tipoInsumo, 
  familias, 
  productos, 
  onSave, 
  onCancel 
}) => {
  const { obtenerTexto } = usarTiendaIdioma();
  const [formData, setFormData] = useState<TipoInsumo>({
    id: '',
    familia_id: '',
    producto_id: '',
    nombre: '',
    activo: true
  });

  const [productosFiltrados, setProductosFiltrados] = useState<ProductoInsumo[]>([]);

  useEffect(() => {
    if (tipoInsumo) {
      setFormData(tipoInsumo);
    }
  }, [tipoInsumo]);

  useEffect(() => {
    if (formData.familia_id) {
      const productosDeFamilia = productos.filter(p => p.familia_id === formData.familia_id);
      setProductosFiltrados(productosDeFamilia);
      
      // Si el producto actual no pertenece a la familia seleccionada, resetear producto_id
      if (formData.producto_id && !productosDeFamilia.find(p => p.id === formData.producto_id)) {
        setFormData(prev => ({ ...prev, producto_id: '' }));
      }
    } else {
      setProductosFiltrados([]);
      setFormData(prev => ({ ...prev, producto_id: '' }));
    }
  }, [formData.familia_id, productos]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre.trim()) {
      alert(obtenerTexto('campo_requerido') || 'El nombre es obligatorio');
      return;
    }

    if (!formData.familia_id) {
      alert(obtenerTexto('campo_requerido') || 'Debe seleccionar una familia');
      return;
    }

    if (!formData.producto_id) {
      alert(obtenerTexto('campo_requerido') || 'Debe seleccionar un producto');
      return;
    }

    if (formData.nombre.length > 50) {
      alert(obtenerTexto('maximo_caracteres')?.replace('{max}', '50') || 'El nombre no puede exceder 50 caracteres');
      return;
    }

    const tipoInsumoToSave: TipoInsumo = {
      ...formData,
      id: formData.id || crypto.randomUUID(),
      nombre: formData.nombre.trim()
    };

    onSave(tipoInsumoToSave);
  };

  return (
    <div className="tipo-insumo-form-overlay">
      <div className="tipo-insumo-form-container">
        <div className="tipo-insumo-form-header BackGroundColorForm">
          <h2>{tipoInsumo ? obtenerTexto('editar_tipo_insumo') : obtenerTexto('nuevo_tipo_insumo')}</h2>
          <button 
            type="button" 
            className="cerrar-form-boton"
            onClick={onCancel}
            aria-label={obtenerTexto('cerrar') || 'Cerrar formulario'}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="tipo-insumo-form">
          <div className="form-group">
            <label htmlFor="familia_id">{obtenerTexto('familia')} *</label>
            <select
              id="familia_id"
              name="familia_id"
              value={formData.familia_id}
              onChange={handleInputChange}
              required
            >
              <option value="">{obtenerTexto('seleccionar_familia') || 'Seleccionar familia'}</option>
              {familias.filter(f => f.activo).map(familia => (
                <option key={familia.id} value={familia.id}>
                  {familia.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="producto_id">{obtenerTexto('producto')} *</label>
            <select
              id="producto_id"
              name="producto_id"
              value={formData.producto_id}
              onChange={handleInputChange}
              required
              disabled={!formData.familia_id}
            >
              <option value="">{obtenerTexto('seleccionar_producto') || 'Seleccionar producto'}</option>
              {productosFiltrados.filter(p => p.activo).map(producto => (
                <option key={producto.id} value={producto.id}>
                  {producto.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="nombre">{obtenerTexto('nombre')} *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              placeholder="Ej: ENOLOGICOS"
              required
              maxLength={50}
            />
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="activo"
                checked={formData.activo}
                onChange={handleInputChange}
              />
              {obtenerTexto('tipo_insumo_activo') || 'Tipo de Insumo Activo'}
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="guardar-boton">
              {obtenerTexto('guardar') || 'Guardar'}
            </button>
            <button type="button" className="cancelar-boton" onClick={onCancel}>
              {obtenerTexto('cancelar') || 'Cancelar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TipoInsumoForm;
