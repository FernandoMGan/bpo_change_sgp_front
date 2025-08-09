import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import './TareaForm.css';

interface Tarea {
  id: string;
  titulo: string;
  descripcion: string;
  prioridad: 'baja' | 'media' | 'alta' | 'urgente';
  estado: 'pendiente' | 'en_progreso' | 'completada' | 'cancelada';
  fecha_inicio: string;
  fecha_vencimiento: string;
  empleado_asignado: string;
  distrito_id: string;
  observaciones: string;
  activo: boolean;
}

interface TareaFormProps {
  tarea?: Tarea | null;
  onGuardar: (tarea: Omit<Tarea, 'id'>) => void;
  onCancelar: () => void;
}

const TareaForm: React.FC<TareaFormProps> = ({ tarea, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    prioridad: 'media' as 'baja' | 'media' | 'alta' | 'urgente',
    estado: 'pendiente' as 'pendiente' | 'en_progreso' | 'completada' | 'cancelada',
    fecha_inicio: '',
    fecha_vencimiento: '',
    empleado_asignado: '',
    distrito_id: '',
    observaciones: '',
    activo: true,
  });
  const [errores, setErrores] = useState<{[key: string]: string}>({});
  const { obtenerTexto } = usarTiendaIdioma();

  // Cargar datos si estamos editando
  useEffect(() => {
    if (tarea) {
      setFormData({
        titulo: tarea.titulo,
        descripcion: tarea.descripcion,
        prioridad: tarea.prioridad,
        estado: tarea.estado,
        fecha_inicio: tarea.fecha_inicio,
        fecha_vencimiento: tarea.fecha_vencimiento,
        empleado_asignado: tarea.empleado_asignado,
        distrito_id: tarea.distrito_id,
        observaciones: tarea.observaciones,
        activo: tarea.activo,
      });
    }
  }, [tarea]);

  // Validar formulario
  const validarFormulario = (): boolean => {
    const nuevosErrores: {[key: string]: string} = {};

    if (!formData.titulo.trim()) {
      nuevosErrores.titulo = obtenerTexto('campo_requerido');
    }

    if (!formData.descripcion.trim()) {
      nuevosErrores.descripcion = obtenerTexto('campo_requerido');
    }

    if (!formData.fecha_inicio) {
      nuevosErrores.fecha_inicio = obtenerTexto('campo_requerido');
    }

    if (!formData.fecha_vencimiento) {
      nuevosErrores.fecha_vencimiento = obtenerTexto('campo_requerido');
    }

    if (!formData.empleado_asignado.trim()) {
      nuevosErrores.empleado_asignado = obtenerTexto('campo_requerido');
    }

    if (!formData.distrito_id.trim()) {
      nuevosErrores.distrito_id = obtenerTexto('campo_requerido');
    }

    // Validar que la fecha de vencimiento sea posterior a la fecha de inicio
    if (formData.fecha_inicio && formData.fecha_vencimiento) {
      if (new Date(formData.fecha_vencimiento) <= new Date(formData.fecha_inicio)) {
        nuevosErrores.fecha_vencimiento = 'La fecha de vencimiento debe ser posterior a la fecha de inicio';
      }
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
      <div className="tarea-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {tarea ? obtenerTexto('editar_tarea') : obtenerTexto('nueva_tarea')}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={manejarEnvio} className="formulario-tarea">
          <div className="form-group">
            <label htmlFor="titulo">{obtenerTexto('titulo')} *</label>
            <input
              type="text"
              id="titulo"
              value={formData.titulo}
              onChange={(e) => manejarCambio('titulo', e.target.value)}
              className={errores.titulo ? 'error' : ''}
              placeholder={obtenerTexto('ingrese_titulo_tarea')}
            />
            {errores.titulo && <span className="error-mensaje">{errores.titulo}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">{obtenerTexto('descripcion')} *</label>
            <textarea
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => manejarCambio('descripcion', e.target.value)}
              className={errores.descripcion ? 'error' : ''}
              placeholder={obtenerTexto('ingrese_descripcion_tarea')}
              rows={3}
            />
            {errores.descripcion && <span className="error-mensaje">{errores.descripcion}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="prioridad">{obtenerTexto('prioridad')} *</label>
              <select
                id="prioridad"
                value={formData.prioridad}
                onChange={(e) => manejarCambio('prioridad', e.target.value)}
              >
                <option value="baja">{obtenerTexto('baja')}</option>
                <option value="media">{obtenerTexto('media')}</option>
                <option value="alta">{obtenerTexto('alta')}</option>
                <option value="urgente">{obtenerTexto('urgente')}</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="estado">{obtenerTexto('estado')} *</label>
              <select
                id="estado"
                value={formData.estado}
                onChange={(e) => manejarCambio('estado', e.target.value)}
              >
                <option value="pendiente">{obtenerTexto('pendiente')}</option>
                <option value="en_progreso">{obtenerTexto('en_progreso')}</option>
                <option value="completada">{obtenerTexto('completada')}</option>
                <option value="cancelada">{obtenerTexto('cancelada')}</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fecha_inicio">{obtenerTexto('fecha_inicio')} *</label>
              <input
                type="date"
                id="fecha_inicio"
                value={formData.fecha_inicio}
                onChange={(e) => manejarCambio('fecha_inicio', e.target.value)}
                className={errores.fecha_inicio ? 'error' : ''}
              />
              {errores.fecha_inicio && <span className="error-mensaje">{errores.fecha_inicio}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="fecha_vencimiento">{obtenerTexto('fecha_vencimiento')} *</label>
              <input
                type="date"
                id="fecha_vencimiento"
                value={formData.fecha_vencimiento}
                onChange={(e) => manejarCambio('fecha_vencimiento', e.target.value)}
                className={errores.fecha_vencimiento ? 'error' : ''}
              />
              {errores.fecha_vencimiento && <span className="error-mensaje">{errores.fecha_vencimiento}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="empleado_asignado">{obtenerTexto('empleado_asignado')} *</label>
              <select
                id="empleado_asignado"
                value={formData.empleado_asignado}
                onChange={(e) => manejarCambio('empleado_asignado', e.target.value)}
                className={errores.empleado_asignado ? 'error' : ''}
              >
                <option value="">{obtenerTexto('seleccione_empleado')}</option>
                <option value="juan-perez">Juan Pérez</option>
                <option value="maria-gonzalez">María González</option>
                <option value="carlos-rodriguez">Carlos Rodríguez</option>
                <option value="ana-martinez">Ana Martínez</option>
              </select>
              {errores.empleado_asignado && <span className="error-mensaje">{errores.empleado_asignado}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="distrito_id">{obtenerTexto('distrito')} *</label>
              <select
                id="distrito_id"
                value={formData.distrito_id}
                onChange={(e) => manejarCambio('distrito_id', e.target.value)}
                className={errores.distrito_id ? 'error' : ''}
              >
                <option value="">{obtenerTexto('seleccione_distrito')}</option>
                <option value="distrito-norte">Distrito Norte</option>
                <option value="distrito-sur">Distrito Sur</option>
                <option value="distrito-centro">Distrito Centro</option>
              </select>
              {errores.distrito_id && <span className="error-mensaje">{errores.distrito_id}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="observaciones">{obtenerTexto('observaciones')}</label>
            <textarea
              id="observaciones"
              value={formData.observaciones}
              onChange={(e) => manejarCambio('observaciones', e.target.value)}
              placeholder={obtenerTexto('ingrese_observaciones')}
              rows={3}
            />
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

export default TareaForm;