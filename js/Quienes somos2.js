// Esperar a que cargue el DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleccionar todas las tarjetas del equipo
    const teamCards = document.querySelectorAll('.team-card');
    
    // Añadir efectos de hover mejorados
    teamCards.forEach((card, index) => {
        
        // Efecto de inclinación sutil al hacer hover
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02) rotateX(5deg)';
            this.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotateX(0deg)';
        });
        
        // Efecto de paralaje sutil al mover el mouse
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `translateY(-15px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        // Animación de las habilidades al hacer hover
        const skillTags = card.querySelectorAll('.skill-tag');
        card.addEventListener('mouseenter', function() {
            skillTags.forEach((tag, tagIndex) => {
                setTimeout(() => {
                    tag.style.transform = 'scale(1.1) translateY(-2px)';
                    tag.style.boxShadow = '0 5px 15px rgba(102, 126, 234, 0.4)';
                }, tagIndex * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            skillTags.forEach(tag => {
                tag.style.transform = 'scale(1) translateY(0)';
                tag.style.boxShadow = 'none';
            });
        });
    });
    
    // Efecto de escritura en el título
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = setInterval(() => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typeWriter);
        }
    }, 100);
    
    // Efecto de partículas flotantes en el fondo
    createFloatingParticles();
    
    // Scroll suave para navegación (si se añaden enlaces)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Observer para animaciones al hacer scroll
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
    
    // Observar las tarjetas para animaciones de entrada
    teamCards.forEach(card => {
        observer.observe(card);
    });
    
    // Observer para la tarjeta de Miaudu
    const miauduCard = document.querySelector('.miaudu-card');
    if (miauduCard) {
        observer.observe(miauduCard);
    }
});

// Función para alternar los detalles de Miaudu
function toggleMiauduDetails() {
    const details = document.getElementById('miauduDetails');
    const btn = document.querySelector('.discover-btn');
    const btnText = btn.querySelector('.btn-text');
    const btnIcon = btn.querySelector('.btn-icon');
    
    if (details.classList.contains('active')) {
        details.classList.remove('active');
        btnText.textContent = 'Descubre más';
        btnIcon.textContent = '→';
        btn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
    } else {
        details.classList.add('active');
        btnText.textContent = 'Ocultar detalles';
        btnIcon.textContent = '↑';
        btn.style.background = 'linear-gradient(135deg, #764ba2, #667eea)';
    }
}

// Función para crear partículas flotantes decorativas
function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    
    document.body.appendChild(particleContainer);
    
    // Crear partículas individuales
    for (let i = 0; i < 25; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 2;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        animation: float ${duration}s ${delay}s infinite linear;
    `;
    
    // Añadir keyframes para la animación de flotación
    if (!document.getElementById('particle-animation')) {
        const style = document.createElement('style');
        style.id = 'particle-animation';
        style.textContent = `
            @keyframes float {
                0% {
                    transform: translateY(100vh) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    container.appendChild(particle);
    
    // Remover la partícula después de la animación y crear una nueva
    setTimeout(() => {
        if (particle.parentNode) {
            particle.remove();
            createParticle(container);
        }
    }, (duration + delay) * 1000);
}

// Efectos adicionales para la tarjeta de Miaudu
document.addEventListener('DOMContentLoaded', function() {
    const miauduCard = document.querySelector('.miaudu-card');
    
    if (miauduCard) {
        // Efecto de movimiento suave al hacer hover
        miauduCard.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 50;
            const rotateY = (centerX - x) / 50;
            
            this.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        miauduCard.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
        });
    }
});

// Funciones de utilidad para efectos adicionales
function addGlowEffect(element) {
    element.style.filter = 'drop-shadow(0 0 10px rgba(102, 126, 234, 0.5))';
}

function removeGlowEffect(element) {
    element.style.filter = 'none';
}

// Efecto de loading inicial
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}); {
            skillTags.forEach(tag => {
                tag.style.transform = 'scale(1) translateY(0)';
                tag.style.boxShadow = 'none';
            });
        };
    
    // Efecto de escritura en el título
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = setInterval(() => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typeWriter);
        }
    }, 100);
    
    // Efecto de partículas flotantes en el fondo
    createFloatingParticles();
    
    // Scroll suave para navegación (si se añaden enlaces)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Observer para animaciones al hacer scroll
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
    
    // Observar las tarjetas para animaciones de entrada
    teamCards.forEach(card => {
        observer.observe(card);
    });

// Función para crear partículas flotantes decorativas
function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    
    document.body.appendChild(particleContainer);
    
    // Crear partículas individuales
    for (let i = 0; i < 20; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 2;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        animation: float ${duration}s ${delay}s infinite linear;
    `;
    
    // Añadir keyframes para la animación de flotación
    if (!document.getElementById('particle-animation')) {
        const style = document.createElement('style');
        style.id = 'particle-animation';
        style.textContent = `
            @keyframes float {
                0% {
                    transform: translateY(100vh) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    container.appendChild(particle);
    
    // Remover la partícula después de la animación y crear una nueva
    setTimeout(() => {
        if (particle.parentNode) {
            particle.remove();
            createParticle(container);
        }
    }, (duration + delay) * 1000);
}

// Funciones de utilidad para efectos adicionales
function addGlowEffect(element) {
    element.style.filter = 'drop-shadow(0 0 10px rgba(102, 126, 234, 0.5))';
}

function removeGlowEffect(element) {
    element.style.filter = 'none';
}

// Efecto de loading inicial
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});