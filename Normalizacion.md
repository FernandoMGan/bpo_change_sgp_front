### Foundation de Normalización UI (Forms, Listados y Tablas)

#### Objetivo
Unificar estructura, estilos y patrones de interacción en todos los formularios y listados de la app para garantizar consistencia visual y de UX, facilitar el mantenimiento y acelerar el desarrollo de nuevas pantallas.

---

### 1) Variables de Sistema y Utilidades

- Parámetros globales (definidos en `src/config/parametrosSistema.ts`, inyectados en `src/main.tsx`):
  - `BackGroundColorForm` → header de formularios (`.modal-header`)
  - `BackGroundColorTitules` → headers de secciones/títulos y headers de listados
  - `BackGroundColorTablasCabecera` → cabecera de tablas (`thead`)

- Utilidades CSS globales (en `src/index.css`):
  - `.BackGroundColorForm`
  - `.BackGroundColorTitules`
  - `.BackGroundColorTablasCabecera`

---

### 2) Formularios Modales

Contenedor del modal (por tipo):
- `.empleado-form-modal`, `.distrito-form-modal`, `.empresa-form-modal`, `.tarea-form-modal`, `.tipo-cliente-form-modal`, `.categoria-cliente-form-modal`, `.condicion-pago-form-modal`, `.estado-cliente-form-modal`, `.estado-proveedor-form-modal`, `.suscriptor-form-modal`
- Fondo siempre blanco, bordes redondeados, sombra y scroll vertical controlado.

Header del modal:
- Clase: `.modal-header BackGroundColorForm`
- Color de texto: blanco, y botón de cierre alineado a la derecha.

Layout interno del formulario (en `src/components/CRUD/shared/ModalStyles.css`):
- `form` con clase específica: `.formulario-<entidad>`
- Padding interno: `20px`
- Filas de campos: `.form-row` con grid de dos columnas (desktop) y una columna (mobile)
- Grupos de campos: `.form-group` (display column)

---

### 3) Controles Normalizados

Inputs (text, email, number, tel, date) y Textareas:

```
width: 100%;
box-sizing: border-box;
padding: 12px;
border: 2px solid #e1e5e9;
border-radius: 6px;
font-size: 14px;
transition: border-color 0.3s ease;
background: #f8f9fa;

Focus:
border-color: #007bff;
background: #ffffff;
```

Selects:

```
width: 100%;
box-sizing: border-box;
padding: 12px;
border: 2px solid #e1e5e9;
border-radius: 6px;
font-size: 14px;
background: #f8f9fa;
transition: border-color 0.3s ease;

Focus: mismo estilo que inputs
```

Checkboxes:
- Wrapper: `.checkbox-group`
- Label: `.checkbox-label` (alineado, con gap y cursor pointer)
- Estado por defecto para “Activo / Es Estado Final”: `checked` (true) salvo especificación contraria.

Mensajes de error:
- Clase: `.error-mensaje` (rojo, 12px, margen superior 4px, semi-bold)
- Campo con error: clase `error` en el input/select/textarea → borde rojo y fondo suave.

Acciones (botones):
- Contenedor: `.form-actions` con borde superior y spacing
- Botón primario `.btn-primary`: azul, hover azul oscuro con leve elevación
- Botón secundario `.btn-secondary`: gris, hover gris oscuro con leve elevación

---

### 4) Listados y Tablas

Headers de listados:
- Contenedor header: `.<entidad>-header` con `background: var(--background-color-titules)` y texto blanco
- Título `h1` puede llevar adicionalmente `.BackGroundColorTitules` si se quiere resaltar sólo el bloque del texto

Secciones y títulos:
- Títulos de secciones: `h3.tabla-titulo BackGroundColorTitules`

Tablas:
- `thead` con `.BackGroundColorTablasCabecera`
- Celdas `th` con padding consistente y tipografía semi-bold

Listas de inactivos/finales:
- Patrón de toggle: botón en filtros `Mostrar Inactivos / Ocultar Inactivos (n)`
- Renderizar tabla secundaria bajo la principal dentro de `.tabla-inactivos`

---

### 5) Modales de Gestión (contenedores)

- Contenido de los modales de gestión (p. ej. `suscriptores-content`) con `background: white`.
- Barra de herramientas y filtros con padding y separación consistentes.

---

### 6) Componentes Migrados (estado actual)

- Empleados: normalizado (form + listado)
- Distritos: normalizado
- Empresas: normalizado (estructura de filas, inputs/textarea y teléfono unificados)
- Tareas: normalizado (combos, fechas, toggle inactivos)
- Tipo de Cliente: normalizado (inputs, botones)
- Categoría de Cliente: normalizado (ID + Orden en dos columnas; descripción aparte)
- Estado de Cliente: normalizado (checkbox Es Estado Final activo por defecto)
- Estado de Proveedor: normalizado (checkbox activo por defecto)
- Suscriptores: normalizado (estructura 2 columnas, fondo blanco, padding 20px; botones y selects unificados)

---

### 7) Guía de Implementación Rápida

1. Crear el formulario con clase `.formulario-<entidad>` y usar `.form-row` + `.form-group` para layout.
2. Usar inputs/selects/textarea sin estilos inline (la normalización los estiliza automáticamente).
3. Header del formulario con `.modal-header BackGroundColorForm`.
4. Si es un listado, header con `.<entidad>-header` y títulos `.BackGroundColorTitules`.
5. Tablas con `thead` usando `.BackGroundColorTablasCabecera`.
6. Botones en `.form-actions` con `.btn-primary` y `.btn-secondary`.

---

### 8) Notas

- Evitar estilos inline; priorizar clases compartidas.
- Ante nuevos formularios, agregar sólo la clase `.formulario-<entidad>` para heredar la normalización.

