import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import './EmpleadoForm.css';

interface Empleado {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  cargo: string;
  departamento: string;
  activo: boolean;
}

interface EmpleadoFormProps {
  empleado: Empleado | null;
  onGuardar: (empleado: Omit<Empleado, 'id'>) => void;
  onCancelar: () => void;
}

const EmpleadoForm: React.FC<EmpleadoFormProps> = ({ empleado, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    cargo: '',
    departamento: '',
    activo: true
  });

  const [errores, setErrores] = useState<Record<string, string>>({});
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo para los dropdowns
  const cargos = ['Operario', 'Supervisor', 'Técnico', 'Gerente', 'Administrativo', 'Analista'];
  const departamentos = ['Mantenimiento', 'Operaciones', 'Sistemas', 'Recursos Humanos', 'Finanzas', 'Ventas'];

  // Cargar datos del empleado si se está editando
  useEffect(() => {
    if (empleado) {
      setFormData({
        nombre: empleado.nombre,
        apellido: empleado.apellido,
        email: empleado.email,
        telefono: empleado.telefono,
        cargo: empleado.cargo,
        departamento: empleado.departamento,
        activo: empleado.activo
      });
    }
  }, [empleado]);

  // Validar formulario
  const validarFormulario = (): boolean => {
    const nuevosErrores: Record<string, string> = {};

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = obtenerTexto('error_nombre_requerido');
    }

    if (!formData.apellido.trim()) {
      nuevosErrores.apellido = obtenerTexto('error_apellido_requerido');
    }

    if (!formData.email.trim()) {
      nuevosErrores.email = obtenerTexto('error_email_requerido');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nuevosErrores.email = obtenerTexto('error_email_invalido');
    }

    if (!formData.telefono.trim()) {
      nuevosErrores.telefono = obtenerTexto('error_telefono_requerido');
    }

    if (!formData.cargo.trim()) {
      nuevosErrores.cargo = obtenerTexto('error_cargo_requerido');
    }

    if (!formData.departamento.trim()) {
      nuevosErrores.departamento = obtenerTexto('error_departamento_requerido');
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
      <div className="empleado-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {empleado ? obtenerTexto('editar_empleado') : obtenerTexto('nuevo_empleado')}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={manejarEnvio} className="formulario-empleado">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombre">{obtenerTexto('nombre')} *</label>
              <input
                type="text"
                id="nombre"
                value={formData.nombre}
                onChange={(e) => manejarCambio('nombre', e.target.value)}
                className={errores.nombre ? 'error' : ''}
                placeholder={obtenerTexto('ingrese_nombre')}
              />
              {errores.nombre && <span className="error-mensaje">{errores.nombre}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="apellido">{obtenerTexto('apellido')} *</label>
              <input
                type="text"
                id="apellido"
                value={formData.apellido}
                onChange={(e) => manejarCambio('apellido', e.target.value)}
                className={errores.apellido ? 'error' : ''}
                placeholder={obtenerTexto('ingrese_apellido')}
              />
              {errores.apellido && <span className="error-mensaje">{errores.apellido}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">{obtenerTexto('email')} *</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => manejarCambio('email', e.target.value)}
                className={errores.email ? 'error' : ''}
                placeholder={obtenerTexto('ingrese_email')}
              />
              {errores.email && <span className="error-mensaje">{errores.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="telefono">{obtenerTexto('telefono')} *</label>
              <input
                type="tel"
                id="telefono"
                value={formData.telefono}
                onChange={(e) => manejarCambio('telefono', e.target.value)}
                className={errores.telefono ? 'error' : ''}
                placeholder={obtenerTexto('ingrese_telefono')}
              />
              {errores.telefono && <span className="error-mensaje">{errores.telefono}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="cargo">{obtenerTexto('cargo')} *</label>
              <select
                id="cargo"
                value={formData.cargo}
                onChange={(e) => manejarCambio('cargo', e.target.value)}
                className={errores.cargo ? 'error' : ''}
              >
                <option value="">{obtenerTexto('seleccione_cargo')}</option>
                {cargos.map((cargo, index) => (
                  <option key={index} value={cargo}>
                    {cargo}
                  </option>
                ))}
              </select>
              {errores.cargo && <span className="error-mensaje">{errores.cargo}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="departamento">{obtenerTexto('departamento')} *</label>
              <select
                id="departamento"
                value={formData.departamento}
                onChange={(e) => manejarCambio('departamento', e.target.value)}
                className={errores.departamento ? 'error' : ''}
              >
                <option value="">{obtenerTexto('seleccione_departamento')}</option>
                {departamentos.map((departamento, index) => (
                  <option key={index} value={departamento}>
                    {departamento}
                  </option>
                ))}
              </select>
              {errores.departamento && <span className="error-mensaje">{errores.departamento}</span>}
            </div>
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

export default EmpleadoForm; 