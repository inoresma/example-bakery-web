# Panadería Elegante - Sitio Web

Sitio web profesional y elegante para una panadería artesanal, desarrollado con Vue 3 y TailwindCSS.

## Características

- Diseño elegante y moderno con paleta de colores cálidos
- Totalmente responsive (mobile-first)
- Animaciones y transiciones suaves
- Secciones: Inicio, Productos, Sobre Nosotros, Galería, Horarios y Contacto
- Formulario de contacto con validación frontend
- Galería de imágenes con lightbox
- Navegación sticky con efecto glassmorphism
- Scroll suave entre secciones

## Tecnologías

- Vue 3 (Composition API)
- TailwindCSS
- Vite
- Vue Router

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Construye para producción:
```bash
npm run build
```

4. Vista previa de producción:
```bash
npm run preview
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── Layout/          # Componentes de layout (Header, Footer, Navigation)
│   ├── Sections/        # Secciones principales de la página
│   └── UI/              # Componentes reutilizables (ProductCard, ContactForm)
├── views/               # Vistas de la aplicación
├── router/              # Configuración de rutas
└── assets/
    └── styles/          # Estilos globales y configuración de TailwindCSS
```

## Paleta de Colores

- **Primario**: Tonos dorados cálidos (#D4A574, #C9A961)
- **Secundario**: Marrones sofisticados (#8B6F47, #6B5B47)
- **Acento**: Blanco roto (#FAF8F3) y crema (#F5E6D3)
- **Texto**: Gris oscuro (#2C2C2C) y marrón oscuro (#3D3D3D)

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

