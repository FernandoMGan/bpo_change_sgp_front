import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import type { RubroCliente } from '../../../types';
import './RubroClienteForm.css';

interface RubroClienteFormProps {
  rubro: RubroCliente | null;
  onGuardar: (rubro: Omit<RubroCliente, 'id'>) => void;
  onCancelar: () => void;
}

const RubroClienteForm: React.FC<RubroClienteFormProps> = ({ rubro, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    nemotecnico: '',
    descripcion: '',
    activo: true
  });

  const [errores, setErrores] = useState<Record<string, string>>({});

  useEffect(() => {
    if (rubro) {
      setFormData({
        nemotecnico: rubro.nemotecnico,
        descripcion: rubro.descripcion,
        activo: rubro.activo
      });
    }
  }, [rubro]);

  const validarFormulario = (): boolean => {
    const nuevosErrores: Record<string, string> = {};

    if (!formData.nemotecnico.trim()) {
      nuevosErrores.nemotecnico = 'El nemotécnico es requerido';
    } else if (formData.nemotecnico.length > 25) {
      nuevosErrores.nemotecnico = 'El nemotécnico no puede exceder 25 caracteres';
    }

    if (!formData.descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es requerida';
    } else if (formData.descripcion.length > 75) {
      nuevosErrores.descripcion = 'La descripción no puede exceder 75 caracteres';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarCambio = (campo: string, valor: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [campo]: valor
    }));

    if (errores[campo]) {
      setErrores(prev => ({
        ...prev,
        [campo]: ''
      }));
    }
  };

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    if (validarFormulario()) {
      onGuardar(formData);
    }
  };

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="rubro-cliente-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {rubro ? 'Editar Rubro de Cliente' : 'Nuevo Rubro de Cliente'}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>

        <form onSubmit={manejarEnvio} className="formulario-rubro-cliente">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nemotecnico">Nemotécnico *</label>
              <input
                type="text"
                id="nemotecnico"
                value={formData.nemotecnico}
                onChange={(e) => manejarCambio('nemotecnico', e.target.value)}
                className={errores.nemotecnico ? 'error' : ''}
                placeholder="Ej: METALURGICO, QUIMICO"
                maxLength={25}
              />
              {errores.nemotecnico && <span className="error-mensaje">{errores.nemotecnico}</span>}
              <small className="campo-ayuda">Máximo 25 caracteres</small>
            </div>

            <div className="form-group">
              <label htmlFor="activo">Activo</label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.activo}
                  onChange={(e) => manejarCambio('activo', e.target.checked)}
                />
                Activo
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">Descripción *</label>
            <input
              type="text"
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => manejarCambio('descripcion', e.target.value)}
              className={errores.descripcion ? 'error' : ''}
              placeholder="Describe el rubro"
              maxLength={75}
            />
            {errores.descripcion && <span className="error-mensaje">{errores.descripcion}</span>}
            <small className="campo-ayuda">Máximo 75 caracteres</small>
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

export default RubroClienteForm;
