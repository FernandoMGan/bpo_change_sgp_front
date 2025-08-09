import React from 'react';
import { FiX } from 'react-icons/fi';
import type { TarjetaDashboard } from '../../types';
import './ModalOpciones.css';

interface ModalOpcionesProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
  tarjeta: TarjetaDashboard | null;
  onSeleccionarGestor?: () => void;
}

const ModalOpciones: React.FC<ModalOpcionesProps> = ({ 
  estaAbierto, 
  cerrarModal, 
  tarjeta, 
  onSeleccionarGestor 
}) => {

  if (!estaAbierto || !tarjeta) return null;

  // Opciones específicas para suscriptores
  const opcionesSuscriptores = [
    { id: 'gestor', titulo: 'Gestor', descripcion: 'Gestionar suscriptores' },
    { id: 'graficas', titulo: 'Gráficas', descripcion: 'Ver gráficas y estadísticas' },
    { id: 'reportes', titulo: 'Reportes', descripcion: 'Generar reportes' },
    { id: 'cancelar', titulo: 'Cancelar', descripcion: 'Cerrar diálogo' }
  ];

  // Opciones generales para otras tarjetas
  const opcionesGenerales = [
    { id: 'ver', titulo: 'Ver detalles', descripcion: 'Ver información detallada' },
    { id: 'editar', titulo: 'Editar', descripcion: 'Modificar información' },
    { id: 'eliminar', titulo: 'Eliminar', descripcion: 'Eliminar elemento' },
    { id: 'exportar', titulo: 'Exportar', descripcion: 'Exportar datos' }
  ];

  // Determinar qué opciones mostrar
  const opciones = tarjeta.titulo === 'Suscriptores' ? opcionesSuscriptores : opcionesGenerales;

  const manejarOpcion = (opcionId: string) => {
    if (tarjeta.titulo === 'Suscriptores') {
      if (opcionId === 'gestor' && onSeleccionarGestor) {
        onSeleccionarGestor();
      }
      // Para 'graficas', 'reportes' y 'cancelar' solo cerrar el modal
      cerrarModal();
    } else {
      // Para otras tarjetas, comportamiento original
      console.log(`Opción seleccionada: ${opcionId} para ${tarjeta.titulo}`);
      cerrarModal();
    }
  };

  return (
    <div className="modal-overlay" onClick={cerrarModal}>
      <div className="modal-opciones" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header BackGroundColorForm">
          <h2>Opciones para {tarjeta.titulo}</h2>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        <div className="modal-contenido">
          <div className="tarjeta-info">
            <div className="tarjeta-resumen">
              <h3>{tarjeta.titulo}</h3>
              <p>Valor: {tarjeta.valor}</p>
              <p>Descripción: {tarjeta.descripcion}</p>
            </div>
          </div>
          
          <div className="opciones-lista">
            {opciones.map((opcion) => (
              <button
                key={opcion.id}
                className="opcion-boton"
                onClick={() => manejarOpcion(opcion.id)}
              >
                <div className="opcion-contenido">
                  <h4>{opcion.titulo}</h4>
                  <p>{opcion.descripcion}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        {/* <div className="modal-footer">
          <button className="cancelar-boton" onClick={cerrarModal}>
            Cancelaree
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default ModalOpciones; 