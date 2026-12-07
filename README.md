# Portafolio de Carlos Albarrán

Sitio estático hecho con Astro. Requiere Node 22.12 o superior.

## Ver en local

    npm install
    npm run dev

## Desplegar en Vercel

Opción A, desde la terminal:

    npx vercel          # vista previa (pide iniciar sesión la primera vez)
    npx vercel --prod   # producción

Opción B: sube esta carpeta a un repositorio de GitHub e impórtalo en vercel.com/new.
Vercel detecta Astro y no requiere configuración.

## Estructura

    src/
      pages/index.astro     arma la página con las secciones
      layouts/Layout.astro  <head>, metadatos y tema inicial
      components/
        layout/             Header (isla dinámica) y Footer
        sections/           Hero, Experience, Projects, Skills, About, Contact
        experience/         ExperienceItem
        projects/           ProjectCard
        skills/             TechPanel y ListBox
        icons/              iconos SVG de la interfaz
      data/                 el contenido que se edita
      scripts/              isla dinámica y cambio de tema
      styles/               un CSS por parte; global.css los une en orden
      utils/                fechas e iconos
      icons/                logos de tecnologías

## Cambiar contenido

- Datos personales, formación y menú: `src/data/perfil.js`.
- Experiencia (incluidos sus sitios): `src/data/experiencia.js`.
- Proyectos: `src/data/proyectos.js`; sus imágenes en `public/proyectos/`.
- Tecnologías, herramientas y habilidades: `src/data/tecnologias.js`.
- Textos de portada, "Sobre mí" y contacto: en su componente de `sections/`.
- Tu foto: guarda `public/foto.jpg` (vertical, proporción 4:5).
- CV: reemplaza `public/cv/Carlos-Albarran-CV.pdf`.
- `public/og.png` es la imagen que aparece al compartir el enlace; es una captura fija.
