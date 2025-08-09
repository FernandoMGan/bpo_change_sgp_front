import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import type { EstadoCliente } from '../../../types';
import './EstadoClienteForm.css';

interface EstadoClienteFormProps {
  estadoCliente: EstadoCliente | null;
  onGuardar: (estadoCliente: Omit<EstadoCliente, 'id'>) => void;
  onCancelar: () => void;
}

const EstadoClienteForm: React.FC<EstadoClienteFormProps> = ({ estadoCliente, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    orden: 1,
    activo: true
  });

  const [errores, setErrores] = useState<Record<string, string>>({});

  // Cargar datos del estado de cliente si se está editando
  useEffect(() => {
    if (estadoCliente) {
      setFormData({
        nombre: estadoCliente.nombre,
        descripcion: estadoCliente.descripcion,
        orden: estadoCliente.orden,
        activo: estadoCliente.es_estado_final
      });
    }
  }, [estadoCliente]);

  // Validar formulario
  const validarFormulario = (): boolean => {
    const nuevosErrores: Record<string, string> = {};

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido';
    } else if (formData.nombre.length > 15) {
      nuevosErrores.nombre = 'El nombre no puede exceder 15 caracteres';
    }

    if (!formData.descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es requerida';
    } else if (formData.descripcion.length > 75) {
      nuevosErrores.descripcion = 'La descripción no puede exceder 75 caracteres';
    }

    if (formData.orden < 1) {
      nuevosErrores.orden = 'El orden debe ser mayor a 0';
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
      onGuardar({
        nombre: formData.nombre,
        descripcion: formData.descripcion,
        orden: formData.orden,
        es_estado_final: formData.activo
      });
    }
  };

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="estado-cliente-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {estadoCliente ? 'Editar Estado de Cliente' : 'Nuevo Estado de Cliente'}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={manejarEnvio} className="formulario-estado-cliente">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombre">Nombre *</label>
              <input
                type="text"
                id="nombre"
                value={formData.nombre}
                onChange={(e) => manejarCambio('nombre', e.target.value)}
                className={errores.nombre ? 'error' : ''}
                placeholder="Ej: Prospecto, Contactado"
                maxLength={15}
              />
              {errores.nombre && <span className="error-mensaje">{errores.nombre}</span>}
              <small className="campo-ayuda">Máximo 15 caracteres</small>
            </div>

            <div className="form-group">
              <label htmlFor="orden">Orden *</label>
              <input
                type="number"
                id="orden"
                value={formData.orden}
                onChange={(e) => manejarCambio('orden', parseInt(e.target.value) || 1)}
                className={errores.orden ? 'error' : ''}
                placeholder="1, 2, 3..."
                min="1"
              />
              {errores.orden && <span className="error-mensaje">{errores.orden}</span>}
              <small className="campo-ayuda">Orden secuencial en el flujo</small>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">Descripción *</label>
            <textarea
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => manejarCambio('descripcion', e.target.value)}
              className={errores.descripcion ? 'error' : ''}
              placeholder="Describe brevemente este estado del cliente..."
              maxLength={75}
              rows={3}
            />
            {errores.descripcion && <span className="error-mensaje">{errores.descripcion}</span>}
            <small className="campo-ayuda">Máximo 75 caracteres ({formData.descripcion.length}/75)</small>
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
            <small className="campo-ayuda">Indica si es un estado final (ej: vendido o perdido)</small>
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

export default EstadoClienteForm;
