// ==========================================
// SQUARESPACE CLONE - INTERACTIVITY
// ==========================================

// Navigation
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Mobile menu toggle
if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });
}

// ==========================================
// SMOOTH SCROLLING
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80;
                const targetPosition = target.offsetTop - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ==========================================
// TEMPLATE FILTERS
// ==========================================

const filterButtons = document.querySelectorAll('.filter-btn');
const templateCards = document.querySelectorAll('.template-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        button.classList.add('active');

        // Get filter value
        const filterValue = button.textContent.toLowerCase();

        // Show/hide templates
        templateCards.forEach(card => {
            const cardCategory = card.querySelector('.template-info p').textContent.toLowerCase();

            if (filterValue === 'todas' || cardCategory.includes(filterValue)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ==========================================
// FORM HANDLING
// ==========================================

// Hero form
const heroForm = document.querySelector('.hero-form');
if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = heroForm.querySelector('input[type="email"]').value;
        console.log('Email submitted:', email);
        alert('¡Gracias! Te contactaremos pronto para comenzar tu prueba gratuita.');
        heroForm.reset();
    });
}

// CTA form
const ctaForm = document.querySelector('.cta-form');
if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = ctaForm.querySelector('input[type="email"]').value;
        console.log('CTA email submitted:', email);
        alert('¡Gracias! Te contactaremos pronto para comenzar tu prueba gratuita.');
        ctaForm.reset();
    });
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elements to animate
const animatedElements = document.querySelectorAll(`
    .feature-item,
    .showcase-item,
    .template-card,
    .stat-item
`);

animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ==========================================
// HERO CARDS ANIMATION
// ==========================================

const heroCards = document.querySelectorAll('.hero-card');
heroCards.forEach((card, index) => {
    setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 200 + (index * 100));
});

// ==========================================
// PARALLAX EFFECTS
// ==========================================

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;

            // Hero parallax
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
            }

            ticking = false;
        });

        ticking = true;
    }
});

// ==========================================
// DROPDOWN MENUS
// ==========================================

const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
    const button = dropdown.querySelector('.nav-link');
    const content = dropdown.querySelector('.dropdown-content');

    if (button && content) {
        button.addEventListener('mouseenter', () => {
            content.style.display = 'block';
            setTimeout(() => {
                content.style.opacity = '1';
                content.style.transform = 'translateY(0)';
            }, 10);
        });

        dropdown.addEventListener('mouseleave', () => {
            content.style.opacity = '0';
            content.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                content.style.display = 'none';
            }, 300);
        });
    }
});

// ==========================================
// TEMPLATE PREVIEW BUTTONS
// ==========================================

const previewButtons = document.querySelectorAll('.btn-preview');
previewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const templateName = button.closest('.template-card').querySelector('.template-info h3').textContent;
        console.log('Preview template:', templateName);
        alert(`Vista previa de la plantilla: ${templateName}\n\n¡Próximamente disponible!`);
    });
});

// ==========================================
// NEWSLETTER FORM
// ==========================================

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        console.log('Newsletter subscription:', email);
        alert('¡Gracias por suscribirte a nuestro newsletter!');
        newsletterForm.reset();
    });
}

// ==========================================
// COUNTER ANIMATION FOR STATS
// ==========================================

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Observe stats section for counter animation
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');

                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));
                    if (!isNaN(number)) {
                        stat.textContent = '0';
                        animateCounter(stat, number, 2000);
                        setTimeout(() => {
                            stat.textContent = text;
                        }, 2000);
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================

document.addEventListener('keydown', (e) => {
    // Close dropdowns on ESC
    if (e.key === 'Escape') {
        const dropdownContents = document.querySelectorAll('.dropdown-content');
        dropdownContents.forEach(content => {
            content.style.display = 'none';
        });

        // Close mobile menu
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
        }
    }
});

// ==========================================
// LOADING ANIMATION
// ==========================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';

    // Animate hero cards on load
    const heroCards = document.querySelectorAll('.hero-card');
    heroCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + (index * 150));
    });
});

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================

// Debounce function for scroll events
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
const debouncedScroll = debounce(() => {
    // Handle scroll animations
}, 10);

window.addEventListener('scroll', debouncedScroll);

// ==========================================
// ACCESSIBILITY IMPROVEMENTS
// ==========================================

// Add skip to main content link
const skipLink = document.createElement('a');
skipLink.href = '#main';
skipLink.textContent = 'Saltar al contenido principal';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--primary-black);
    color: white;
    padding: 8px 16px;
    text-decoration: none;
    z-index: 10000;
`;
skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});
skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});
document.body.insertBefore(skipLink, document.body.firstChild);

// ==========================================
// DYNAMIC YEAR IN FOOTER
// ==========================================

const currentYear = new Date().getFullYear();
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    footerYear.innerHTML = footerYear.innerHTML.replace(/\d{4}/, currentYear);
}

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log('%c🟦 Squarespace Clone', 'font-size: 20px; color: #0a0a0a; font-weight: bold;');
console.log('%cCreado con HTML, CSS y JavaScript', 'font-size: 14px; color: #666;');
console.log('%c© 2025 All rights reserved', 'font-size: 12px; color: #999;');

// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '↑';
backToTopButton.className = 'back-to-top';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--primary-black);
    color: white;
    border: none;
    font-size: 20px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

document.body.appendChild(backToTopButton);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.visibility = 'visible';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.visibility = 'hidden';
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover effect
backToTopButton.addEventListener('mouseenter', () => {
    backToTopButton.style.transform = 'scale(1.1)';
});

backToTopButton.addEventListener('mouseleave', () => {
    backToTopButton.style.transform = 'scale(1)';
});
