import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import type { CategoriaCliente } from '../../../types';
import './CategoriaClienteForm.css';

interface CategoriaClienteFormProps {
  categoriaCliente: CategoriaCliente | null;
  siguienteIdSugerido?: string;
  onGuardar: (categoriaCliente: CategoriaCliente) => void;
  onCancelar: () => void;
}

const CategoriaClienteForm: React.FC<CategoriaClienteFormProps> = ({ categoriaCliente, siguienteIdSugerido, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    id: '',
    descripcion: '',
    orden: 1,
    activo: true
  });

  const [errores, setErrores] = useState<Record<string, string>>({});

  // Cargar datos de la categoría si se está editando o sugerir ID para nueva
  useEffect(() => {
    if (categoriaCliente) {
      setFormData({
        id: categoriaCliente.id,
        descripcion: categoriaCliente.descripcion,
        orden: categoriaCliente.orden,
        activo: categoriaCliente.activo
      });
    } else if (siguienteIdSugerido) {
      // Para nueva categoría, sugerir el siguiente ID disponible
      setFormData({
        id: siguienteIdSugerido,
        descripcion: '',
        orden: 1,
        activo: true
      });
    }
  }, [categoriaCliente, siguienteIdSugerido]);

  // Validar formulario
  const validarFormulario = (): boolean => {
    const nuevosErrores: Record<string, string> = {};

    if (!formData.id.trim()) {
      nuevosErrores.id = 'El ID es requerido';
    } else if (formData.id.length > 1) {
      nuevosErrores.id = 'El ID debe ser un solo carácter';
    } else if (!/^[A-Z]$/.test(formData.id.toUpperCase())) {
      nuevosErrores.id = 'El ID debe ser una letra (A-Z)';
    }

    if (!formData.descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es requerida';
    } else if (formData.descripcion.length > 75) {
      nuevosErrores.descripcion = 'La descripción no puede exceder 75 caracteres';
    }

    if (!formData.orden || formData.orden < 1) {
      nuevosErrores.orden = 'El orden debe ser un número mayor a 0';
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
      <div className="categoria-cliente-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {categoriaCliente ? 'Editar Categoría de Cliente' : 'Nueva Categoría de Cliente'}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={manejarEnvio} className="formulario-categoria-cliente">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="id">ID de Categoría *</label>
              <input
                type="text"
                id="id"
                value={formData.id}
                onChange={(e) => manejarCambio('id', e.target.value.toUpperCase())}
                className={errores.id ? 'error' : ''}
                placeholder="A, B, C..."
                maxLength={1}
                style={{ textTransform: 'uppercase' }}
              />
              {errores.id && <span className="error-mensaje">{errores.id}</span>}
              <small className="campo-ayuda">Una sola letra (A-Z)</small>
            </div>

            <div className="form-group">
              <label htmlFor="orden">Orden de Prioridad *</label>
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
              <small className="campo-ayuda">Orden de prioridad (1 = más alta prioridad)</small>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">Descripción *</label>
            <textarea
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => manejarCambio('descripcion', e.target.value)}
              className={errores.descripcion ? 'error' : ''}
              placeholder="Describe las características de esta categoría de cliente..."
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

export default CategoriaClienteForm;
