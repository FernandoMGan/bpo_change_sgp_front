import React, { useState, useEffect } from 'react';
import { FiSearch, FiPlus } from 'react-icons/fi';
import { usarTiendaIdioma } from '../../../store/tiendaIdioma';
import TipoInsumoForm from './TipoInsumoForm';
import type { TipoInsumo, FamiliaInsumo, ProductoInsumo } from '../../../types';
import './TiposInsumosModal.css';

interface TiposInsumosModalProps {
  isOpen: boolean;
  onClose: () => void;
  familias: FamiliaInsumo[];
  productos: ProductoInsumo[];
}

const TiposInsumosModal: React.FC<TiposInsumosModalProps> = ({
  isOpen,
  onClose,
  familias,
  productos
}) => {
  const { obtenerTexto } = usarTiendaIdioma();
  const [tiposInsumo, setTiposInsumo] = useState<TipoInsumo[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTipoInsumo, setEditingTipoInsumo] = useState<TipoInsumo | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFamilia, setFilterFamilia] = useState('');
  const [filterProducto, setFilterProducto] = useState('');
  const [mostrarInactivos, setMostrarInactivos] = useState(false);

  // Datos de ejemplo proporcionados
  useEffect(() => {
    const datosEjemplo: TipoInsumo[] = [
      // AUTOADHESIVOS
      {
        id: "01920001-0001-7b00-b201-200001000001",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "ENOLOGICOS",
        activo: true
      },
      {
        id: "01920001-0002-7b00-b201-200001000002",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "ESPECIALES",
        activo: true
      },
      {
        id: "01920001-0003-7b00-b201-200001000003",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "ILUSTRACION",
        activo: true
      },
      {
        id: "01920001-0004-7b00-b201-200001000004",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "ILUSTRACOTE",
        activo: true
      },
      {
        id: "01920001-0005-7b00-b201-200001000005",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "PAPEL OBRA BLANCO",
        activo: true
      },
      {
        id: "01920001-0006-7b00-b201-200001000006",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "PAPEL OBRA METALIZADO",
        activo: true
      },
      {
        id: "01920001-0007-7b00-b201-200001000007",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "PAPEL TERMICO",
        activo: true
      },
      {
        id: "01920001-0008-7b00-b201-200001000008",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "SEGURIDAD",
        activo: true
      },
      {
        id: "01920001-0009-7b00-b201-200001000009",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "POLIPROPILENO VOID",
        activo: true
      },
      {
        id: "01920001-0010-7b00-b201-200001000010",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0002-7b00-b001-100001000002",
        nombre: "POLIESTIRENO BLANCO",
        activo: true
      },
      {
        id: "01920001-0011-7b00-b201-200001000011",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0002-7b00-b001-100001000002",
        nombre: "POLIETILENO BLANCO",
        activo: true
      },
      {
        id: "01920001-0012-7b00-b201-200001000012",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0002-7b00-b001-100001000002",
        nombre: "POLIPROPILENO TRANSPARENTE",
        activo: true
      },
      {
        id: "01920001-0013-7b00-b201-200001000013",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0002-7b00-b001-100001000002",
        nombre: "POLIPROPILENO BLANCO",
        activo: true
      },
      {
        id: "01920001-0014-7b00-b201-200001000014",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0002-7b00-b001-100001000002",
        nombre: "POLIPROPILENO METALIZADO",
        activo: true
      },
      {
        id: "01920001-0015-7b00-b201-200001000015",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0002-7b00-b001-100001000002",
        nombre: "POLIPROPILENO TRANSPARENTE",
        activo: true
      },
      {
        id: "01920001-0016-7b00-b201-200001000016",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0002-7b00-b001-100001000002",
        nombre: "PVC",
        activo: true
      },
      // EMPAQUE
      {
        id: "01920001-0017-7b00-b201-200001000017",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0003-7b00-b001-100001000003",
        nombre: "CAJA ALETAS 265x245x135 90 LIBRAS",
        activo: true
      },
      {
        id: "01920001-0018-7b00-b201-200001000018",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0003-7b00-b001-100001000003",
        nombre: "CAJA ALETAS 300x265x135 90 LIBRAS",
        activo: true
      },
      {
        id: "01920001-0019-7b00-b201-200001000019",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0003-7b00-b001-100001000003",
        nombre: "CAJA ALETAS 395x245x135 90 LIBRAS",
        activo: true
      },
      {
        id: "01920001-0020-7b00-b201-200001000020",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0003-7b00-b001-100001000003",
        nombre: "CAJA ALETAS 395x245x135 90 LIBRAS",
        activo: true
      },
      {
        id: "01920001-0021-7b00-b201-200001000021",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0003-7b00-b001-100001000003",
        nombre: "CAJA TELESCOPICA 5 RESMAS 360x220x220 120 L",
        activo: true
      },
      {
        id: "01920001-0022-7b00-b201-200001000022",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0004-7b00-b001-100001000004",
        nombre: "CARTON GRIS",
        activo: true
      },
      {
        id: "01920001-0023-7b00-b201-200001000023",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0006-7b00-b001-100001000006",
        nombre: "CINTA AUTOADHESIVA POLIPROPILENO",
        activo: true
      },
      {
        id: "01920001-0024-7b00-b201-200001000024",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0007-7b00-b001-100001000007",
        nombre: "ROLLO FILM TERMOCONTRAIBLE",
        activo: true
      },
      {
        id: "01920001-0025-7b00-b201-200001000025",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0008-7b00-b001-100001000008",
        nombre: "PAPEL KRAFT",
        activo: true
      },
      {
        id: "01920001-0026-7b00-b201-200001000026",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0010-7b00-b001-100001000010",
        nombre: "BOBINA FILM STRECH",
        activo: true
      },
      // FOILS PARA STAMPING
      {
        id: "01920001-0027-7b00-b201-200001000027",
        familia_id: "018ff0c3-d5bf-78ae-a2e3-9c6742e6a487",
        producto_id: "01900001-0011-7b00-b001-100001000011",
        nombre: "FOILS PARA STAMPING BRILLANTES",
        activo: true
      },
      {
        id: "01920001-0028-7b00-b201-200001000028",
        familia_id: "018ff0c3-d5bf-78ae-a2e3-9c6742e6a487",
        producto_id: "01900001-0011-7b00-b001-100001000011",
        nombre: "FOILS PARA STAMPING MATE",
        activo: true
      },
      // LAMINADOS
      {
        id: "01920001-0029-7b00-b201-200001000029",
        familia_id: "018ff0c3-d5c8-7930-a8e3-040eb9ad82ee",
        producto_id: "01900001-0012-7b00-b001-100001000012",
        nombre: "POLIPROPILENO/ LAMINAR AUTOADHESIVO",
        activo: true
      },
      {
        id: "01920001-0030-7b00-b201-200001000030",
        familia_id: "018ff0c3-d5c8-7930-a8e3-040eb9ad82ee",
        producto_id: "01900001-0013-7b00-b001-100001000013",
        nombre: "POLIPROPILENO/ LAMINAR SIN ADHESIVO",
        activo: true
      },
      // MATERIALES
      {
        id: "01920001-0031-7b00-b201-200001000031",
        familia_id: "018ff0c3-d5d1-7abd-8425-d1caa8760c4d",
        producto_id: "01900001-0018-7b00-b001-100001000018",
        nombre: "CINTA BIFAZ",
        activo: true
      },
      {
        id: "01920001-0032-7b00-b201-200001000032",
        familia_id: "018ff0c3-d5d1-7abd-8425-d1caa8760c4d",
        producto_id: "01900001-0022-7b00-b001-100001000022",
        nombre: "VARIOS",
        activo: true
      },
      // NO INFORMA
      {
        id: "01920001-0033-7b00-b201-200001000033",
        familia_id: "018ff0c3-d5da-7245-be77-7f9ea66ab8ca",
        producto_id: "01900001-0023-7b00-b001-100001000023",
        nombre: "NO INFORMA",
        activo: true
      },
      // PAPELES
      {
        id: "01920001-0034-7b00-b201-200001000034",
        familia_id: "018ff0c3-d5da-7245-be77-7f9ea66ab8ca",
        producto_id: "01900001-0024-7b00-b001-100001000024",
        nombre: "PAPEL ILUSTRACION",
        activo: true
      },
      {
        id: "01920001-0035-7b00-b201-200001000035",
        familia_id: "018ff0c3-d5da-7245-be77-7f9ea66ab8ca",
        producto_id: "01900001-0025-7b00-b001-100001000025",
        nombre: "PAPEL TERMICO",
        activo: true
      },
      // PAPELES TERMICOS AUTOADHESIVOS
      {
        id: "01920001-0036-7b00-b201-200001000036",
        familia_id: "018ff0c3-d5ec-7213-93e1-5e36adb04034",
        producto_id: "01900001-0026-7b00-b001-100001000026",
        nombre: "PAPEL TERMICO",
        activo: true
      },
      // PAPELES TERMICOS SIN ADHESIVO
      {
        id: "01920001-0037-7b00-b201-200001000037",
        familia_id: "018ff0c3-d5f5-7e0e-96b9-3fe8d653e0b3",
        producto_id: "01900001-0027-7b00-b001-100001000027",
        nombre: "PAPEL TERMICO",
        activo: true
      },
      // PLANCHAS DE IMPRESIÓN
      {
        id: "01920001-0038-7b00-b201-200001000038",
        familia_id: "018ff0c3-d5fe-7b67-bf8a-c4b8a4435419",
        producto_id: "01900001-0028-7b00-b001-100001000028",
        nombre: "PLANCHA DE POLIMERO 1,14 MM",
        activo: true
      },
      // SINTETICOS
      {
        id: "01920001-0039-7b00-b201-200001000039",
        familia_id: "018ff0c3-d607-74b4-aeb3-ee592ead5286",
        producto_id: "01900001-0029-7b00-b001-100001000029",
        nombre: "TYVEC",
        activo: true
      },
      // TINTAS
      {
        id: "01920001-0040-7b00-b201-200001000040",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0030-7b00-b001-100001000030",
        nombre: "CATALIZADOR FLEXO AGUA",
        activo: true
      },
      {
        id: "01920001-0041-7b00-b201-200001000041",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0030-7b00-b001-100001000030",
        nombre: "REDUCTOR FLEXO AGUA",
        activo: true
      },
      {
        id: "01920001-0042-7b00-b201-200001000042",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0030-7b00-b001-100001000030",
        nombre: "AGENTE NIVELANTE FLEXO UV",
        activo: true
      },
      {
        id: "01920001-0043-7b00-b201-200001000043",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0030-7b00-b001-100001000030",
        nombre: "DILUYENTE FLEXO UV",
        activo: true
      },
      {
        id: "01920001-0044-7b00-b201-200001000044",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0030-7b00-b001-100001000030",
        nombre: "FOTOINICIADOR FLEXO UV",
        activo: true
      },
      {
        id: "01920001-0045-7b00-b201-200001000045",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0030-7b00-b001-100001000030",
        nombre: "PROMOTOR DE ADHESION",
        activo: true
      },
      {
        id: "01920001-0046-7b00-b201-200001000046",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0030-7b00-b001-100001000030",
        nombre: "REDUCTOR FLEXO UV",
        activo: true
      },
      {
        id: "01920001-0047-7b00-b201-200001000047",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0032-7b00-b001-100001000032",
        nombre: "ADHESIVO FLEXO UV/P LAMINACION",
        activo: true
      },
      {
        id: "01920001-0048-7b00-b201-200001000048",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0032-7b00-b001-100001000032",
        nombre: "ADHESIVO SOBRELAMINACION FLEXO UV",
        activo: true
      },
      {
        id: "01920001-0049-7b00-b201-200001000049",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0034-7b00-b001-100001000034",
        nombre: "BARNIZ FLEXO AGUA",
        activo: true
      },
      {
        id: "01920001-0050-7b00-b201-200001000050",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0037-7b00-b001-100001000037",
        nombre: "TINTA FLEXO UV COLOR PANTONE BASICO",
        activo: true
      },
      {
        id: "01920001-0051-7b00-b201-200001000051",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0036-7b00-b001-100001000036",
        nombre: "TINTA FLEXO AGUA COLOR PANTONE BASICO",
        activo: true
      },
      {
        id: "01920001-0052-7b00-b201-200001000052",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0037-7b00-b001-100001000037",
        nombre: "TINTA FLEXO UV COLOR PANTONE PREPARADO",
        activo: true
      },
      {
        id: "01920001-0053-7b00-b201-200001000053",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0036-7b00-b001-100001000036",
        nombre: "TINTA FLEXO AGUA COLOR PANTONE PREPARADO",
        activo: true
      },
      {
        id: "01920001-0054-7b00-b201-200001000054",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0037-7b00-b001-100001000037",
        nombre: "TINTAS COMUNES FLEXO UV",
        activo: true
      },
      {
        id: "01920001-0055-7b00-b201-200001000055",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0036-7b00-b001-100001000036",
        nombre: "TINTAS COMUNES FLEXO AGUA",
        activo: true
      },
      {
        id: "01920001-0056-7b00-b201-200001000056",
        familia_id: "018ff0c3-d622-71e5-8ed9-546a3da9787b",
        producto_id: "01900001-0038-7b00-b001-100001000038",
        nombre: "TINTAS OFFSET PASTA UV",
        activo: true
      },
      {
        id: "01920001-0057-7b00-b201-200001000057",
        familia_id: "018ff0c3-d622-71e5-8ed9-546a3da9787b",
        producto_id: "01900001-0039-7b00-b001-100001000039",
        nombre: "TINTAS COMUNES OFFSET PASTA UV",
        activo: true
      },
      {
        id: "01920001-0058-7b00-b201-200001000058",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0040-7b00-b001-100001000040",
        nombre: "TINTAS SEGURIDAD FLEXO UV",
        activo: true
      },
      {
        id: "01920001-0059-7b00-b201-200001000059",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0040-7b00-b001-100001000040",
        nombre: "TINTA FLEXO UV VISIBLE A LA LUZ ULTRAVIOLETA",
        activo: true
      },
      // Tipos inactivos para probar el toggle
      {
        id: "01920001-0060-7b00-b201-200001000060",
        familia_id: "018ff0c3-d5a4-7786-b201-8cd7f117a110",
        producto_id: "01900001-0001-7b00-b001-100001000001",
        nombre: "PAPEL OBRA ANTIGUO (INACTIVO)",
        activo: false
      },
      {
        id: "01920001-0061-7b00-b201-200001000061",
        familia_id: "018ff0c3-d5b6-7e38-8c5f-c011c7b29865",
        producto_id: "01900001-0003-7b00-b001-100001000003",
        nombre: "CAJA OBSOLETA (INACTIVO)",
        activo: false
      },
      {
        id: "01920001-0062-7b00-b201-200001000062",
        familia_id: "018ff0c3-d619-78c3-8ba7-28e1d7665fe6",
        producto_id: "01900001-0036-7b00-b001-100001000036",
        nombre: "TINTA DESCONTINUADA (INACTIVO)",
        activo: false
      }
    ];
    setTiposInsumo(datosEjemplo);
  }, []);

  if (!isOpen) return null;

  const handleSave = (tipoInsumo: TipoInsumo) => {
    if (editingTipoInsumo) {
      setTiposInsumo(prev => prev.map(item => 
        item.id === tipoInsumo.id ? tipoInsumo : item
      ));
    } else {
      setTiposInsumo(prev => [...prev, tipoInsumo]);
    }
    setShowForm(false);
    setEditingTipoInsumo(null);
  };

  const handleEdit = (tipoInsumo: TipoInsumo) => {
    setEditingTipoInsumo(tipoInsumo);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(obtenerTexto('confirmar_eliminacion') || '¿Está seguro de que desea eliminar este tipo de insumo?')) {
      setTiposInsumo(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleToggleActive = (id: string) => {
    setTiposInsumo(prev => prev.map(item => 
      item.id === id ? { ...item, activo: !item.activo } : item
    ));
  };

  // Función para verificar si un tipo cumple con los filtros básicos
  const cumpleFiltrosBasicos = (tipo: TipoInsumo) => {
    const matchesSearch = tipo.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFamilia = !filterFamilia || tipo.familia_id === filterFamilia;
    const matchesProducto = !filterProducto || tipo.producto_id === filterProducto;
    return matchesSearch && matchesFamilia && matchesProducto;
  };

  // Separar tipos activos e inactivos que cumplan con los filtros
  const tiposActivos = tiposInsumo.filter(t => t.activo).filter(cumpleFiltrosBasicos);
  const tiposInactivos = tiposInsumo.filter(t => !t.activo).filter(cumpleFiltrosBasicos);

  const getFamiliaNombre = (familiaId: string) => {
    const familia = familias.find(f => f.id === familiaId);
    return familia ? familia.nombre : 'N/A';
  };

  const getProductoNombre = (productoId: string) => {
    const producto = productos.find(p => p.id === productoId);
    return producto ? producto.nombre : 'N/A';
  };

  return (
    <div className="tipos-insumos-modal-overlay">
      <div className="tipos-insumos-modal-container">
        <div className="tipos-insumos-modal-header BackGroundColorForm">
          <h2>{obtenerTexto('tipos_insumo') || 'Tipos de Insumo'}</h2>
          <button 
            type="button" 
            className="cerrar-modal-boton"
            onClick={onClose}
            aria-label={obtenerTexto('cerrar') || 'Cerrar modal'}
          >
            ×
          </button>
        </div>

        <div className="tipos-insumos-modal-content">
          {/* Barra de herramientas con buscador y botón nuevo */}
          <div className="tipos-insumos-herramientas">
            <div className="busqueda-container">
              <FiSearch className="busqueda-icono" />
              <input
                type="text"
                placeholder={obtenerTexto('buscar_tipo_insumo') || 'Buscar tipos de insumo...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="busqueda-input"
              />
            </div>
            <button 
              type="button" 
              className="nuevo-boton"
              onClick={() => setShowForm(true)}
            >
              <FiPlus />
              {obtenerTexto('nuevo_tipo_insumo') || 'Nuevo Tipo de Insumo'}
            </button>
          </div>

          {/* Filtros adicionales */}
          <div className="filtros-section">
            <div className="filtros-row">
              <div className="filtro-grupo">
                <label>{obtenerTexto('familia') || 'Familia'}</label>
                <select
                  value={filterFamilia}
                  onChange={(e) => setFilterFamilia(e.target.value)}
                >
                  <option value="">{obtenerTexto('todas_familias') || 'Todas las familias'}</option>
                  {familias.filter(f => f.activo).map(familia => (
                    <option key={familia.id} value={familia.id}>
                      {familia.nombre}
                    </option>
                  ))}
                </select>
              </div>
              <div className="filtro-grupo">
                <label>{obtenerTexto('producto') || 'Producto'}</label>
                <select
                  value={filterProducto}
                  onChange={(e) => setFilterProducto(e.target.value)}
                >
                  <option value="">{obtenerTexto('todos_productos') || 'Todos los productos'}</option>
                  {productos.filter(p => p.activo).map(producto => (
                    <option key={producto.id} value={producto.id}>
                      {producto.nombre}
                    </option>
                  ))}
                </select>
              </div>
              <button 
                className={`filtro-boton ${mostrarInactivos ? 'activo' : ''}`}
                onClick={() => setMostrarInactivos((prev) => !prev)}
              >
                {mostrarInactivos ? obtenerTexto('ocultar_inactivos') : obtenerTexto('mostrar_inactivos')} ({tiposInactivos.length})
              </button>
            </div>
          </div>

          <div className="tabla-container">
            <div className="tabla-seccion">
              <h3 className="tabla-titulo BackGroundColorTitules">{obtenerTexto('tipos_insumo') || 'Tipos de Insumo'} ({tiposActivos.length})</h3>
              <table className="tipos-insumos-tabla">
                <thead>
                  <tr>
                    <th>{obtenerTexto('nombre') || 'Nombre'}</th>
                    <th>{obtenerTexto('familia') || 'Familia'}</th>
                    <th>{obtenerTexto('producto') || 'Producto'}</th>
                    <th>{obtenerTexto('estado') || 'Estado'}</th>
                    <th>{obtenerTexto('acciones') || 'Acciones'}</th>
                  </tr>
                </thead>
                <tbody>
                  {tiposActivos.map(tipo => (
                    <tr key={tipo.id}>
                      <td>{tipo.nombre}</td>
                      <td>{getFamiliaNombre(tipo.familia_id)}</td>
                      <td>{getProductoNombre(tipo.producto_id)}</td>
                      <td>
                        <span className="estado-badge activo">
                          {obtenerTexto('activo') || 'Activo'}
                        </span>
                      </td>
                      <td className="acciones-celda">
                        <button
                          type="button"
                          className="editar-boton"
                          onClick={() => handleEdit(tipo)}
                          title={obtenerTexto('editar') || 'Editar'}
                        >
                          ✏️
                        </button>
                        <button
                          type="button"
                          className="toggle-activo-boton"
                          onClick={() => handleToggleActive(tipo.id)}
                          title={obtenerTexto('desactivar') || 'Desactivar'}
                        >
                          🔒
                        </button>
                        <button
                          type="button"
                          className="eliminar-boton"
                          onClick={() => handleDelete(tipo.id)}
                          title={obtenerTexto('eliminar') || 'Eliminar'}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {mostrarInactivos && (
              <div className="tabla-seccion">
                <h3 className="tabla-titulo BackGroundColorTitules">{obtenerTexto('tipos_insumo_inactivos') || 'Tipos de Insumo Inactivos'} ({tiposInactivos.length})</h3>
                <table className="tipos-insumos-tabla">
                  <thead>
                    <tr>
                      <th>{obtenerTexto('nombre') || 'Nombre'}</th>
                      <th>{obtenerTexto('familia') || 'Familia'}</th>
                      <th>{obtenerTexto('producto') || 'Producto'}</th>
                      <th>{obtenerTexto('estado') || 'Estado'}</th>
                      <th>{obtenerTexto('acciones') || 'Acciones'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tiposInactivos.map(tipo => (
                      <tr key={tipo.id} className="inactivo">
                        <td>{tipo.nombre}</td>
                        <td>{getFamiliaNombre(tipo.familia_id)}</td>
                        <td>{getProductoNombre(tipo.producto_id)}</td>
                        <td>
                          <span className="estado-badge inactivo">
                            {obtenerTexto('inactivo') || 'Inactivo'}
                          </span>
                        </td>
                        <td className="acciones-celda">
                          <button
                            type="button"
                            className="editar-boton"
                            onClick={() => handleEdit(tipo)}
                            title={obtenerTexto('editar') || 'Editar'}
                          >
                            ✏️
                          </button>
                          <button
                            type="button"
                            className="toggle-activo-boton"
                            onClick={() => handleToggleActive(tipo.id)}
                            title={obtenerTexto('activar') || 'Activar'}
                          >
                            🔓
                          </button>
                          <button
                            type="button"
                            className="eliminar-boton"
                            onClick={() => handleDelete(tipo.id)}
                            title={obtenerTexto('eliminar') || 'Eliminar'}
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {showForm && (
          <TipoInsumoForm
            tipoInsumo={editingTipoInsumo || undefined}
            familias={familias}
            productos={productos}
            onSave={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditingTipoInsumo(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default TiposInsumosModal;
