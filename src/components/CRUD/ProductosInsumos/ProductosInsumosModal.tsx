import React, { useEffect, useState } from 'react';
import { FiEdit, FiPlus, FiSearch, FiTrash2, FiX } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import type { FamiliaInsumo, ProductoInsumo } from '../../../types';
import ProductoInsumoForm from './ProductoInsumoForm';
import './ProductosInsumosModal.css';

interface ProductosInsumosModalProps {
  estaAbierto: boolean;
  cerrarModal: () => void;
}

const ProductosInsumosModal: React.FC<ProductosInsumosModalProps> = ({ estaAbierto, cerrarModal }) => {
  const [productos, setProductos] = useState<ProductoInsumo[]>([]);
  const [familias, setFamilias] = useState<FamiliaInsumo[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [productoEditando, setProductoEditando] = useState<ProductoInsumo | null>(null);
  const [renderKey, setRenderKey] = useState(0);
  const { obtenerTexto } = usarTiendaIdioma();

  // Datos de ejemplo de familias de insumos
  const familiasEjemplo: FamiliaInsumo[] = [
    { "id": "018ff0c3-d5a4-7786-b201-8cd7f117a110", "nombre": "AUTOADHESIVOS", "activo": true },
    { "id": "018ff0c3-d5ad-7b22-892e-83930179bfc1", "nombre": "BARNICES ADHESIVOS", "activo": true },
    { "id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "nombre": "EMPAQUE", "activo": true },
    { "id": "018ff0c3-d5bf-78ae-a2e3-9c6742e6a487", "nombre": "FOILS PARA STAMPING", "activo": true },
    { "id": "018ff0c3-d5c8-7930-a8e3-040eb9ad82ee", "nombre": "LAMINADOS", "activo": true },
    { "id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "nombre": "MATERIALES", "activo": true },
    { "id": "018ff0c3-d5da-7245-be77-7f9ea66ab8ca", "nombre": "PAPELES", "activo": true },
    { "id": "018ff0c3-d5e3-7bc3-87b6-b6234366e33f", "nombre": "PAPELES OBRA S/ADH.", "activo": true },
    { "id": "018ff0c3-d5ec-7213-93e1-5e36adb04034", "nombre": "PAPELES TERMICOS AUTOADHESIVOS", "activo": true },
    { "id": "018ff0c3-d5f5-7e0e-96b9-3fe8d653e0b3", "nombre": "PAPELES TERMICOS SIN ADHESIVO", "activo": true },
    { "id": "018ff0c3-d5fe-7b67-bf8a-c4b8a4435419", "nombre": "PLANCHAS DE IMPRESIÓN", "activo": true },
    { "id": "018ff0c3-d607-74b4-aeb3-ee592ead5286", "nombre": "SINTETICOS", "activo": true },
    { "id": "018ff0c3-d610-7771-97f6-3c7d1b0aab41", "nombre": "SULFITOS", "activo": true },
    { "id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "nombre": "TINTAS", "activo": true },
    { "id": "018ff0c3-d622-71e5-8ed9-546a3da9787b", "nombre": "TINTAS OFFSET PASTA UV", "activo": true }
  ];

  // Datos de ejemplo de productos de insumos
  const productosEjemplo: ProductoInsumo[] = [
    { "id": "01900001-0001-7b00-b001-100001000001", "nombre": "SEGURIDAD", "familia_id": "018ff0c3-d5a4-7786-b201-8cd7f117a110", "activo": true },
    { "id": "01900001-0002-7b00-b001-100001000002", "nombre": "SINTETICOS AUTOADHESIVOS", "familia_id": "018ff0c3-d5a4-7786-b201-8cd7f117a110", "activo": true },
    { "id": "01900001-0003-7b00-b001-100001000003", "nombre": "CAJAS", "familia_id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "activo": true },
    { "id": "01900001-0004-7b00-b001-100001000004", "nombre": "CARTÓN GRIS", "familia_id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "activo": true },
    { "id": "01900001-0005-7b00-b001-100001000005", "nombre": "CARTULINA TAPA P/ TALONARIOS", "familia_id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "activo": true },
    { "id": "01900001-0006-7b00-b001-100001000006", "nombre": "CINTA DE EMPAQUE", "familia_id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "activo": true },
    { "id": "01900001-0007-7b00-b001-100001000007", "nombre": "FILM TERMOCONTRAIBLE", "familia_id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "activo": true },
    { "id": "01900001-0008-7b00-b001-100001000008", "nombre": "PAPEL KRAFT", "familia_id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "activo": true },
    { "id": "01900001-0009-7b00-b001-100001000009", "nombre": "PISOS CORRUGADO", "familia_id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "activo": true },
    { "id": "01900001-0010-7b00-b001-100001000010", "nombre": "STRECH", "familia_id": "018ff0c3-d5b6-7e38-8c5f-c011c7b29865", "activo": true },
    { "id": "01900001-0011-7b00-b001-100001000011", "nombre": "FOILS PARA STAMPING", "familia_id": "018ff0c3-d5bf-78ae-a2e3-9c6742e6a487", "activo": true },
    { "id": "01900001-0012-7b00-b001-100001000012", "nombre": "LAMINADO AUTOADHESIVO", "familia_id": "018ff0c3-d5c8-7930-a8e3-040eb9ad82ee", "activo": true },
    { "id": "01900001-0013-7b00-b001-100001000013", "nombre": "LAMINADO SIN ADHESIVO", "familia_id": "018ff0c3-d5c8-7930-a8e3-040eb9ad82ee", "activo": true },
    { "id": "01900001-0014-7b00-b001-100001000014", "nombre": "ADHESIVO FANAPAR", "familia_id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "activo": true },
    { "id": "01900001-0015-7b00-b001-100001000015", "nombre": "ALCOHOL ISOPROPILICO", "familia_id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "activo": true },
    { "id": "01900001-0016-7b00-b001-100001000016", "nombre": "BOBINAS STRECH", "familia_id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "activo": true },
    { "id": "01900001-0017-7b00-b001-100001000017", "nombre": "CINTA AUTOADHESIVA POLIPROPILENO", "familia_id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "activo": true },
    { "id": "01900001-0018-7b00-b001-100001000018", "nombre": "CINTA BIFAZ", "familia_id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "activo": true },
    { "id": "01900001-0019-7b00-b001-100001000019", "nombre": "COLA SINTETICA", "familia_id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "activo": true },
    { "id": "01900001-0020-7b00-b001-100001000020", "nombre": "GOMA ARABIGA", "familia_id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "activo": true },
    { "id": "01900001-0021-7b00-b001-100001000021", "nombre": "REVELADOR PLANCHAS OFFSET", "familia_id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "activo": true },
    { "id": "01900001-0022-7b00-b001-100001000022", "nombre": "VARIOS", "familia_id": "018ff0c3-d5d1-7abd-8425-d1caa8760c4d", "activo": true },
    { "id": "01900001-0023-7b00-b001-100001000023", "nombre": "NO INFORMA", "familia_id": "018ff0c3-d5da-7245-be77-7f9ea66ab8ca", "activo": true },
    { "id": "01900001-0024-7b00-b001-100001000024", "nombre": "ILUSTRACION", "familia_id": "018ff0c3-d5da-7245-be77-7f9ea66ab8ca", "activo": true },
    { "id": "01900001-0025-7b00-b001-100001000025", "nombre": "TERMICO", "familia_id": "018ff0c3-d5da-7245-be77-7f9ea66ab8ca", "activo": true },
    { "id": "01900001-0026-7b00-b001-100001000026", "nombre": "PAPEL TERMICO AUTOADHESIVO", "familia_id": "018ff0c3-d5ec-7213-93e1-5e36adb04034", "activo": true },
    { "id": "01900001-0027-7b00-b001-100001000027", "nombre": "TERMICO", "familia_id": "018ff0c3-d5f5-7e0e-96b9-3fe8d653e0b3", "activo": true },
    { "id": "01900001-0028-7b00-b001-100001000028", "nombre": "PLANCHA POLIMERO FLEXO", "familia_id": "018ff0c3-d5fe-7b67-bf8a-c4b8a4435419", "activo": true },
    { "id": "01900001-0029-7b00-b001-100001000029", "nombre": "SINTETICOS PAPELES", "familia_id": "018ff0c3-d607-74b4-aeb3-ee592ead5286", "activo": true },
    { "id": "01900001-0030-7b00-b001-100001000030", "nombre": "ADITIVOS FLEXO UV", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true },
    { "id": "01900001-0031-7b00-b001-100001000031", "nombre": "ADITIVOS FLEXO AGUA", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true },
    { "id": "01900001-0032-7b00-b001-100001000032", "nombre": "BARNICES ADHESIVOS", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true },
    { "id": "01900001-0033-7b00-b001-100001000033", "nombre": "BARNICES FLEXO UV", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true },
    { "id": "01900001-0034-7b00-b001-100001000034", "nombre": "BARNICES FLEXO AGUA", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true },
    { "id": "01900001-0035-7b00-b001-100001000035", "nombre": "BARNICES OFFSET", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true },
    { "id": "01900001-0036-7b00-b001-100001000036", "nombre": "TINTAS COMUNES FLEXO AGUA", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true },
    { "id": "01900001-0037-7b00-b001-100001000037", "nombre": "TINTAS COMUNES FLEXO UV", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true },
    { "id": "01900001-0038-7b00-b001-100001000038", "nombre": "TINTAS OFFSET PASTA UV", "familia_id": "018ff0c3-d622-71e5-8ed9-546a3da9787b", "activo": true },
    { "id": "01900001-0039-7b00-b001-100001000039", "nombre": "TINTAS OFFSET PASTA", "familia_id": "018ff0c3-d622-71e5-8ed9-546a3da9787b", "activo": true },
    { "id": "01900001-0040-7b00-b001-100001000040", "nombre": "TINTAS SEGURIDAD FLEXO AGUA", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true },
    { "id": "01900001-0041-7b00-b001-100001000041", "nombre": "TINTAS SEGURIDAD FLEXO UV", "familia_id": "018ff0c3-d619-78c3-8ba7-28e1d7665fe6", "activo": true }
  ];

  useEffect(() => {
    setFamilias(familiasEjemplo);
    setProductos(productosEjemplo);
  }, []);

  // Función para obtener el nombre de la familia por ID
  const obtenerNombreFamilia = (familiaId: string): string => {
    const familia = familias.find(f => f.id === familiaId);
    return familia ? familia.nombre : 'Familia no encontrada';
  };

  const filtrarProductos = (lista: ProductoInsumo[], activos: boolean) => {
    const resultado = lista.filter((p) => {
      const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                               obtenerNombreFamilia(p.familia_id).toLowerCase().includes(busqueda.toLowerCase());
      return p.activo === activos && coincideBusqueda;
    });
    
    return resultado;
  };

  const productosActivos = filtrarProductos(productos, true);
  const productosInactivos = filtrarProductos(productos, false);

  const abrirNuevoProducto = () => {
    setProductoEditando(null);
    setMostrarFormulario(true);
  };

  const editarProducto = (producto: ProductoInsumo) => {
    setProductoEditando(producto);
    setMostrarFormulario(true);
  };

  const eliminarProducto = (id: string) => {
    if (confirm(obtenerTexto('confirmar_eliminar') || '¿Está seguro de que desea eliminar este producto?')) {
      setProductos(prevProductos => prevProductos.filter((p) => p.id !== id));
      setBusqueda('');
      setRenderKey(prev => prev + 1);
    }
  };

  const guardarProducto = (productoData: ProductoInsumo) => {
    if (productoEditando) {
      // Editando producto existente
      setProductos(prevProductos => prevProductos.map((p) => 
        p.id === productoEditando.id ? { ...productoData } : p
      ));
    } else {
      // Agregando nuevo producto
      setProductos(prevProductos => [...prevProductos, { ...productoData }]);
    }
    
    setRenderKey(prev => prev + 1);
    cerrarFormulario();
    setBusqueda('');
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setProductoEditando(null);
  };

  const renderizarTabla = (items: ProductoInsumo[], titulo: string) => (
    <div className="tabla-seccion">
      <h3 className="tabla-titulo BackGroundColorTitules">{titulo}</h3>
      <table className="productos-insumos-tabla">
        <thead className="BackGroundColorTablasCabecera">
          <tr>
            <th>ID</th>
            <th>{obtenerTexto('familia') || 'Familia'}</th>
            <th>{obtenerTexto('nombre') || 'Nombre'}</th>
            <th>{obtenerTexto('acciones') || 'Acciones'}</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={4} className="sin-resultados">
                {obtenerTexto('sin_productos_insumos') || 'Sin productos de insumos'}
              </td>
            </tr>
          ) : (
            items.map((p) => (
              <tr key={p.id}>
                <td className="id-cell">
                  <span className="id-text" title={p.id}>{p.id.substring(0, 8)}...</span>
                </td>
                <td>{obtenerNombreFamilia(p.familia_id)}</td>
                <td>{p.nombre}</td>
                <td>
                  <div className="acciones-botones">
                    <button className="accion-boton editar" onClick={() => editarProducto(p)}>
                      <FiEdit />
                    </button>
                    <button className="accion-boton eliminar" onClick={() => eliminarProducto(p.id)}>
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  if (!estaAbierto) return null;

  if (mostrarFormulario) {
    return (
      <ProductoInsumoForm
        producto={productoEditando || undefined}
        familias={familias}
        onSave={guardarProducto}
        onCancel={cerrarFormulario}
      />
    );
  }

  return (
    <div className="productos-insumos-container" onClick={cerrarModal} key={renderKey}>
      <div className="productos-insumos-content" onClick={(e) => e.stopPropagation()}>
        <div className="productos-insumos-header">
          <h1 className="BackGroundColorTitules">
            {obtenerTexto('gestionar_productos_insumos') || 'Gestionar Productos de Insumos'}
          </h1>
          <button className="cerrar-boton" onClick={cerrarModal}>
            <FiX />
          </button>
        </div>

        <div className="productos-insumos-herramientas">
          <div className="busqueda-container">
            <FiSearch className="busqueda-icono" />
            <input
              type="text"
              placeholder={obtenerTexto('buscar_productos_insumos') || 'Buscar productos de insumos...'}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="busqueda-input"
            />
          </div>
          <button className="nuevo-boton" onClick={abrirNuevoProducto}>
            <FiPlus />
            {obtenerTexto('nuevo_producto_insumo') || 'Nuevo Producto de Insumo'}
          </button>
        </div>

        <div className="filtros-container">
          <button className={`filtro-boton ${!mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(false)}>
            {obtenerTexto('activo') || 'Activos'} ({productosActivos.length})
          </button>
          <button className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`} onClick={() => setMostrarInactivos(!mostrarInactivos)}>
            {mostrarInactivos ? obtenerTexto('ocultar_inactivos') || 'Ocultar Inactivos' : obtenerTexto('mostrar_inactivos') || 'Mostrar Inactivos'} ({productosInactivos.length})
          </button>
        </div>

        <div className="tabla-container">
          {renderizarTabla(productosActivos, obtenerTexto('productos_insumos_activos') || 'Productos de Insumos Activos')}
          {mostrarInactivos && productosInactivos.length > 0 && (
            <div className="tabla-inactivos">
              {renderizarTabla(productosInactivos, obtenerTexto('productos_insumos_inactivos') || 'Productos de Insumos Inactivos')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductosInsumosModal;
