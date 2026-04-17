este es parara el banco: # 🏦 Banco Web

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-green?style=for-the-badge)](LICENSE)

> 🏦 Aplicación web moderna para servicios bancarios, con secciones de contacto, inversiones, préstamos, servicios y más.

📎 **Demo en vivo:** [banco-vd5s.vercel.app](https://banco-vd5s.vercel.app)

---

## 📋 Tabla de contenidos

- [Descripción general](#descripción-general)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Diagramas Mermaid](#diagramas-mermaid)
  - [Arquitectura del sitio](#arquitectura-del-sitio)
  - [Flujo del usuario](#flujo-del-usuario)
  - [Diagrama de componentes](#diagrama-de-componentes)
- [Características principales](#características-principales)
- [Instalación y uso local](#instalación-y-uso-local)
- [Mejoras futuras](#mejoras-futuras)
- [Autor](#autor)
- [Licencia](#licencia)

---

## 📝 Descripción general

Este proyecto es una aplicación web completa para un **banco o entidad financiera**, desarrollada con tecnologías web estándar. Permite a los usuarios:

- Consultar información sobre la entidad (sección "Nosotros")
- Ver productos de inversión disponibles
- Solicitar préstamos personales o hipotecarios
- Conocer todos los servicios bancarios ofrecidos
- Contactar con el banco a través de un formulario

El diseño es **responsive** y cuenta con interactividad dinámica mediante JavaScript puro, sin dependencias externas.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Porcentaje | Uso |
|------------|------------|------|
| HTML5 | 53.5% | Estructura y contenido de las páginas |
| JavaScript | 24.4% | Interactividad y funcionalidades dinámicas |
| CSS3 | 22.1% | Diseño visual y presentación |
| Vercel | - | Despliegue continuo y hosting |
| Git/GitHub | - | Control de versiones |

---

## 📁 Estructura del proyecto

```plaintext
banco/
├── index.html                 # Página principal
├── contacto.html              # Formulario de contacto
├── inversiones.html           # Productos de inversión
├── nosotros.html              # Información institucional
├── prestamos.html             # Solicitud de préstamos
├── servicios.html             # Catálogo de servicios bancarios
├── css/
│   ├── index.css
│   ├── contacto.css
│   ├── inversiones.css
│   ├── nosotros.css
│   ├── prestamos.css
│   └── servicios.css
├── js/
│   ├── index.js
│   ├── contacto.js
│   ├── inversiones.js
│   ├── nosotros.js
│   ├── prestamos.js
│   └── servicios.js
└── assets/
    ├── img/                   # Imágenes del sitio
    └── icons/                 # Iconos y recursos gráficos
