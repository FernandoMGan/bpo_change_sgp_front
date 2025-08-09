import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import './EmpresaForm.css';

interface Empresa {
  id: string;
  nombre: string;
  fantasia: string;
  telefono_principal: string;
  email: string;
  cuil_cuit: string;
  direccion: string;
  activo: boolean;
}

interface EmpresaFormProps {
  empresa?: Empresa | null;
  onGuardar: (empresa: Omit<Empresa, 'id'>) => void;
  onCancelar: () => void;
}

const EmpresaForm: React.FC<EmpresaFormProps> = ({ empresa, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    fantasia: '',
    telefono_principal: '',
    email: '',
    cuil_cuit: '',
    direccion: '',
    activo: true
  });
  const [errores, setErrores] = useState<{[key: string]: string}>({});
  const { obtenerTexto } = usarTiendaIdioma();

  // Cargar datos si estamos editando
  useEffect(() => {
    if (empresa) {
      setFormData({
        nombre: empresa.nombre,
        fantasia: empresa.fantasia,
        telefono_principal: empresa.telefono_principal,
        email: empresa.email,
        cuil_cuit: empresa.cuil_cuit,
        direccion: empresa.direccion,
        activo: empresa.activo
      });
    }
  }, [empresa]);

  // Validar formulario
  const validarFormulario = (): boolean => {
    const nuevosErrores: {[key: string]: string} = {};

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = obtenerTexto('campo_requerido');
    }

    if (!formData.fantasia.trim()) {
      nuevosErrores.fantasia = obtenerTexto('campo_requerido');
    }

    if (!formData.email.trim()) {
      nuevosErrores.email = obtenerTexto('campo_requerido');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nuevosErrores.email = obtenerTexto('email_invalido');
    }

    if (!formData.telefono_principal.trim()) {
      nuevosErrores.telefono_principal = obtenerTexto('campo_requerido');
    }

    if (!formData.cuil_cuit.trim()) {
      nuevosErrores.cuil_cuit = obtenerTexto('campo_requerido');
    }

    if (!formData.direccion.trim()) {
      nuevosErrores.direccion = obtenerTexto('campo_requerido');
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
      <div className="empresa-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {empresa ? obtenerTexto('editar_empresa') : obtenerTexto('nueva_empresa')}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={manejarEnvio} className="formulario-empresa">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombre">{obtenerTexto('nombre')} *</label>
              <input
                type="text"
                id="nombre"
                value={formData.nombre}
                onChange={(e) => manejarCambio('nombre', e.target.value)}
                className={errores.nombre ? 'error' : ''}
                placeholder={obtenerTexto('ingrese_nombre_empresa')}
              />
              {errores.nombre && <span className="error-mensaje">{errores.nombre}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="fantasia">{obtenerTexto('fantasia')} *</label>
              <input
                type="text"
                id="fantasia"
                value={formData.fantasia}
                onChange={(e) => manejarCambio('fantasia', e.target.value)}
                className={errores.fantasia ? 'error' : ''}
                placeholder={obtenerTexto('ingrese_fantasia')}
              />
              {errores.fantasia && <span className="error-mensaje">{errores.fantasia}</span>}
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
              <label htmlFor="telefono_principal">{obtenerTexto('telefono')} *</label>
              <input
                type="tel"
                id="telefono_principal"
                value={formData.telefono_principal}
                onChange={(e) => manejarCambio('telefono_principal', e.target.value)}
                className={errores.telefono_principal ? 'error' : ''}
                placeholder={obtenerTexto('ingrese_telefono')}
              />
              {errores.telefono_principal && <span className="error-mensaje">{errores.telefono_principal}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="cuil_cuit">{obtenerTexto('cuil_cuit')} *</label>
            <input
              type="text"
              id="cuil_cuit"
              value={formData.cuil_cuit}
              onChange={(e) => manejarCambio('cuil_cuit', e.target.value)}
              className={errores.cuil_cuit ? 'error' : ''}
              placeholder={obtenerTexto('ingrese_cuil_cuit')}
            />
            {errores.cuil_cuit && <span className="error-mensaje">{errores.cuil_cuit}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="direccion">{obtenerTexto('direccion')} *</label>
            <textarea
              id="direccion"
              value={formData.direccion}
              onChange={(e) => manejarCambio('direccion', e.target.value)}
              className={errores.direccion ? 'error' : ''}
              placeholder={obtenerTexto('ingrese_direccion')}
              rows={3}
            />
            {errores.direccion && <span className="error-mensaje">{errores.direccion}</span>}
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

export default EmpresaForm;