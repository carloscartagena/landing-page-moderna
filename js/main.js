/* ========================================
   LegalTech Bolivia - Main JavaScript
   ES6+ | IntersectionObserver | Theme Toggle
   ======================================== */

'use strict';

// ===== Console Branding =====
console.log(
    '%c LegalTech Bolivia %c Plataforma Legal Moderna ',
    'background: linear-gradient(135deg, #6366f1, #06b6d4); color: white; padding: 8px 16px; border-radius: 4px 0 0 4px; font-weight: bold; font-size: 14px;',
    'background: #1e293b; color: #94a3b8; padding: 8px 16px; border-radius: 0 4px 4px 0; font-size: 12px;'
);
console.log('%c⚖️ Desarrollado por Carlos Cartagena Álvarez', 'color: #6366f1; font-size: 12px; font-weight: bold;');

// ===== DOM Elements =====
const header = document.getElementById('header');
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const navClose = document.getElementById('navClose');
const navLinks = document.querySelectorAll('.nav__link');
const themeToggle = document.getElementById('themeToggle');
const scrollProgress = document.getElementById('scrollProgress');
const ctaForm = document.getElementById('ctaForm');
const toast = document.getElementById('toast');

// ===== Theme Toggle (localStorage) =====
const ThemeManager = {
    STORAGE_KEY: 'legaltech-theme',
    LIGHT: 'light',
    DARK: 'dark',

    init() {
        const savedTheme = localStorage.getItem(this.STORAGE_KEY) || this.LIGHT;
        this.setTheme(savedTheme);
        themeToggle.addEventListener('click', () => this.toggle());
    },

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(this.STORAGE_KEY, theme);
        this.updateIcon(theme);
    },

    toggle() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === this.DARK ? this.LIGHT : this.DARK;
        this.setTheme(next);
    },

    updateIcon(theme) {
        const icon = themeToggle.querySelector('i');
        icon.className = theme === this.DARK ? 'fas fa-sun' : 'fas fa-moon';
    }
};

// ===== Mobile Navigation Toggle =====
const MobileNav = {
    init() {
        if (navToggle) {
            navToggle.addEventListener('click', () => this.open());
        }
        if (navClose) {
            navClose.addEventListener('click', () => this.close());
        }
        navLinks.forEach(link => {
            link.addEventListener('click', () => this.close());
        });
    },

    open() {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
    },

    close() {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = '';
    }
};

// ===== Scroll Header Effect =====
const ScrollHeader = {
    init() {
        window.addEventListener('scroll', () => this.onScroll());
    },

    onScroll() {
        if (window.scrollY >= 80) {
            header.classList.add('scroll-header');
        } else {
            header.classList.remove('scroll-header');
        }
    }
};

// ===== Active Nav Link on Scroll =====
const ActiveNavLink = {
    sections: document.querySelectorAll('section[id]'),

    init() {
        window.addEventListener('scroll', () => this.highlight());
    },

    highlight() {
        const scrollY = window.pageYOffset;

        this.sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active-link');
                } else {
                    navLink.classList.remove('active-link');
                }
            }
        });
    }
};

// ===== IntersectionObserver Scroll Reveal =====
const ScrollReveal = {
    init() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                    // Don't unobserve to allow re-animation if needed
                }
            });
        }, observerOptions);

        document.querySelectorAll('[data-aos]').forEach(el => {
            observer.observe(el);
        });
    }
};

// ===== Counter Animation (animateValue) =====
const CounterAnimation = {
    init() {
        const counters = document.querySelectorAll('[data-target]');
        
        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    this.animateValue(entry.target, 0, target, 2000);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        counters.forEach(counter => observer.observe(counter));
    },

    animateValue(element, start, end, duration) {
        const startTimestamp = performance.now();
        
        const step = (currentTimestamp) => {
            const elapsed = currentTimestamp - startTimestamp;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (easeOutCubic)
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * (end - start) + start);
            
            element.textContent = current.toLocaleString('es-BO');
            
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    }
};

// ===== Parallax on Mousemove =====
const ParallaxEffect = {
    shapes: document.querySelectorAll('.shape'),

    init() {
        if (window.innerWidth > 768) {
            document.addEventListener('mousemove', (e) => this.onMouseMove(e));
        }
    },

    onMouseMove(e) {
        const x = (e.clientX - window.innerWidth / 2) / window.innerWidth;
        const y = (e.clientY - window.innerHeight / 2) / window.innerHeight;

        this.shapes.forEach((shape, index) => {
            const speed = (index + 1) * 15;
            const xOffset = x * speed;
            const yOffset = y * speed;
            shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    }
};

// ===== Scroll Progress Bar =====
const ScrollProgressBar = {
    init() {
        window.addEventListener('scroll', () => this.update());
    },

    update() {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = `${progress}%`;
    }
};

// ===== Smooth Scroll for Anchors =====
const SmoothScroll = {
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
};

// ===== Form Submission with Toast Notification =====
const FormHandler = {
    init() {
        if (ctaForm) {
            ctaForm.addEventListener('submit', (e) => this.onSubmit(e));
        }
    },

    onSubmit(e) {
        e.preventDefault();
        
        const emailInput = ctaForm.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (this.validateEmail(email)) {
            this.showToast('¡Registro exitoso! Te contactaremos pronto.');
            emailInput.value = '';
            console.log(`📧 Nuevo registro: ${email}`);
        } else {
            this.showToast('Por favor, ingresa un correo válido.', 'error');
        }
    },

    validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    showToast(message, type = 'success') {
        const toastIcon = toast.querySelector('i');
        const toastText = toast.querySelector('span');
        
        toastText.textContent = message;
        toastIcon.className = type === 'success' 
            ? 'fas fa-check-circle' 
            : 'fas fa-exclamation-circle';
        toastIcon.style.color = type === 'success' ? '#22c55e' : '#ef4444';
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }
};

// ===== Initialize All Modules =====
document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    MobileNav.init();
    ScrollHeader.init();
    ActiveNavLink.init();
    ScrollReveal.init();
    CounterAnimation.init();
    ParallaxEffect.init();
    ScrollProgressBar.init();
    SmoothScroll.init();
    FormHandler.init();

    console.log('✅ LegalTech Bolivia - Todos los módulos inicializados');
});