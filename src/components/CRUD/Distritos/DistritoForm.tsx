import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import './DistritoForm.css';

interface Distrito {
  id: string;
  nombre: string;
  codigo_interno: string;
  responsable: string;
  activo: boolean;
}

interface DistritoFormProps {
  distrito?: Distrito | null;
  onGuardar: (distrito: Omit<Distrito, 'id'>) => void;
  onCancelar: () => void;
}

const DistritoForm: React.FC<DistritoFormProps> = ({ distrito, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    codigo_interno: '',
    responsable: '',
    activo: true
  });
  const [errores, setErrores] = useState<{[key: string]: string}>({});
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo para los selectores
  const responsables = [
    'Juan Carlos Pérez',
    'María González',
    'Carlos Rodríguez',
    'Ana Martínez',
    'Luis Fernández'
  ];

  // Cargar datos si estamos editando
  useEffect(() => {
    if (distrito) {
      setFormData({
        nombre: distrito.nombre,
        codigo_interno: distrito.codigo_interno,
        responsable: distrito.responsable,
        activo: distrito.activo
      });
    }
  }, [distrito]);

  // Validar formulario
  const validarFormulario = (): boolean => {
    const nuevosErrores: {[key: string]: string} = {};

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = obtenerTexto('campo_requerido');
    }

    if (!formData.codigo_interno.trim()) {
      nuevosErrores.codigo_interno = obtenerTexto('campo_requerido');
    }

    if (!formData.responsable) {
      nuevosErrores.responsable = obtenerTexto('campo_requerido');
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
      <div className="distrito-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {distrito ? obtenerTexto('editar_distrito') : obtenerTexto('nuevo_distrito')}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={manejarEnvio} className="formulario-distrito">
          <div className="form-group">
            <label htmlFor="nombre">{obtenerTexto('nombre')} *</label>
            <input
              type="text"
              id="nombre"
              value={formData.nombre}
              onChange={(e) => manejarCambio('nombre', e.target.value)}
              className={errores.nombre ? 'error' : ''}
              placeholder={obtenerTexto('ingrese_nombre_distrito')}
            />
            {errores.nombre && <span className="error-mensaje">{errores.nombre}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="codigo_interno">{obtenerTexto('codigo_interno')} *</label>
            <input
              type="text"
              id="codigo_interno"
              value={formData.codigo_interno}
              onChange={(e) => manejarCambio('codigo_interno', e.target.value)}
              className={errores.codigo_interno ? 'error' : ''}
              placeholder={obtenerTexto('ingrese_codigo_interno')}
            />
            {errores.codigo_interno && <span className="error-mensaje">{errores.codigo_interno}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="responsable">{obtenerTexto('responsable')} *</label>
            <select
              id="responsable"
              value={formData.responsable}
              onChange={(e) => manejarCambio('responsable', e.target.value)}
              className={errores.responsable ? 'error' : ''}
            >
              <option value="">{obtenerTexto('seleccione_responsable')}</option>
              {responsables.map((responsable, index) => (
                <option key={index} value={responsable}>
                  {responsable}
                </option>
              ))}
            </select>
            {errores.responsable && <span className="error-mensaje">{errores.responsable}</span>}
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.activo}
                onChange={(e) => manejarCambio('activo', e.target.checked)}
              />
              {obtenerTexto('activo')}
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              <FiSave />
              {obtenerTexto('Guardar')}
            </button>
            <button type="button" className="btn-secondary" onClick={onCancelar}>
              {obtenerTexto('Cancelar')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DistritoForm; 