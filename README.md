# Portfolio de Adam Keyes

Maquetación responsive de una página de portfolio personal desarrollada a partir de un diseño de Figma.

El proyecto es una página única con presentación, habilidades, proyectos, formulario de contacto y footer. La implementación prioriza la fidelidad visual, la semántica HTML, la accesibilidad básica y una arquitectura Sass mantenible.

## Enlaces

- Repositorio: `https://github.com/luisbusta7/portfolio.git`
- Sitio publicado: `https://luisbusta7.github.io/portfolio/`


## Tecnologías

- HTML5 semántico
- Sass con parciales y metodología BEM
- CSS Grid y Flexbox
- Vite como herramienta de desarrollo y compilación
- GitHub Pages para la publicación

## Características

- Desarrollo mobile first.
- Breakpoints para tablet (`768px`) y escritorio (`1200px`).
- Página única con secciones de hero, habilidades, proyectos y contacto.
- Imágenes responsive con dimensiones declaradas, carga diferida y textos alternativos.
- Iconos SVG para las redes sociales y anillos decorativos en SVG.
- Formulario de contacto con validación nativa y mensajes de error.
- Estados `hover` y `focus-visible` en los elementos interactivos.
- Variables, mixins y propiedades personalizadas para centralizar colores, tipografía, transiciones y breakpoints.
- Rutas relativas preparadas para GitHub Pages.

## Estructura

```text
.
├── img/                 # Imágenes e iconos utilizados
├── sass/
│   ├── abstracts/       # Variables y mixins
│   ├── base/            # Reset y tipografía global
│   ├── components/      # Botones, hero, habilidades y proyectos
│   ├── layout/          # Contenedor, cabecera, formulario y footer
│   ├── pages/           # Estilos específicos de la página (contacto)
│   ├── themes/          # Propiedades personalizadas del tema
│   └── styles.scss      # Punto de entrada de Sass
├── index.html           # Página principal
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Instalación y desarrollo

Es necesario tener instalado Node.js y npm.

```bash
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local del proyecto.

## Scripts

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera la versión de producción en dist/
npm run preview  # Previsualiza localmente la versión compilada
npm run deploy   # Compila y publica dist/ en la rama gh-pages
```

## Secciones

- Hero: presentación, foto y enlace de contacto.
- Habilidades: HTML, CSS, JavaScript, Accessibility, React y Sass, con sus años de experiencia.
- Proyectos: seis proyectos con captura, tecnologías y enlaces al proyecto y al código.
- Contacto: formulario con nombre, email y mensaje.

## Autor

Proyecto realizado como tarea de maquetación responsive con HTML y CSS/Sass.
