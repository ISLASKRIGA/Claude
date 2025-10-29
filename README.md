# Dragon Dorado - Restaurante Website

Sitio web moderno y elegante para Dragon Dorado, un restaurante de auténtica comida china tradicional.

## Descripción

Este sitio web presenta una experiencia visual elegante y moderna que refleja la esencia del restaurante: tradición milenaria de la cocina china con recetas auténticas y sabores inolvidables.

## Características

- **Diseño Responsivo**: Optimizado para dispositivos móviles, tablets y desktop
- **Navegación Suave**: Scroll suave entre secciones con indicador visual activo
- **Menú Interactivo**: Sistema de filtrado por categorías (Entradas, Principales, Postres, Bebidas)
- **Formulario de Reservaciones**: Sistema completo para reservar mesa
- **Galería de Imágenes**: Grid dinámico con efectos hover
- **Múltiples Ubicaciones**: Información de las tres sedes (Monterrey, CDMX, Guadalajara)
- **Animaciones Elegantes**: Efectos de scroll y transiciones suaves
- **Newsletter**: Formulario de suscripción en el footer

## Estructura del Proyecto

```
.
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos CSS
├── js/
│   └── script.js       # JavaScript para interactividad
├── images/             # Directorio para imágenes
│   └── .gitkeep
└── README.md           # Este archivo
```

## Secciones del Sitio

1. **Hero Section**: Presentación principal con llamado a la acción
2. **Nosotros**: Historia del restaurante y características principales
3. **Menú**: Platillos destacados con sistema de filtrado
4. **Galería**: Imágenes del restaurante y platillos
5. **Ubicaciones**: Información de las tres sedes con horarios
6. **Contacto**: Formulario de reservaciones y métodos de contacto
7. **Footer**: Enlaces rápidos, horarios, redes sociales y newsletter

## Tecnologías Utilizadas

- HTML5
- CSS3 (con CSS Variables y Grid/Flexbox)
- JavaScript Vanilla (ES6+)
- Google Fonts (Playfair Display & Roboto)

## Instalación y Uso

1. Clona el repositorio:
```bash
git clone https://github.com/ISLASKRIGA/Claude.git
cd Claude
```

2. Abre el archivo `index.html` en tu navegador web preferido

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

Los colores principales están definidos como variables CSS en `css/styles.css`:

```css
:root {
    --primary-color: #8B0000;      /* Rojo imperial oscuro */
    --secondary-color: #C8102E;    /* Rojo chino brillante */
    --accent-color: #FFD700;       /* Dorado tradicional */
    --text-primary: #ffffff;        /* Texto claro */
    --text-secondary: #cccccc;      /* Texto secundario */
    --background-light: #FFF8E7;    /* Fondo crema */
}
```

### Agregar Imágenes

1. Agrega tus imágenes al directorio `images/`
2. Reemplaza los `.image-placeholder` en el HTML con tags `<img>`:

```html
<!-- Antes -->
<div class="image-placeholder">Imagen del Restaurante</div>

<!-- Después -->
<img src="images/restaurante.jpg" alt="Interior del restaurante">
```

### Modificar el Menú

Edita las secciones de menú en `index.html`:

```html
<div class="menu-item" data-category="principales">
    <div class="menu-item-image">
        <img src="images/platillo.jpg" alt="Nombre del platillo">
    </div>
    <div class="menu-item-content">
        <h3>Nombre del Platillo</h3>
        <p>Descripción del platillo</p>
        <span class="menu-price">$000</span>
    </div>
</div>
```

### Configurar Formularios

Para que los formularios funcionen, conecta el JavaScript con tu backend:

En `js/script.js`, modifica la función de submit del formulario de contacto:

```javascript
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);

    // Envía a tu endpoint
    await fetch('/api/reservations', {
        method: 'POST',
        body: formData
    });
});
```

## Características JavaScript

- **Navegación móvil**: Menú hamburguesa responsivo
- **Scroll detection**: Navbar cambia al hacer scroll
- **Active link**: Resalta la sección actual en la navegación
- **Menu filtering**: Filtra platillos por categoría
- **Form validation**: Validación básica de formularios
- **Scroll animations**: Elementos aparecen al hacer scroll
- **Back to top button**: Botón para volver arriba
- **Lazy loading**: Optimización de carga de imágenes

## Navegadores Soportados

- Chrome (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Edge (últimas 2 versiones)
- Opera (últimas 2 versiones)

## Optimizaciones

- CSS optimizado con variables reutilizables
- JavaScript modular y comentado
- Animaciones con GPU acceleration
- Lazy loading para imágenes
- Mobile-first responsive design
- SEO-friendly con meta tags apropiados

## Próximas Mejoras

- [ ] Integración con backend para reservaciones reales
- [ ] Sistema de galería lightbox completo
- [ ] Integración con redes sociales (Instagram feed)
- [ ] Sistema de reseñas/testimonios
- [ ] Mapa interactivo de ubicaciones
- [ ] Versión en inglés (i18n)
- [ ] Blog o sección de noticias
- [ ] Sistema de pedidos en línea

## Contacto

Para consultas sobre este proyecto, contacta a través de:

- Email: reservas@dragondorado.com
- Instagram: @dragondorado
- Facebook: Dragon Dorado

## Licencia

Este proyecto es un ejemplo de sitio web para restaurante creado con fines educativos y de demostración.

## Créditos

Sitio web desarrollado para Dragon Dorado - Auténtica cocina china

---

Desarrollado con 🐉 para Dragon Dorado - Tradición Milenaria
