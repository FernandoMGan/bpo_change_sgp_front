import React, { useState, useEffect } from 'react';
import { FiX, FiSave } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import './SuscriptorForm.css';

interface Suscriptor {
  id: string;
  nombre: string;
  fantasia: string;
  telefono_principal: string;
  email: string;
  cuil_cuit: string;
  estado_suscripcion: 'active' | 'suspended' | 'cancelled';
  fecha_suscripcion: Date;
  fecha_vencimiento: Date;
}

interface SuscriptorFormProps {
  suscriptor?: Suscriptor | null;
  onGuardar: (suscriptor: Omit<Suscriptor, 'id'>) => void;
  onCancelar: () => void;
}

const SuscriptorForm: React.FC<SuscriptorFormProps> = ({ suscriptor, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    fantasia: '',
    telefono_principal: '',
    email: '',
    cuil_cuit: '',
    estado_suscripcion: 'active' as 'active' | 'suspended' | 'cancelled',
    fecha_suscripcion: new Date(),
    fecha_vencimiento: new Date()
  });
  const [errores, setErrores] = useState<{[key: string]: string}>({});
  const { obtenerTexto } = usarTiendaIdioma();

  // Estados de suscripción disponibles
  const estadosSuscripcion = [
    { valor: 'active', texto: obtenerTexto('activo') },
    { valor: 'suspended', texto: obtenerTexto('suspendido') },
    { valor: 'cancelled', texto: obtenerTexto('cancelado') }
  ];

  // Cargar datos si estamos editando
  useEffect(() => {
    if (suscriptor) {
      setFormData({
        nombre: suscriptor.nombre,
        fantasia: suscriptor.fantasia,
        telefono_principal: suscriptor.telefono_principal,
        email: suscriptor.email,
        cuil_cuit: suscriptor.cuil_cuit,
        estado_suscripcion: suscriptor.estado_suscripcion,
        fecha_suscripcion: suscriptor.fecha_suscripcion,
        fecha_vencimiento: suscriptor.fecha_vencimiento
      });
    }
  }, [suscriptor]);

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

    if (!formData.estado_suscripcion) {
      nuevosErrores.estado_suscripcion = obtenerTexto('campo_requerido');
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  // Manejar cambios en los campos
  const manejarCambio = (campo: string, valor: string | Date) => {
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
      <div className="suscriptor-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>
            {suscriptor ? obtenerTexto('editar_suscriptor') : obtenerTexto('nuevo_suscriptor')}
          </h2>
          <button className="cerrar-boton" onClick={onCancelar}>
            <FiX />
          </button>
        </div>
        
        <form onSubmit={manejarEnvio} className="formulario-suscriptor">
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

          <div className="form-row">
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
            <label htmlFor="estado_suscripcion">{obtenerTexto('estado_suscripcion')} *</label>
            <select
              id="estado_suscripcion"
              value={formData.estado_suscripcion}
              onChange={(e) => manejarCambio('estado_suscripcion', e.target.value as 'active' | 'suspended' | 'cancelled')}
              className={errores.estado_suscripcion ? 'error' : ''}
            >
              <option value="">{obtenerTexto('seleccione_estado')}</option>
              {estadosSuscripcion.map((estado) => (
                <option key={estado.valor} value={estado.valor}>
                  {estado.texto}
                </option>
              ))}
            </select>
            {errores.estado_suscripcion && <span className="error-mensaje">{errores.estado_suscripcion}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
            <label htmlFor="fecha_suscripcion">{obtenerTexto('fecha_suscripcion')}</label>
            <input
              type="date"
              id="fecha_suscripcion"
              value={formData.fecha_suscripcion.toISOString().split('T')[0]}
              onChange={(e) => manejarCambio('fecha_suscripcion', new Date(e.target.value))}
            />
            </div>

            <div className="form-group">
            <label htmlFor="fecha_vencimiento">{obtenerTexto('fecha_vencimiento')}</label>
            <input
              type="date"
              id="fecha_vencimiento"
              value={formData.fecha_vencimiento.toISOString().split('T')[0]}
              onChange={(e) => manejarCambio('fecha_vencimiento', new Date(e.target.value))}
            />
            </div>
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

export default SuscriptorForm; 