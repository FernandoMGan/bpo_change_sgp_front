import React, { useState, useEffect } from 'react';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import './FamiliaInsumoForm.css';

interface FamiliaInsumo {
  id: string;
  nombre: string;
  activo: boolean;
}

interface FamiliaInsumoFormProps {
  familia?: FamiliaInsumo;
  onSave: (familia: FamiliaInsumo) => void;
  onCancel: () => void;
}

const FamiliaInsumoForm: React.FC<FamiliaInsumoFormProps> = ({ familia, onSave, onCancel }) => {
  const { obtenerTexto } = usarTiendaIdioma();
  const [formData, setFormData] = useState<FamiliaInsumo>({
    id: '',
    nombre: '',
    activo: true
  });

  useEffect(() => {
    if (familia) {
      setFormData(familia);
    }
  }, [familia]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre.trim()) {
      alert(obtenerTexto('campo_requerido') || 'El nombre es obligatorio');
      return;
    }

    if (formData.nombre.length > 25) {
      alert(obtenerTexto('maximo_caracteres')?.replace('{max}', '25') || 'El nombre no puede exceder 25 caracteres');
      return;
    }

    const familiaToSave: FamiliaInsumo = {
      ...formData,
      id: formData.id || crypto.randomUUID(),
      nombre: formData.nombre.trim()
    };

    onSave(familiaToSave);
  };

  return (
    <div className="familia-insumo-form-overlay">
      <div className="familia-insumo-form-container">
        <div className="familia-insumo-form-header BackGroundColorForm">
          <h2>{familia ? obtenerTexto('editar_familia_insumo') : obtenerTexto('nueva_familia_insumo')}</h2>
          <button 
            type="button" 
            className="cerrar-form-boton"
            onClick={onCancel}
            aria-label={obtenerTexto('cerrar') || 'Cerrar formulario'}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="familia-insumo-form">
          <div className="form-group">
            <label htmlFor="nombre">{obtenerTexto('nombre')} *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              placeholder="Ej: AUTOADHESIVOS"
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
              {obtenerTexto('familia_insumo_activa') || 'Familia de Insumo Activa'}
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="guardar-boton">
              {familia ? obtenerTexto('actualizar') || 'Actualizar' : obtenerTexto('crear') || 'Crear'}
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

export default FamiliaInsumoForm;
