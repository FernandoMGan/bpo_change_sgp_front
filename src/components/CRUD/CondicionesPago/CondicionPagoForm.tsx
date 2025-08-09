import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import type { CondicionPago } from '../../../types';
import './CondicionPagoForm.css';

interface CondicionPagoFormProps {
  condicionPago: CondicionPago | null;
  onGuardar: (condicionPago: Omit<CondicionPago, 'id'>) => void;
  onCancelar: () => void;
}

const CondicionPagoForm: React.FC<CondicionPagoFormProps> = ({ condicionPago, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    nemotecnico: '',
    descripcion: '',
    dias: 0,
    descuentoProntoPago: 0.0,
    activo: true
  });

  const [errores, setErrores] = useState<Record<string, string>>({});

  // Cargar datos de la condición de pago si se está editando
  useEffect(() => {
    if (condicionPago) {
      setFormData({
        nemotecnico: condicionPago.nemotecnico,
        descripcion: condicionPago.descripcion,
        dias: condicionPago.dias,
        descuentoProntoPago: condicionPago.descuentoProntoPago,
        activo: condicionPago.activo
      });
    }
  }, [condicionPago]);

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
    } else if (formData.descripcion.length > 75) {
      nuevosErrores.descripcion = 'La descripción no puede exceder 75 caracteres';
    }

    if (formData.dias < 0) {
      nuevosErrores.dias = 'Los días no pueden ser negativos';
    }

    if (formData.descuentoProntoPago < 0 || formData.descuentoProntoPago > 100) {
      nuevosErrores.descuentoProntoPago = 'El descuento debe estar entre 0 y 100%';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  // Manejar cambios en los campos
  const manejarCambio = (campo: string, valor: string | number | boolean) => {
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
      <div className="condicion-pago-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {condicionPago ? 'Editar Condición de Pago' : 'Nueva Condición de Pago'}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={manejarEnvio} className="formulario-condicion-pago">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nemotecnico">Nemotécnico *</label>
              <input
                type="text"
                id="nemotecnico"
                value={formData.nemotecnico}
                onChange={(e) => manejarCambio('nemotecnico', e.target.value)}
                className={errores.nemotecnico ? 'error' : ''}
                placeholder="Ej: CONT, 30D, 60D"
                maxLength={15}
              />
              {errores.nemotecnico && <span className="error-mensaje">{errores.nemotecnico}</span>}
              <small className="campo-ayuda">Máximo 15 caracteres</small>
            </div>

            <div className="form-group">
              <label htmlFor="descripcion">Descripción *</label>
              <input
                type="text"
                id="descripcion"
                value={formData.descripcion}
                onChange={(e) => manejarCambio('descripcion', e.target.value)}
                className={errores.descripcion ? 'error' : ''}
                placeholder="Ej: Contado, 30 días"
                maxLength={75}
              />
              {errores.descripcion && <span className="error-mensaje">{errores.descripcion}</span>}
              <small className="campo-ayuda">Máximo 75 caracteres</small>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dias">Días de Plazo *</label>
              <input
                type="number"
                id="dias"
                value={formData.dias}
                onChange={(e) => manejarCambio('dias', parseInt(e.target.value) || 0)}
                className={errores.dias ? 'error' : ''}
                placeholder="0, 30, 60, 90..."
                min="0"
              />
              {errores.dias && <span className="error-mensaje">{errores.dias}</span>}
              <small className="campo-ayuda">Número de días para el pago</small>
            </div>

            <div className="form-group">
              <label htmlFor="descuentoProntoPago">Descuento Pronto Pago (%)</label>
              <input
                type="number"
                id="descuentoProntoPago"
                value={formData.descuentoProntoPago}
                onChange={(e) => manejarCambio('descuentoProntoPago', parseFloat(e.target.value) || 0)}
                className={errores.descuentoProntoPago ? 'error' : ''}
                placeholder="0.0, 2.0, 5.0..."
                min="0"
                max="100"
                step="0.1"
              />
              {errores.descuentoProntoPago && <span className="error-mensaje">{errores.descuentoProntoPago}</span>}
              <small className="campo-ayuda">Porcentaje de descuento (0-100%)</small>
            </div>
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

export default CondicionPagoForm;
