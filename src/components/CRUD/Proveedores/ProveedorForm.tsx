import React, { useEffect, useState } from 'react';
import { FiSave, FiX } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import '../shared/ModalStyles.css';

interface Proveedor {
  id: string;
  nombre: string;
  fantasia: string;
  telefono_principal: string;
  email: string;
  cuil_cuit: string;
  direccion: string;
  activo: boolean;
}

interface ProveedorFormProps {
  proveedor?: Proveedor | null;
  onGuardar: (proveedor: Omit<Proveedor, 'id'>) => void;
  onCancelar: () => void;
}

const ProveedorForm: React.FC<ProveedorFormProps> = ({ proveedor, onGuardar, onCancelar }) => {
  const [formData, setFormData] = useState({
    nombre: '', fantasia: '', telefono_principal: '', email: '', cuil_cuit: '', direccion: '', activo: true
  });
  const [errores, setErrores] = useState<{ [key: string]: string }>({});
  const { obtenerTexto } = usarTiendaIdioma();

  useEffect(() => {
    if (proveedor) {
      setFormData({
        nombre: proveedor.nombre,
        fantasia: proveedor.fantasia,
        telefono_principal: proveedor.telefono_principal,
        email: proveedor.email,
        cuil_cuit: proveedor.cuil_cuit,
        direccion: proveedor.direccion,
        activo: proveedor.activo,
      });
    }
  }, [proveedor]);

  const validar = () => {
    const e: { [k: string]: string } = {};
    if (!formData.nombre.trim()) e.nombre = obtenerTexto('campo_requerido');
    if (!formData.fantasia.trim()) e.fantasia = obtenerTexto('campo_requerido');
    if (!formData.email.trim()) e.email = obtenerTexto('campo_requerido');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = obtenerTexto('email_invalido');
    if (!formData.telefono_principal.trim()) e.telefono_principal = obtenerTexto('campo_requerido');
    if (!formData.cuil_cuit.trim()) e.cuil_cuit = obtenerTexto('campo_requerido');
    if (!formData.direccion.trim()) e.direccion = obtenerTexto('campo_requerido');
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const onChange = (campo: string, valor: string | boolean) => {
    setFormData((p) => ({ ...p, [campo]: valor }));
    if (errores[campo]) setErrores((p) => ({ ...p, [campo]: '' }));
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validar()) onGuardar(formData);
  };

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="proveedor-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>{proveedor ? (obtenerTexto('editar_proveedor') || 'Editar Proveedor') : (obtenerTexto('nuevo_proveedor') || 'Nuevo Proveedor')}</h2>
          <button className="cerrar-boton" onClick={onCancelar}><FiX /></button>
        </div>

        <form onSubmit={onSubmit} className="formulario-proveedor">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombre">{obtenerTexto('nombre')} *</label>
              <input id="nombre" type="text" value={formData.nombre} onChange={(e) => onChange('nombre', e.target.value)} className={errores.nombre ? 'error' : ''} placeholder={obtenerTexto('ingrese_nombre_empresa')} />
              {errores.nombre && <span className="error-mensaje">{errores.nombre}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="fantasia">{obtenerTexto('fantasia')} *</label>
              <input id="fantasia" type="text" value={formData.fantasia} onChange={(e) => onChange('fantasia', e.target.value)} className={errores.fantasia ? 'error' : ''} placeholder={obtenerTexto('ingrese_fantasia')} />
              {errores.fantasia && <span className="error-mensaje">{errores.fantasia}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">{obtenerTexto('email')} *</label>
              <input id="email" type="email" value={formData.email} onChange={(e) => onChange('email', e.target.value)} className={errores.email ? 'error' : ''} placeholder={obtenerTexto('ingrese_email')} />
              {errores.email && <span className="error-mensaje">{errores.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="telefono_principal">{obtenerTexto('telefono')} *</label>
              <input id="telefono_principal" type="tel" value={formData.telefono_principal} onChange={(e) => onChange('telefono_principal', e.target.value)} className={errores.telefono_principal ? 'error' : ''} placeholder={obtenerTexto('ingrese_telefono')} />
              {errores.telefono_principal && <span className="error-mensaje">{errores.telefono_principal}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="cuil_cuit">{obtenerTexto('cuil_cuit')} *</label>
            <input id="cuil_cuit" type="text" value={formData.cuil_cuit} onChange={(e) => onChange('cuil_cuit', e.target.value)} className={errores.cuil_cuit ? 'error' : ''} placeholder={obtenerTexto('ingrese_cuil_cuit')} />
            {errores.cuil_cuit && <span className="error-mensaje">{errores.cuil_cuit}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="direccion">{obtenerTexto('direccion') || 'Dirección'} *</label>
            <textarea id="direccion" rows={3} value={formData.direccion} onChange={(e) => onChange('direccion', e.target.value)} className={errores.direccion ? 'error' : ''} placeholder={obtenerTexto('ingrese_direccion') || 'Ingrese la dirección'} />
            {errores.direccion && <span className="error-mensaje">{errores.direccion}</span>}
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input type="checkbox" checked={formData.activo} onChange={(e) => onChange('activo', e.target.checked)} />
              {obtenerTexto('activo')}
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary"><FiSave /> {obtenerTexto('Guardar')}</button>
            <button type="button" className="btn-secondary" onClick={onCancelar}>{obtenerTexto('Cancelar')}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProveedorForm;


