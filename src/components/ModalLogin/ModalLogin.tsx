// Componente modal de login
// Maneja la autenticación de usuarios con validación de formularios

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FiX, FiUser, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { usarTiendaAutenticacion } from '../../store/tiendaAutenticacion';
import { usarTiendaIdioma } from '../../store/tiendaIdioma';
import './ModalLogin.css';

// Interfaz para los datos del formulario
interface DatosLogin {
  username: string;
  password: string;
}

// Props del componente
interface ModalLoginProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

// Componente principal del modal de login
const ModalLogin: React.FC<ModalLoginProps> = ({ estaAbierto, cerrarModal }) => {
  // Estados locales
  const [mostrarContraseña, setMostrarContraseña] = useState(false);
  const [errorLogin, setErrorLogin] = useState('');

  // Obtener datos de las tiendas
  const { hacerLogin, cargando } = usarTiendaAutenticacion();
  const { obtenerTexto } = usarTiendaIdioma();

  // Configurar react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<DatosLogin>();

  // Función para manejar el envío del formulario
  const manejarEnvio = async (datos: DatosLogin) => {
    try {
      setErrorLogin(''); // Limpiar errores anteriores
      
      // Intentar hacer login
      const loginExitoso = await hacerLogin(datos.username, datos.password);
      
      if (loginExitoso) {
        // Login exitoso - cerrar modal y limpiar formulario
        cerrarModal();
        reset();
        setErrorLogin('');
      } else {
        // Login fallido - mostrar error
        setErrorLogin(obtenerTexto('error_credenciales'));
      }
    } catch (error) {
      // Error inesperado
      console.error('Error en login:', error);
      setErrorLogin('Error inesperado. Intente nuevamente.');
    }
  };

  // Función para alternar visibilidad de contraseña
  const alternarVisibilidadContraseña = () => {
    setMostrarContraseña(!mostrarContraseña);
  };

  // Función para cerrar modal y limpiar estado
  const manejarCerrar = () => {
    cerrarModal();
    reset();
    setErrorLogin('');
    setMostrarContraseña(false);
  };

  // Si el modal no está abierto, no renderizar nada
  if (!estaAbierto) return null;

  return (
    <div className="modal-overlay" onClick={manejarCerrar}>
      <div className="modal-contenido" onClick={(e) => e.stopPropagation()}>
        {/* Encabezado del modal */}
        <div className="modal-header BackGroundColorForm">
          <h2>{obtenerTexto('inicio_sesion')}</h2>
          <button className="cerrar-boton" onClick={manejarCerrar}>
            <FiX />
          </button>
        </div>

        {/* Formulario de login */}
        <form onSubmit={handleSubmit(manejarEnvio)} className="login-form">
          {/* Campo de usuario */}
          <div className="campo-formulario">
            <label htmlFor="username">{obtenerTexto('usuario')}</label>
            <div className="campo-input">
              <FiUser className="icono-campo" />
              <input
                id="username"
                type="text"
                placeholder={obtenerTexto('usuario')}
                {...register('username', {
                  required: obtenerTexto('campo_requerido')
                })}
                className={errors.username ? 'error' : ''}
              />
            </div>
            {errors.username && (
              <span className="mensaje-error">{errors.username.message}</span>
            )}
          </div>

          {/* Campo de contraseña */}
          <div className="campo-formulario">
            <label htmlFor="password">{obtenerTexto('contraseña')}</label>
            <div className="campo-input">
              <FiLock className="icono-campo" />
              <input
                id="password"
                type={mostrarContraseña ? 'text' : 'password'}
                placeholder={obtenerTexto('contraseña')}
                {...register('password', {
                  required: obtenerTexto('campo_requerido')
                })}
                className={errors.password ? 'error' : ''}
              />
              <button
                type="button"
                className="boton-visibilidad"
                onClick={alternarVisibilidadContraseña}
              >
                {mostrarContraseña ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.password && (
              <span className="mensaje-error">{errors.password.message}</span>
            )}
          </div>

          {/* Mensaje de error general */}
          {errorLogin && (
            <div className="error-general">
              <span>{errorLogin}</span>
            </div>
          )}

          {/* Botón de envío */}
          <button
            type="submit"
            className="boton-enviar"
            disabled={cargando}
          >
            {cargando ? (
              <div className="spinner">
                <div className="spinner-inner"></div>
              </div>
            ) : (
              obtenerTexto('ingresar')
            )}
          </button>
        </form>

        {/* Información adicional */}
        <div className="modal-footer">
          <p className="info-login">
            <strong>Usuarios de prueba:</strong>
          </p>
          <ul className="usuarios-prueba">
            <li><strong>Admin:</strong> admin / toor</li>
            <li><strong>Gerencia:</strong> user / 1234</li>
            <li><strong>Usuario:</strong> operario / 1234</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ModalLogin; 