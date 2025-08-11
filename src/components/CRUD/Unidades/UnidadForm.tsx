import React, { useState, useEffect } from 'react';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import './UnidadForm.css';

interface Unidad {
  id: string;
  nombre: string;
  simbolo: string;
  descripcion: string;
  activo: boolean;
}

interface UnidadFormProps {
  unidad?: Unidad;
  onSave: (unidad: Unidad) => void;
  onCancel: () => void;
}

const UnidadForm: React.FC<UnidadFormProps> = ({ unidad, onSave, onCancel }) => {
  const { obtenerTexto } = usarTiendaIdioma();
  const [formData, setFormData] = useState<Unidad>({
    id: '',
    nombre: '',
    simbolo: '',
    descripcion: '',
    activo: true
  });

  useEffect(() => {
    if (unidad) {
      setFormData(unidad);
    }
  }, [unidad]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre.trim() || !formData.simbolo.trim()) {
      alert(obtenerTexto('campo_requerido') || 'El nombre y símbolo son obligatorios');
      return;
    }

    const unidadToSave: Unidad = {
      ...formData,
      id: formData.id || crypto.randomUUID(),
      nombre: formData.nombre.trim(),
      simbolo: formData.simbolo.trim().toUpperCase(),
      descripcion: formData.descripcion.trim()
    };

    onSave(unidadToSave);
  };

  return (
    <div className="unidad-form-overlay">
      <div className="unidad-form-container">
        <div className="unidad-form-header BackGroundColorForm">
          <h2>{unidad ? obtenerTexto('editar_unidad') : obtenerTexto('nueva_unidad')}</h2>
          <button 
            type="button" 
            className="cerrar-form-boton"
            onClick={onCancel}
            aria-label={obtenerTexto('cerrar') || 'Cerrar formulario'}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="unidad-form">
          <div className="form-group">
            <label htmlFor="nombre">{obtenerTexto('nombre')} *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              placeholder="Ej: METROS CUADRADOS"
              required
              maxLength={100}
            />
          </div>

          <div className="form-group">
            <label htmlFor="simbolo">{obtenerTexto('simbolo')} *</label>
            <input
              type="text"
              id="simbolo"
              name="simbolo"
              value={formData.simbolo}
              onChange={handleInputChange}
              placeholder="Ej: m²"
              required
              maxLength={20}
            />
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">{obtenerTexto('descripcion')}</label>
            <textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleInputChange}
              placeholder="Descripción de la unidad de medida"
              rows={3}
              maxLength={500}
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
              {/* <span className="checkmark"></span> */}
              {obtenerTexto('unidad_activa') || 'Unidad Activa'}
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="guardar-boton">
              {unidad ? obtenerTexto('actualizar') || 'Actualizar' : obtenerTexto('crear') || 'Crear'}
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

export default UnidadForm;
