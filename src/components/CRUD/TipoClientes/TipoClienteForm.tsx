import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import type { TipoCliente } from '../../../types';
import './TipoClienteForm.css';

interface TipoClienteFormProps {
  tipoCliente: TipoCliente | null;
  onGuardar: (tipoCliente: Omit<TipoCliente, 'id'>) => void;
  onCancelar: () => void;
}

const TipoClienteForm: React.FC<TipoClienteFormProps> = ({ tipoCliente, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    nemotecnico: '',
    descripcion: '',
    activo: true
  });

  const [errores, setErrores] = useState<Record<string, string>>({});

  // Cargar datos del tipo de cliente si se está editando
  useEffect(() => {
    if (tipoCliente) {
      setFormData({
        nemotecnico: tipoCliente.nemotecnico,
        descripcion: tipoCliente.descripcion,
        activo: tipoCliente.activo
      });
    }
  }, [tipoCliente]);

  // Validar formulario
  const validarFormulario = (): boolean => {
    const nuevosErrores: Record<string, string> = {};

    if (!formData.nemotecnico.trim()) {
      nuevosErrores.nemotecnico = 'El nemotécnico es requerido';
    } else if (formData.nemotecnico.length > 15) {
      nuevosErrores.nemotecnico = 'El nemotécnico no puede exceder 15 caracteres';
    }

    if (!formData.descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es requerida';
    } else if (formData.descripcion.length > 125) {
      nuevosErrores.descripcion = 'La descripción no puede exceder 125 caracteres';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  // Manejar cambios en los campos
  const manejarCambio = (campo: string, valor: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [campo]: valor
    }));

    // Limpiar error del campo si existe
    if (errores[campo]) {
      setErrores(prev => ({
        ...prev,
        [campo]: ''
      }));
    }
  };

  // Manejar envío del formulario
  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validarFormulario()) {
      onGuardar(formData);
    }
  };

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="tipo-cliente-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {tipoCliente ? 'Editar Tipo de Cliente' : 'Nuevo Tipo de Cliente'}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={manejarEnvio} className="formulario-tipo-cliente">
          <div className="form-group">
            <label htmlFor="nemotecnico">Nemotécnico *</label>
            <input
              type="text"
              id="nemotecnico"
              value={formData.nemotecnico}
              onChange={(e) => manejarCambio('nemotecnico', e.target.value)}
              className={errores.nemotecnico ? 'error' : ''}
              placeholder="Ej: B2B, B2C, Distribuidor"
              maxLength={15}
            />
            {errores.nemotecnico && <span className="error-mensaje">{errores.nemotecnico}</span>}
            <small className="campo-ayuda">Máximo 15 caracteres</small>
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">Descripción *</label>
            <textarea
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => manejarCambio('descripcion', e.target.value)}
              className={errores.descripcion ? 'error' : ''}
              placeholder="Describe las características de este tipo de cliente..."
              maxLength={125}
              rows={4}
            />
            {errores.descripcion && <span className="error-mensaje">{errores.descripcion}</span>}
            <small className="campo-ayuda">Máximo 125 caracteres ({formData.descripcion.length}/125)</small>
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.activo}
                onChange={(e) => manejarCambio('activo', e.target.checked)}
              />
              Activo
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              <FiSave />
              Guardar
            </button>
            <button type="button" className="btn-secondary" onClick={onCancelar}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TipoClienteForm;
