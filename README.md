# Squarespace Clone

Un clon completo del sitio web de Squarespace (https://es.squarespace.com/) creado con HTML, CSS y JavaScript vanilla.

## Descripción

Este proyecto es una réplica fiel del sitio web de Squarespace en español, implementando su diseño moderno, limpio y profesional. El sitio incluye todas las secciones principales y funcionalidades de navegación del original.

## Características

- **Diseño Idéntico**: Replica fielmente el diseño visual de Squarespace
- **Totalmente Responsivo**: Optimizado para móviles, tablets y desktop
- **Navegación Moderna**: Menú con dropdowns y navegación móvil
- **Hero Section Dinámico**: Sección principal con tarjetas animadas
- **Sistema de Plantillas**: Grid de plantillas con filtros interactivos
- **Animaciones Suaves**: Efectos de scroll y transiciones elegantes
- **Footer Completo**: Con todas las secciones y enlaces del original
- **Formularios Funcionales**: Para captura de emails y suscripciones
- **Estadísticas Animadas**: Contadores con animación
- **Back to Top**: Botón flotante para volver arriba

## Estructura del Proyecto

```
.
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos CSS modernos
├── js/
│   └── script.js       # JavaScript para interactividad
├── images/             # Directorio para imágenes
│   └── .gitkeep
└── README.md           # Este archivo
```

## Secciones del Sitio

1. **Navigation**: Barra de navegación fija con dropdowns
2. **Hero**: Sección principal con formulario y tarjetas animadas
3. **Features**: Características principales de Squarespace
4. **Showcase**: Ejemplos de casos de uso
5. **Templates**: Grid de plantillas con sistema de filtros
6. **Stats**: Estadísticas con animaciones de contadores
7. **CTA**: Llamado a la acción final
8. **Footer**: Footer completo con múltiples columnas

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**:
  - Variables CSS para tema consistente
  - Flexbox y CSS Grid para layouts
  - Animaciones y transiciones suaves
  - Diseño mobile-first responsive
- **JavaScript ES6+**:
  - Vanilla JavaScript sin dependencias
  - Intersection Observer para animaciones de scroll
  - Event delegation para mejor rendimiento
  - Debounce para optimización
- **Google Fonts**: Inter (tipografía moderna)

## Instalación y Uso

1. Clona el repositorio:
```bash
git clone https://github.com/ISLASKRIGA/Claude.git
cd Claude
```

2. Abre el archivo `index.html` en tu navegador web

O usa un servidor local:

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server

# Con PHP
php -S localhost:8000
```

3. Accede a `http://localhost:8000` en tu navegador

## Personalización

### Colores

Los colores están definidos como variables CSS en `css/styles.css`:

```css
:root {
    --primary-black: #0a0a0a;
    --secondary-black: #1a1a1a;
    --gray-medium: #666666;
    --gray-light: #e5e5e5;
    --white: #ffffff;
    --accent-color: #2d5bff;
}
```

### Agregar Imágenes Reales

1. Agrega tus imágenes al directorio `images/`
2. Reemplaza los `.preview-placeholder` y `.showcase-placeholder` con imágenes reales:

```html
<!-- Antes -->
<div class="preview-placeholder">TEMPLATE 1</div>

<!-- Después -->
<img src="images/template-1.jpg" alt="Plantilla Blueprint">
```

### Modificar Contenido

El contenido está en `index.html`. Todas las secciones están claramente comentadas:

```html
<!-- Features Section -->
<section class="features">
    <!-- Editar contenido aquí -->
</section>
```

### Conectar Formularios

Para conectar los formularios con un backend, modifica `js/script.js`:

```javascript
heroForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = heroForm.querySelector('input[type="email"]').value;

    // Envía a tu API
    await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
    });
});
```

## Características JavaScript

### Interactividad
- **Navegación móvil**: Menú hamburguesa responsivo
- **Dropdowns**: Menús desplegables en hover
- **Scroll effects**: Sombra en navbar al hacer scroll
- **Template filters**: Sistema de filtrado de plantillas
- **Form handling**: Validación y envío de formularios

### Animaciones
- **Scroll animations**: Elementos aparecen al hacer scroll
- **Hero cards**: Animación escalonada al cargar
- **Parallax effect**: Efecto parallax en hero
- **Counter animation**: Contadores animados en estadísticas
- **Back to top**: Botón animado para volver arriba

### Optimizaciones
- **Debounce**: Para eventos de scroll
- **Intersection Observer**: Para animaciones eficientes
- **Event delegation**: Mejor rendimiento de eventos
- **Request Animation Frame**: Animaciones suaves

## Navegadores Soportados

- Chrome/Edge (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Opera (últimas 2 versiones)

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 968px
- **Desktop**: 968px - 1200px
- **Large Desktop**: > 1200px

## Optimizaciones de Rendimiento

- CSS optimizado con variables reutilizables
- JavaScript modular y bien comentado
- Animaciones con GPU acceleration (transform y opacity)
- Debounce en scroll handlers
- Intersection Observer para lazy animations
- Mobile-first approach

## Accesibilidad

- Navegación por teclado soportada
- Skip to main content link
- ARIA labels en iconos
- Contraste de colores WCAG AA
- Focus visible en elementos interactivos
- Responsive y usable en todos los dispositivos

## Características Técnicas

### HTML
- Estructura semántica
- Meta tags para SEO
- Open Graph tags preparados
- Accesibilidad integrada

### CSS
- BEM-like naming convention
- Mobile-first approach
- CSS Variables para temas
- Flexbox y Grid para layouts
- Animaciones performantes

### JavaScript
- ES6+ features
- Modular y mantenible
- Sin dependencias externas
- Bien comentado y documentado
- Performance optimizado

## Próximas Mejoras

- [ ] Integración con CMS
- [ ] Sistema de búsqueda
- [ ] Modo oscuro
- [ ] Más animaciones interactivas
- [ ] Versión multiidioma
- [ ] PWA capabilities
- [ ] Tests automatizados
- [ ] CI/CD pipeline

## Desarrollo

### Estructura de Archivos

```
css/
  styles.css          # Todos los estilos
js/
  script.js          # Toda la interactividad
index.html           # Estructura HTML
```

### Convenciones de Código

- **CSS**: BEM-like naming
- **JavaScript**: camelCase para variables
- **HTML**: Semantic tags
- **Comentarios**: En español, descriptivos

## Deployment

### GitHub Pages

1. Ve a Settings > Pages
2. Selecciona la rama main
3. El sitio estará disponible en: `https://ISLASKRIGA.github.io/Claude/`

### Netlify

1. Conecta el repositorio
2. Build command: (ninguno)
3. Publish directory: `/`
4. Deploy

### Vercel

```bash
vercel --prod
```

## Créditos

Diseño original: [Squarespace](https://es.squarespace.com/)

Este proyecto es una réplica educativa creada con fines de aprendizaje y demostración de habilidades de desarrollo front-end.

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT para fines educativos.

---

**Nota**: Este es un proyecto educativo y no está afiliado con Squarespace, Inc.

Desarrollado con código limpio y moderno por ISLASKRIGA

## Screenshots

### Desktop
![Hero Section](screenshots/desktop-hero.png)
![Templates Section](screenshots/desktop-templates.png)

### Mobile
![Mobile Navigation](screenshots/mobile-nav.png)
![Mobile Hero](screenshots/mobile-hero.png)

## Contacto

Para preguntas o sugerencias sobre este proyecto:

- GitHub: [@ISLASKRIGA](https://github.com/ISLASKRIGA)
- Issues: [GitHub Issues](https://github.com/ISLASKRIGA/Claude/issues)

---

**¡Contribuciones son bienvenidas!**

Si encuentras algún bug o quieres agregar mejoras, siéntete libre de crear un Pull Request.
