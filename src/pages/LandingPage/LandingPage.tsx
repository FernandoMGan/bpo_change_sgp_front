// Página principal de landing
// Muestra información pública de la empresa y servicios

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiCheckCircle, 
  FiUsers, 
  FiTrendingUp, 
  FiShield, 
  FiStar,
  FiArrowRight,
  FiPhone,
  FiMail,
  FiMapPin
} from 'react-icons/fi';
import { usarTiendaIdioma } from '../../store/tiendaIdioma';
import './LandingPage.css';

// Componente principal de la página de landing
const LandingPage: React.FC = () => {
  // Obtener datos de la tienda de idioma
  const { obtenerTexto } = usarTiendaIdioma();

  // Función para manejar el scroll suave a secciones
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-page">
      {/* Sección Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-texto">
            <h1 className="hero-titulo">
              {obtenerTexto('titulo_principal')}
            </h1>
            <p className="hero-descripcion">
              {obtenerTexto('descripcion_principal')}
            </p>
            <div className="hero-botones">
              <Link to="/login" className="boton-primario">
                {obtenerTexto('solicitar_presupuesto')}
                <FiArrowRight />
              </Link>
              <button 
                className="boton-secundario"
                onClick={() => scrollToSection('servicios')}
              >
                {obtenerTexto('ver_servicios')}
              </button>
              <Link to="/test-familias" className="boton-primario" style={{ backgroundColor: '#28a745' }}>
                🧪 Test Familias de Insumos
              </Link>
            </div>
          </div>
          <div className="hero-imagen">
            <div className="hero-placeholder">
              <span>🚀</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Servicios */}
      <section id="servicios" className="servicios-section">
        <div className="container">
          <div className="seccion-header">
            <h2>{obtenerTexto('nuestros_servicios')}</h2>
            <p>{obtenerTexto('servicios_descripcion')}</p>
          </div>
          
          <div className="servicios-grid">
            <div className="servicio-card">
              <div className="servicio-icono">
                <FiCheckCircle />
              </div>
              <h3>Gestión de Tareas</h3>
              <p>Sistema completo para la gestión y seguimiento de tareas de mantenimiento</p>
            </div>
            
            <div className="servicio-card">
              <div className="servicio-icono">
                <FiUsers />
              </div>
              <h3>Gestión de Empleados</h3>
              <p>Administración eficiente del personal y asignación de responsabilidades</p>
            </div>
            
            <div className="servicio-card">
              <div className="servicio-icono">
                <FiTrendingUp />
              </div>
              <h3>Reportes y Analytics</h3>
              <p>Análisis detallado del rendimiento y métricas del sistema</p>
            </div>
            
            <div className="servicio-card">
              <div className="servicio-icono">
                <FiShield />
              </div>
              <h3>Seguridad</h3>
              <p>Protección de datos y control de acceso basado en roles</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Presupuestos */}
      <section className="presupuestos-section">
        <div className="container">
          <div className="presupuestos-content">
            <div className="presupuestos-texto">
              <h2>{obtenerTexto('presupuestos_titulo')}</h2>
              <p>{obtenerTexto('presupuestos_descripcion')}</p>
              <ul className="presupuestos-beneficios">
                <li><FiCheckCircle /> Presupuestos detallados y transparentes</li>
                <li><FiCheckCircle /> Respuesta rápida en 24 horas</li>
                <li><FiCheckCircle /> Sin costos ocultos</li>
                <li><FiCheckCircle /> Garantía de satisfacción</li>
              </ul>
              <Link to="/login" className="boton-primario">
                Solicitar Presupuesto
                <FiArrowRight />
              </Link>
            </div>
            <div className="presupuestos-imagen">
              <div className="presupuestos-placeholder">
                <span>💰</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Seguimiento */}
      <section className="seguimiento-section">
        <div className="container">
          <div className="seguimiento-content">
            <div className="seguimiento-imagen">
              <div className="seguimiento-placeholder">
                <span>📊</span>
              </div>
            </div>
            <div className="seguimiento-texto">
              <h2>{obtenerTexto('seguimiento_titulo')}</h2>
              <p>{obtenerTexto('seguimiento_descripcion')}</p>
              <div className="seguimiento-caracteristicas">
                <div className="caracteristica">
                  <FiTrendingUp />
                  <span>Monitoreo en tiempo real</span>
                </div>
                <div className="caracteristica">
                  <FiUsers />
                  <span>Asignación automática</span>
                </div>
                <div className="caracteristica">
                  <FiCheckCircle />
                  <span>Notificaciones instantáneas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Testimonios */}
      <section className="testimonios-section">
        <div className="container">
          <div className="seccion-header">
            <h2>{obtenerTexto('testimonios')}</h2>
            <p>Lo que dicen nuestros clientes</p>
          </div>
          
          <div className="testimonios-grid">
            <div className="testimonio-card">
              <div className="testimonio-estrellas">
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
              </div>
              <p>"Excelente sistema de gestión. Ha mejorado significativamente nuestra eficiencia operativa."</p>
              <div className="testimonio-autor">
                <strong>María González</strong>
                <span>Gerente de Operaciones</span>
              </div>
            </div>
            
            <div className="testimonio-card">
              <div className="testimonio-estrellas">
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
              </div>
              <p>"La interfaz es intuitiva y el soporte técnico es excepcional. Muy recomendado."</p>
              <div className="testimonio-autor">
                <strong>Carlos Rodríguez</strong>
                <span>Director de Mantenimiento</span>
              </div>
            </div>
            
            <div className="testimonio-card">
              <div className="testimonio-estrellas">
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
              </div>
              <p>"Implementamos el sistema hace 6 meses y ya vemos resultados positivos en productividad."</p>
              <div className="testimonio-autor">
                <strong>Ana Martínez</strong>
                <span>Supervisora de Campo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Contacto */}
      <section id="contacto" className="contacto-section">
        <div className="container">
          <div className="seccion-header">
            <h2>{obtenerTexto('contacto_titulo')}</h2>
            <p>{obtenerTexto('contacto_descripcion')}</p>
          </div>
          
          <div className="contacto-content">
            <div className="contacto-info">
              <div className="contacto-item">
                <FiPhone />
                <div>
                  <h4>Teléfono</h4>
                  <p>+54 11 1234-5678</p>
                </div>
              </div>
              
              <div className="contacto-item">
                <FiMail />
                <div>
                  <h4>Email</h4>
                  <p>info@bpochange.com</p>
                </div>
              </div>
              
              <div className="contacto-item">
                <FiMapPin />
                <div>
                  <h4>Dirección</h4>
                  <p>Av. Corrientes 1234, CABA, Argentina</p>
                </div>
              </div>
            </div>
            
            <div className="contacto-formulario">
              <form className="formulario-contacto">
                <div className="form-grupo">
                  <input type="text" placeholder="Nombre completo" required />
                </div>
                <div className="form-grupo">
                  <input type="email" placeholder="Email" required />
                </div>
                <div className="form-grupo">
                  <textarea placeholder="Mensaje" rows={5} required></textarea>
                </div>
                <button type="submit" className="boton-primario">
                  Enviar Mensaje
                  <FiArrowRight />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <h3>Bpo Change</h3>
              <p>Sistema de Gestión Profesional</p>
            </div>
            
            <div className="footer-enlaces">
              <h4>Enlaces</h4>
              <ul>
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/servicios">Servicios</Link></li>
                <li><Link to="/presupuestos">Presupuestos</Link></li>
                <li><Link to="/contacto">Contacto</Link></li>
              </ul>
            </div>
            
            <div className="footer-servicios">
              <h4>Servicios</h4>
              <ul>
                <li>Gestión de Tareas</li>
                <li>Gestión de Empleados</li>
                <li>Reportes y Analytics</li>
                <li>Seguridad</li>
              </ul>
            </div>
            
            <div className="footer-contacto">
              <h4>Contacto</h4>
              <p><FiPhone /> +54 11 1234-5678</p>
              <p><FiMail /> info@bpochange.com</p>
              <p><FiMapPin /> Av. Corrientes 1234, CABA</p>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 Bpo Change. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage; 