# Sistema de Gestión Profesional - Bpo Change

## 📋 Descripción

Sistema de gestión integral para la administración de tareas, empleados, distritos y empresas. Desarrollado con React, TypeScript y Vite, con soporte multiidioma y control de acceso basado en roles.

## ✨ Características Principales

### 🌐 Multiidioma
- **Español** (idioma por defecto)
- **Inglés**
- **Portugués**
- **Chino Simplificado**

### 🔐 Sistema de Autenticación
- Login con validación de formularios
- Control de acceso basado en roles
- Persistencia de sesión en localStorage
- Usuarios de prueba incluidos

### 👥 Roles de Usuario
- **Administrador**: Acceso completo al sistema
- **Gerencia**: Gestión de empresas, distritos y tareas
- **Usuario**: Gestión de tareas asignadas

### 📱 Diseño Responsivo
- Interfaz adaptativa para móviles, tablets y desktop
- Navegación intuitiva
- Componentes reutilizables

## 🚀 Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Vite** - Herramienta de construcción
- **React Router DOM** - Enrutamiento
- **Zustand** - Gestión de estado
- **React Hook Form** - Manejo de formularios
- **React Icons** - Iconografía

## 📦 Instalación

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd bpo-sgp-frontend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:3100
```

## 👤 Usuarios de Prueba

| Usuario | Contraseña | Rol | Descripción |
|---------|------------|-----|-------------|
| `admin` | `toor` | Administrador | Acceso completo al sistema |
| `user` | `1234` | Gerencia | Gestión de empresas y distritos |
| `operario` | `1234` | Usuario | Gestión de tareas |

## 🏗️ Estructura del Proyecto

```
src/
├── components/           # Componentes reutilizables
│   ├── Navbar/          # Barra de navegación
│   ├── ModalLogin/      # Modal de autenticación
│   ├── Sidebar/         # Menú lateral del dashboard
│   └── Dashboard/       # Panel principal
├── pages/               # Páginas de la aplicación
│   └── LandingPage/     # Página de inicio pública
├── store/               # Gestión de estado (Zustand)
│   ├── tiendaAutenticacion.ts
│   └── tiendaIdioma.ts
├── data/                # Datos estáticos
│   ├── usuarios.json    # Usuarios de prueba
│   └── traducciones.json # Traducciones multiidioma
├── types/               # Definiciones de tipos TypeScript
│   └── index.ts
└── App.tsx              # Componente principal
```

## 🎨 Características de Diseño

### Paleta de Colores
- **Primario**: #667eea (Azul)
- **Secundario**: #764ba2 (Púrpura)
- **Éxito**: #4CAF50 (Verde)
- **Peligro**: #ff4757 (Rojo)
- **Advertencia**: #f39c12 (Naranja)

### Componentes Principales

#### 🧭 Navbar
- Logo y branding
- Navegación principal
- Selector de idioma
- Menú de usuario
- Notificaciones

#### 🔐 Modal de Login
- Formulario de autenticación
- Validación en tiempo real
- Estados de carga
- Manejo de errores

#### 📊 Dashboard
- Estadísticas personalizadas por rol
- Tarjetas informativas
- Actividades recientes
- Información contextual

#### 📋 Sidebar
- Navegación por secciones
- Menús colapsables
- Indicadores de estado
- Acceso basado en roles

## 🌍 Sistema de Traducciones

El sistema utiliza un archivo JSON centralizado (`src/data/traducciones.json`) que contiene todas las cadenas de texto en los cuatro idiomas soportados.

### Estructura de traducciones
```json
{
  "es": {
    "inicio": "Inicio",
    "servicios": "Servicios"
  },
  "en": {
    "inicio": "Home",
    "servicios": "Services"
  }
}
```

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Construcción
npm run build        # Construye para producción
npm run preview      # Vista previa de la construcción

# Linting
npm run lint         # Ejecuta ESLint
```

## 📱 Responsive Design

La aplicación está optimizada para:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🔒 Seguridad

- Validación de formularios en frontend
- Control de acceso basado en roles
- Persistencia segura en localStorage
- Redirección automática para rutas protegidas

## 🚀 Funcionalidades Implementadas

### ✅ Completadas
- [x] Landing page completa
- [x] Sistema de autenticación
- [x] Dashboard con estadísticas
- [x] Navegación responsive
- [x] Multiidioma (4 idiomas)
- [x] Control de acceso por roles
- [x] Sidebar dinámico
- [x] Modal de login
- [x] Persistencia de sesión
- [x] Diseño responsive

### 🔄 En Desarrollo
- [ ] Gestión de Suscriptores
- [ ] Gestión de Empresas
- [ ] Gestión de Distritos
- [ ] Gestión de Tareas
- [ ] Gestión de Sectores
- [ ] Sistema de notificaciones
- [ ] Reportes y analytics

## 🐛 Solución de Problemas

### Error de puerto
Si el puerto 3100 está ocupado, Vite automáticamente usará el siguiente puerto disponible.

### Problemas de dependencias
```bash
# Limpiar cache de npm
npm cache clean --force

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👨‍💻 Desarrollo

### Convenciones de Código
- **Comentarios en español** para mejor comprensión
- **Funciones simples** y modulares
- **TypeScript estricto** para mayor seguridad
- **CSS modular** con variables CSS

### Estructura de Componentes
Cada componente incluye:
- Archivo TypeScript (.tsx)
- Archivo de estilos (.css)
- Comentarios descriptivos
- Tipado completo

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Contacto

- **Email**: info@bpochange.com
- **Teléfono**: +54 11 1234-5678
- **Dirección**: Av. Corrientes 1234, CABA, Argentina

---

**Desarrollado con ❤️ para Bpo Change**
