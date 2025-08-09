import React, { useState, useEffect } from 'react';
import { FiX, FiSearch, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import CategoriaClienteForm from './CategoriaClienteForm';
import type { CategoriaCliente } from '../../../types';
import './CategoriasClienteModal.css';

interface CategoriasClienteModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const CategoriasClienteModal: React.FC<CategoriasClienteModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [categoriasCliente, setCategoriasCliente] = useState<CategoriaCliente[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [categoriaEditando, setCategoriaEditando] = useState<CategoriaCliente | null>(null);

  // Datos de ejemplo basados en la información proporcionada
  const datosEjemplo: CategoriaCliente[] = [
    {
      id: 'A',
      descripcion: 'Grandes cuentas: alto volumen, continuidad y potencial estratégico',
      orden: 1,
      activo: true
    },
    {
      id: 'B',
      descripcion: 'Clientes regulares de buen volumen o histórico intermedio',
      orden: 2,
      activo: true
    },
    {
      id: 'C',
      descripcion: 'Clientes pequeños o de baja frecuencia/volumen',
      orden: 3,
      activo: true
    },
    {
      id: 'D',
      descripcion: 'Clientes potenciales en evaluación o primer contacto',
      orden: 4,
      activo: false
    }
  ];

  // Cargar datos solo una vez al montar el componente
  useEffect(() => {
    setCategoriasCliente(datosEjemplo);
  }, []);

  // Función para filtrar categorías por búsqueda y estado
  const filtrarCategorias = (categorias: CategoriaCliente[], activas: boolean) => {
    return categorias.filter(categoria => {
      const coincideBusqueda = 
        categoria.id.toLowerCase().includes(busqueda.toLowerCase()) ||
        categoria.descripcion.toLowerCase().includes(busqueda.toLowerCase());
      
      return categoria.activo === activas && coincideBusqueda;
    });
  };

  // Categorías activas filtradas ordenadas por orden
  const categoriasActivas = filtrarCategorias(categoriasCliente, true)
    .sort((a, b) => a.orden - b.orden);
  
  // Categorías inactivas filtradas ordenadas por orden
  const categoriasInactivas = filtrarCategorias(categoriasCliente, false)
    .sort((a, b) => a.orden - b.orden);

  // Función para obtener la siguiente letra disponible
  const obtenerSiguienteLetraDisponible = (): string => {
    const letrasDisponibles = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
    const idsUsados = categoriasCliente.map(cat => cat.id);
    return letrasDisponibles.find(letra => !idsUsados.includes(letra)) || 'Z';
  };

  // Funciones CRUD
  const abrirNuevaCategoria = () => {
    setCategoriaEditando(null);
    setMostrarFormulario(true);
  };

  const editarCategoria = (categoria: CategoriaCliente) => {
    setCategoriaEditando(categoria);
    setMostrarFormulario(true);
  };

  const eliminarCategoria = (id: string) => {
    if (window.confirm('¿Está seguro de que desea eliminar esta categoría de cliente?')) {
      setCategoriasCliente(categoriasCliente.filter(cat => cat.id !== id));
      // Limpiar búsqueda para mostrar todos los registros
      setBusqueda('');
    }
  };

  const guardarCategoria = (categoria: CategoriaCliente) => {
    if (categoriaEditando) {
      // Editar categoría existente
      setCategoriasCliente(categoriasCliente.map(cat => 
        cat.id === categoriaEditando.id 
          ? categoria
          : cat
      ));
    } else {
      // Crear nueva categoría - verificar que el ID no esté en uso
      const idExiste = categoriasCliente.some(cat => cat.id === categoria.id);
      if (idExiste) {
        alert('El ID ya está en uso. Por favor, elige otro.');
        return;
      }
      
      const nuevaCategoria: CategoriaCliente = {
        ...categoria
      };
      setCategoriasCliente([...categoriasCliente, nuevaCategoria]);
    }
    setMostrarFormulario(false);
    setCategoriaEditando(null);
    // Limpiar búsqueda para mostrar todos los registros
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setCategoriaEditando(null);
  };

  // Función para renderizar una tabla de categorías
  const renderizarTablaCategorias = (categorias: CategoriaCliente[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="categorias-cliente-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>ID</th>
            <th>Descripción</th>
            <th>Orden</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((categoria) => (
            <tr key={categoria.id}>
              <td>
                <span className="categoria-id-badge">
                  {categoria.id}
                </span>
              </td>
              <td>
                <span className="descripcion-texto" title={categoria.descripcion}>
                  {categoria.descripcion.length > 60 
                    ? `${categoria.descripcion.substring(0, 60)}...` 
                    : categoria.descripcion}
                </span>
              </td>
              <td>
                <span className="orden-badge">
                  {categoria.orden}
                </span>
              </td>
              <td>
                <span 
                  className={`estado-badge ${categoria.activo ? 'activo' : 'inactivo'}`}
                >
                  {categoria.activo ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td>
                <div className="acciones-botones">
                  <button 
                    className="accion-boton editar" 
                    onClick={() => editarCategoria(categoria)}
                    title="Editar categoría de cliente"
                  >
                    <FiEdit />
                  </button>
                  <button 
                    className="accion-boton eliminar" 
                    onClick={() => eliminarCategoria(categoria.id)}
                    title="Eliminar categoría de cliente"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {categorias.length === 0 && (
        <div className="sin-resultados">
          <p>No hay categorías de cliente {titulo.toLowerCase()}</p>
        </div>
      )}
    </div>
  );

  if (!estaAbierto) {
    return null;
  }

  if (mostrarFormulario) {
    return (
      <CategoriaClienteForm
        categoriaCliente={categoriaEditando}
        siguienteIdSugerido={!categoriaEditando ? obtenerSiguienteLetraDisponible() : undefined}
        onGuardar={guardarCategoria}
        onCancelar={cerrarFormulario}
      />
    );
  }

  return (
    <div className="categorias-cliente-container" onClick={cerrarModal}>
      <div className="categorias-cliente-content" onClick={(e) => e.stopPropagation()}>
        {/* Header con título */}
        <div className="categorias-cliente-header">
          <h1 className="BackGroundColorTitules">Gestionar Categorías de Cliente</h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>
        
        {/* Barra de herramientas */}
        <div className="categorias-cliente-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input 
              type="text" 
              placeholder="Buscar categorías de cliente..." 
              value={busqueda} 
              onChange={(e) => setBusqueda(e.target.value)} 
              className="busqueda-input" 
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevaCategoria}>
            <FiPlus />
            Nueva Categoría
          </button>
        </div>

        {/* Botones de filtro */}
        <div className="filtros-container">
          <button 
            className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(false)}
          >
            Activos ({categoriasActivas.length})
          </button>
          <button 
            className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
            onClick={() => setMostrarInactivos(!mostrarInactivos)}
          >
            {mostrarInactivos ? 'Ocultar Inactivos' : 'Mostrar Inactivos'} ({categoriasInactivas.length})
          </button>
        </div>
        
        {/* Contenedor de tablas */}
        <div className="tabla-container">
          {/* Tabla de categorías activas */}
          {renderizarTablaCategorias(categoriasActivas, 'Categorías de Cliente Activas')}
          
          {/* Tabla de categorías inactivas */}
          {mostrarInactivos && categoriasInactivas.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTablaCategorias(categoriasInactivas, 'Categorías de Cliente Inactivas')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoriasClienteModal;
