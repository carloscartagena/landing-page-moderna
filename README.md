# 🏛️ LegalTech Bolivia - Landing Page Moderna

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript ES6+](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Font Awesome](https://img.shields.io/badge/Font_Awesome_6.4-339AF0?style=for-the-badge&logo=fontawesome&logoColor=white)

## 📋 Descripción

Landing page moderna y profesional para **LegalTech Bolivia**, una plataforma tecnológica diseñada para el sector legal boliviano. Construida con HTML5 semántico, CSS3 avanzado (Custom Properties, Glassmorphism, Grid/Flexbox) y JavaScript ES6+ vanilla (sin frameworks externos).

## ✨ Características

| Feature | Descripción |
|---------|-------------|
| 🌓 **Dark/Light Mode** | Toggle de tema con persistencia en localStorage |
| 🎭 **Parallax Effect** | Formas flotantes que responden al movimiento del mouse |
| 👁️ **IntersectionObserver** | Scroll reveal con animaciones direccionales (fade-up, fade-left, zoom-in) |
| 🔢 **Counter Animation** | Animación de números con easing (easeOutCubic) al entrar en viewport |
| 📊 **Progress Ring SVG** | Anillo de progreso animado para mostrar estadísticas |
| 🖥️ **CSS Dashboard Mockup** | Mockup interactivo del dashboard hecho completamente en CSS |
| 🧊 **Glassmorphism Navbar** | Navbar con efecto glass y backdrop-filter |
| 📱 **Responsive Design** | Breakpoints en 968px, 768px y 480px |
| 🎨 **CSS Custom Properties** | Sistema de diseño completo con variables CSS |
| 📜 **Scroll Progress Bar** | Barra de progreso de lectura en la parte superior |
| ⚡ **Smooth Scroll** | Navegación suave entre secciones |
| 🔔 **Toast Notifications** | Notificaciones elegantes para formularios |
| ♿ **Reduced Motion** | Respeta `prefers-reduced-motion` del usuario |

## 📁 Estructura del Proyecto

```
landing-page-moderna/
├── index.html              # Página principal con secciones semánticas
├── css/
│   ├── styles.css          # Estilos principales + Custom Properties + Responsive
│   └── animations.css      # Keyframes, scroll animations, hover effects
├── js/
│   └── main.js             # JavaScript modular ES6+ (OOP pattern)
├── assets/
│   └── img/                # Directorio para imágenes
└── README.md               # Documentación del proyecto
```

## 🚀 Cómo Ejecutar

1. **Clonar el repositorio:**
```bash
git clone https://github.com/carloscartagena/landing-page-moderna.git
```

2. **Abrir en el navegador:**
```bash
# Opción 1: Abrir directamente
open index.html

# Opción 2: Usar Live Server (VS Code)
# Click derecho → "Open with Live Server"

# Opción 3: Servidor local con Python
python -m http.server 8080
```

3. **Navegar a:** `http://localhost:8080`

## 🎨 Secciones

- **Hero** - Con parallax shapes, estadísticas animadas y CSS mockup del dashboard
- **Trusted By** - Logos de instituciones que confían en la plataforma
- **Servicios** - Grid de 4 cards con iconos y hover effects
- **Características** - Features list con Progress Ring SVG animado
- **Precios** - 3 planes en bolivianos (BOB) con plan destacado
- **Testimonios** - 3 cards con estrellas y citas de usuarios
- **CTA** - Formulario de email con gradient card
- **Footer** - Multi-columna con links, contacto y redes sociales

## ⚡ Performance

- **Zero Dependencies** - No usa frameworks CSS/JS externos (solo Font Awesome + Google Fonts)
- **Vanilla JavaScript** - ES6+ modules pattern sin bundlers
- **CSS Custom Properties** - Temas sin repaint completo del DOM
- **IntersectionObserver** - Animaciones eficientes sin scroll event listeners
- **requestAnimationFrame** - Counters animados a 60fps
- **Lazy reveal** - Elementos se animan solo al entrar en viewport

## 🛠️ Tecnologías

- **HTML5** - Semántico con atributos `data-*` y ARIA
- **CSS3** - Custom Properties, Grid, Flexbox, Glassmorphism, Gradients
- **JavaScript ES6+** - Classes, Arrow Functions, Template Literals, Destructuring
- **Font Awesome 6.4** - Iconografía vectorial
- **Plus Jakarta Sans** - Tipografía moderna de Google Fonts

## 👤 Autor

**Carlos Cartagena Álvarez**
- 🎓 Abogado - Universidad Mayor de San Andrés (UMSA)
- 🎓 Ingeniero - Universitat Autònoma de Barcelona (UAB)
- 💼 GitHub: [@carloscartagena](https://github.com/carloscartagena)

---

<p align="center">
  Hecho con ❤️ en Bolivia 🇧🇴
</p>