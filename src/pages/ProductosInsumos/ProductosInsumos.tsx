import React, { useState } from 'react';
import ProductosInsumosModal from '../../components/CRUD/ProductosInsumos/ProductosInsumosModal';
import './ProductosInsumos.css';

const ProductosInsumos: React.FC = () => {
  const [modalAbierto, setModalAbierto] = useState(true);

  const cerrarModal = () => {
    setModalAbierto(false);
    // Redirigir al dashboard cuando se cierre el modal
    window.history.back();
  };

  return (
    <div className="productos-insumos-page">
      <ProductosInsumosModal
        estaAbierto={modalAbierto}
        cerrarModal={cerrarModal}
      />
    </div>
  );
};

export default ProductosInsumos;
