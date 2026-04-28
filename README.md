# DIONIS BARBERSHOP 🎩

> Barbería moderna con sistema de reservas online

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-blue?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4-blue?logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)

## 📱 Enfoque Mobile-First

Esta aplicación está diseñada principalmente para dispositivos móviles (98% de los usuarios), con una experiencia optimizada para pantallas pequeñas y táctiles.

---

## 🚀 Características

### Página Principal (Home)
- Hero con diseño moderno y animado
- Información de contacto, horarios y ubicación
- Botones de llamada a la acción
- Footer responsive

### Galería de Cortes
- **22 cortes** con imágenes reales
- Grid responsive (2-4 columnas según pantalla)
- Modal interactivo al tocar cada corte
- Información detallada de cada estilo
- Botón directo para reservar

### Sistema de Reservas
- Formulario de reserva completo
- Selección de servicio, fecha y hora
- Validación de datos
- Persistencia local (localStorage)
- Integración con WhatsApp

### Navegación
- **PC**: Navbar fijo arriba con links a la derecha
- **Mobile**: Menú hamburguesa desplegable + iconos de navegación

### Contacto
- Botón flotante de WhatsApp
- Integración directa con WhatsApp

---

## 🛠️ Tech Stack

| Tecnología | Uso |
|------------|-----|
| **React 19** | Framework UI |
| **TypeScript** | Tipado estático |
| **Vite** | Build tool |
| **Tailwind CSS 4** | Estilos |
| **Zustand** | Estado global con persistencia |
| **React Router** | Navegación |

---

## 📂 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Button.tsx      # Botones con variantes
│   ├── Card.tsx        # Tarjetas para galería
│   ├── Modal.tsx       # Modal interactivo
│   ├── Navbar.tsx      # Navegación
│   └── FloatingWhatsApp.tsx
├── features/           # Lógica por módulos
│   ├── booking/
│   │   └── types.ts    # Tipos de reservas y servicios
│   └── gallery/
│       └── types.ts    # Tipos de cortes
├── pages/
│   ├── Home.tsx        # Landing page
│   ├── Gallery.tsx     # Galería de cortes
│   └── Booking.tsx     # Sistema de reservas
├── store/
│   └── useBookingStore.ts  # Zustand store
├── lib/
│   └── utils.ts        # Utilidades (cn)
├── App.tsx             # Router principal
└── index.css           # Estilos globales + theme
```

---

## 🎨 Tema Visual

| Color | Hex | Uso |
|-------|-----|-----|
| Primary | `#0f0f0f` | Fondo principal |
| Secondary | `#1f1f1f` | Fondos secundarios |
| Gold | `#d4af37` | Acentos, botones principales |
| White | `#ffffff` | Texto |

---

## 📦 Instalación

```bash
# Clonar el repositorio
git clone <url-del-repo>

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build
```

---

## 🔧 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Iniciar servidor de desarrollo |
| `npm run build` | Compilar para producción |
| `npm run preview` | Previsualizar build |
| `npm run lint` | Ejecutar linter |

---

## 📱 Responsive Design

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

---

## 🔄 Estado de la App

### ✅ Fase 1 (MVP) Completa
- Landing page
- Galería con 22 cortes
- Sistema de reservas (frontend)
- Navegación responsive
- WhatsApp flotante

### 🔄 Próximas Fases
- Backend con base de datos (MongoDB/PostgreSQL)
- Validación real de horarios
- Panel admin
- Notificaciones WhatsApp/Email
- Sistema de usuarios

---

## 📄 Licencia

Todos los derechos reservados © 2026 DIONIS BARBERSHOP

---

## 📷 Imágenes

Los cortes de cabello en la galería son imágenes reales ubicadas en:
```
public/images/cortes/
```

---

**DIONIS BARBERSHOP** - Donde el estilo se encuentra con la tradición 🪒