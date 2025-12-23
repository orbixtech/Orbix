// Inicialização do AOS (Animate on Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true
});

// Loader
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1500);
    }
});

// Efeito de partículas de fundo
const particlesContainer = document.getElementById('particlesBackground');
if (particlesContainer) {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = `${Math.random() * 3 + 1}px`;
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = `rgba(99, 102, 241, ${Math.random() * 0.5 + 0.1})`;
        particle.style.borderRadius = '50%';
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        
        const duration = Math.random() * 20 + 10;
        particle.style.animation = `float ${duration}s infinite ease-in-out`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particlesContainer.appendChild(particle);
    }
}

// Cursor personalizado (com follower)
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;

        setTimeout(() => {
            cursorFollower.style.left = `${e.clientX}px`;
            cursorFollower.style.top = `${e.clientY}px`;
        }, 100);
    });

    const hoverElements = document.querySelectorAll('a, button, .service-card, .tech-item, .founder-card, .product-card, .team-member, .value-card');
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursorFollower.style.transform = 'scale(1.5)';
            element.style.cursor = 'none';
        });

        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursorFollower.style.transform = 'scale(1)';
            element.style.cursor = '';
        });
    });
}

// Menu Hamburguer
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburgerBtn');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            const spans = hamburger.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
});

// Navegação suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header com efeito de transparência no scroll
const header = document.querySelector('.header');
if (header) {
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.style.background = 'rgba(11, 25, 48, 0.9)';
        } else if (currentScroll > lastScroll) {
            header.style.background = 'rgba(11, 25, 48, 0.95)';
        } else {
            header.style.background = 'rgba(11, 25, 48, 0.9)';
        }
        
        lastScroll = currentScroll;
    });
}

// Botões com efeito de ripple
const buttons = document.querySelectorAll('.primary-btn, .secondary-btn, .contact-btn, .submit-btn, .product-btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.className = 'ripple';

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Formulário de contato com validação e animação
const form = document.querySelector('.contact-form');
if (form) {
    const inputs = form.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });

        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('.submit-btn');
        if (submitBtn) {
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Mensagem Enviada!';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    form.reset();
                    
                    inputs.forEach(input => {
                        input.parentElement.classList.remove('focused');
                    });
                }, 2000);
            }, 1500);
        }
    });
}

// Função para criar partículas de transição
function createTransitionParticles() {
    const transitionParticles = document.getElementById('transitionParticles');
    if (!transitionParticles) return;
    
    transitionParticles.innerHTML = '';
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 5 + 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.animationDuration = `${Math.random() * 5 + 3}s`;
        
        transitionParticles.appendChild(particle);
    }
}

// Função para iniciar a transição de página
function startPageTransition(targetUrl) {
    const pageTransition = document.getElementById('pageTransition');
    const transitionProgress = document.getElementById('transitionProgress');
    
    if (!pageTransition || !transitionProgress) return;
    
    createTransitionParticles();
    pageTransition.classList.add('active');
    
    let progress = 0;
    const duration = 1800;
    const startTime = performance.now();
    
    function animateProgress(currentTime) {
        const elapsedTime = currentTime - startTime;
        progress = Math.min((elapsedTime / duration) * 100, 100);
        
        transitionProgress.style.width = `${progress}%`;
        
        if (progress < 100) {
            requestAnimationFrame(animateProgress);
        } else {
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 300);
        }
    }
    
    requestAnimationFrame(animateProgress);
}

// Configurar transições de página
function setupPageTransitions() {
    const links = document.querySelectorAll('a[href="produto.html"], a[href="quemsomos.html"]');
    
    links.forEach(link => {
        if (link.target !== '_blank') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                startPageTransition(this.href);
            });
        }
    });
}

// Substitui o número do WhatsApp
function setupWhatsAppLinks() {
    const whatsappNumber = '5511978073711';
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappLinks.forEach(link => {
        if (link.href.includes('wa.me')) {
            link.href = `https://wa.me/${whatsappNumber}`;
        }
    });
}

// Inicialização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    setupPageTransitions();
    setupWhatsAppLinks();
    createTransitionParticles();
});

// Efeito de digitação para elementos com classe typewriter
function initTypewriter() {
    const typewriterElements = document.querySelectorAll('.typewriter');
    typewriterElements.forEach(() => {
        // Já está sendo animado via CSS, esta função é para extensibilidade
    });
}

// Inicializar quando a página carregar
window.addEventListener('load', initTypewriter);

// Efeito de parallax suave
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.service-card, .tech-item, .team-member, .value-card');
    
    parallaxElements.forEach(element => {
        const speed = 0.03;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Intersection Observer para animações suaves
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observar elementos para animação
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .tech-item, .team-member, .value-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

