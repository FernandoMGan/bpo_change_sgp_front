import React, { useState, useEffect } from 'react';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import type { FamiliaInsumo, ProductoInsumo } from '../../../types';
import './ProductoInsumoForm.css';

interface ProductoInsumoFormProps {
  producto?: ProductoInsumo;
  familias: FamiliaInsumo[];
  onSave: (producto: ProductoInsumo) => void;
  onCancel: () => void;
}

const ProductoInsumoForm: React.FC<ProductoInsumoFormProps> = ({ 
  producto, 
  familias, 
  onSave, 
  onCancel 
}) => {
  const { obtenerTexto } = usarTiendaIdioma();
  const [formData, setFormData] = useState<ProductoInsumo>({
    id: '',
    familia_id: '',
    nombre: '',
    activo: true
  });

  useEffect(() => {
    if (producto) {
      setFormData(producto);
    }
  }, [producto]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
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

    if (formData.nombre.length > 25) {
      alert(obtenerTexto('maximo_caracteres')?.replace('{max}', '25') || 'El nombre no puede exceder 25 caracteres');
      return;
    }

    const productoToSave: ProductoInsumo = {
      ...formData,
      id: formData.id || crypto.randomUUID(),
      nombre: formData.nombre.trim()
    };

    onSave(productoToSave);
  };

  // Filtrar solo familias activas para el selector
  const familiasActivas = familias.filter(f => f.activo);

  return (
    <div className="producto-insumo-form-overlay">
      <div className="producto-insumo-form-container">
        <div className="producto-insumo-form-header BackGroundColorForm">
          <h2>
            {producto 
              ? obtenerTexto('editar_producto_insumo') || 'Editar Producto de Insumo'
              : obtenerTexto('nuevo_producto_insumo') || 'Nuevo Producto de Insumo'
            }
          </h2>
          <button 
            type="button" 
            className="cerrar-form-boton"
            onClick={onCancel}
            aria-label={obtenerTexto('cerrar') || 'Cerrar formulario'}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="producto-insumo-form">
          <div className="form-group">
            <label htmlFor="familia_id">{obtenerTexto('familia') || 'Familia'} *</label>
            <select
              id="familia_id"
              name="familia_id"
              value={formData.familia_id}
              onChange={handleInputChange}
              required
              className="form-select"
            >
              <option value="">{obtenerTexto('seleccionar_familia') || 'Seleccionar familia...'}</option>
              {familiasActivas.map((familia) => (
                <option key={familia.id} value={familia.id}>
                  {familia.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="nombre">{obtenerTexto('nombre') || 'Nombre'} *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              placeholder="Ej: SEGURIDAD, CAJAS, TINTAS..."
              required
              maxLength={25}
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
              {obtenerTexto('producto_insumo_activo') || 'Producto de Insumo Activo'}
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="guardar-boton">
              {producto 
                ? obtenerTexto('actualizar') || 'Actualizar' 
                : obtenerTexto('crear') || 'Crear'
              }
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

export default ProductoInsumoForm;
