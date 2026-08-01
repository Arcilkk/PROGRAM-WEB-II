# AgroConecta 🌱

## Descripción del Problema

Los pequeños productores agrícolas suelen depender de largas cadenas de intermediarios para vender sus cosechas, lo que reduce drásticamente sus márgenes de ganancia y encarece el precio final para el consumidor. Al mismo tiempo, negocios locales (restaurantes, tiendas de barrio, familias) tienen dificultades para acceder a productos frescos y de origen verificado a precios justos. **AgroConecta** es una plataforma web (SPA) que conecta directamente a productores agrícolas con compradores —negocios y consumidores finales— permitiendo publicar, descubrir y contactar oferta agrícola local, fomentando el comercio justo, la trazabilidad del producto y el fortalecimiento de las economías campesinas.

## Tecnologías Utilizadas

- **React 19** — Librería para construcción de interfaces basadas en componentes.
- **Vite** — Herramienta de build y servidor de desarrollo ultrarrápido.
- **JavaScript (JSX)** — Lógica y marcado dinámico de la interfaz.
- **CSS3** (Flexbox / Grid) — Maquetación y estilos responsivos.
- **NPM** — Gestor de paquetes y scripts del proyecto.
- **Git / GitHub** — Control de versiones e historial de desarrollo.

## Arquitectura del Proyecto

```
agroconecta/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/            # Imágenes y recursos globales
│   │   ├── hero-campo.png
│   │   └── logo.svg
│   ├── components/        # Componentes reutilizables
│   │   ├── Header.jsx / Header.css
│   │   ├── HeroSection.jsx / HeroSection.css
│   │   ├── ProductCard.jsx / ProductCard.css
│   │   └── Footer.jsx / Footer.css
│   ├── pages/              # Vistas principales de la SPA
│   │   └── Home.jsx / Home.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

Esta estructura separa claramente **componentes** (piezas de UI reutilizables sin lógica de negocio propia de una vista) de **páginas** (vistas completas de la SPA que componen esos componentes), lo que permitirá escalar el proyecto a lo largo del semestre sin perder organización.

## Componentes Implementados

| Componente      | Descripción                                                              |
|-----------------|---------------------------------------------------------------------------|
| `Header`        | Barra de navegación superior con logo e items de menú generados dinámicamente. |
| `HeroSection`   | Sección de bienvenida con imagen local, título, subtítulo y estadísticas dinámicas. |
| `ProductCard`   | Tarjeta reutilizable para mostrar productos agrícolas (usa `props`).      |
| `Footer`        | Pie de página con año actual calculado dinámicamente.                    |

## Cómo Ejecutar el Proyecto

```bash
# 1. Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd agroconecta

# 2. Instalar dependencias
npm install

# 3. Levantar el entorno de desarrollo
npm run dev

# 4. Abrir en el navegador
http://localhost:5173
```

## Scripts Disponibles

- `npm run dev` — Inicia el servidor de desarrollo con hot reload.
- `npm run build` — Genera la versión de producción en `/dist`.
- `npm run preview` — Sirve localmente la build de producción.

## Roadmap del Proyecto Integrador

- [x] Módulo 1: Configuración base, arquitectura de carpetas y componentes estáticos/dinámicos.
- [ ] Módulo 2: Enrutamiento con React Router y nuevas vistas.
- [ ] Módulo 3: Consumo de API y manejo de estado global.
- [ ] Módulo 4: Autenticación y despliegue.

## Autoría

Proyecto desarrollado como entrega del **Módulo 1: Fundamentos de SPA y React con Vite** del Proyecto Integrador.
