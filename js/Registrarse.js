// Validación del formulario y manejo de eventos
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const inputs = document.querySelectorAll('input, select');
    const createAccountBtn = document.querySelector('.create-account-btn');
    const loginLink = document.getElementById('loginLink');

    // Validación en tiempo real
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearErrors);
    });

    // Manejo del envío del formulario
    form.addEventListener('submit', handleFormSubmit);

    // Manejo del enlace de iniciar sesión
    loginLink.addEventListener('click', handleLoginLink);

    // Función para validar campos individuales
    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        const fieldName = field.name;

        // Limpiar errores previos
        clearFieldError(field);

        // Validaciones específicas por campo
        switch(fieldName) {
            case 'nombre':
                if (!value) {
                    showFieldError(field, 'El nombre es requerido');
                } else if (value.length < 2) {
                    showFieldError(field, 'El nombre debe tener al menos 2 caracteres');
                }
                break;

            case 'email':
                if (!value) {
                    showFieldError(field, 'El email es requerido');
                } else if (!isValidEmail(value)) {
                    showFieldError(field, 'Por favor ingresa un email válido');
                }
                break;

            case 'password':
                if (!value) {
                    showFieldError(field, 'La contraseña es requerida');
                } else if (value.length < 6) {
                    showFieldError(field, 'La contraseña debe tener al menos 6 caracteres');
                } else if (!isStrongPassword(value)) {
                    showFieldError(field, 'La contraseña debe contener al menos una letra y un número');
                }
                break;

            case 'institucion':
                if (!value) {
                    showFieldError(field, 'Debes seleccionar una institución');
                }
                break;

            case 'tipoUsuario':
                if (!value) {
                    showFieldError(field, 'Debes seleccionar tu tipo de usuario');
                }
                break;
        }
    }

    // Función para limpiar errores
    function clearErrors() {
        clearFieldError(this);
    }

    // Función para mostrar error en un campo
    function showFieldError(field, message) {
        const formGroup = field.closest('.form-group');
        
        // Remover error existente
        const existingError = formGroup.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }

        // Crear nuevo mensaje de error
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #FF6B6B;
            font-size: 0.85rem;
            margin-top: 5px;
            animation: errorFadeIn 0.3s ease;
        `;

        formGroup.appendChild(errorDiv);
        field.style.borderColor = '#FF6B6B';
    }

    // Función para limpiar error de un campo
    function clearFieldError(field) {
        const formGroup = field.closest('.form-group');
        const errorDiv = formGroup.querySelector('.field-error');
        
        if (errorDiv) {
            errorDiv.remove();
        }
        
        field.style.borderColor = 'rgba(255, 183, 77, 0.3)';
    }

    // Función para validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Función para validar fortaleza de contraseña
    function isStrongPassword(password) {
        const hasLetter = /[a-zA-Z]/.test(password);
        const hasNumber = /\d/.test(password);
        return hasLetter && hasNumber;
    }

    // Función para manejar el envío del formulario
    function handleFormSubmit(e) {
        e.preventDefault();
        
        // Validar todos los campos
        let isValid = true;
        inputs.forEach(input => {
            const event = { target: input };
            validateField(event);
            
            const formGroup = input.closest('.form-group');
            if (formGroup.querySelector('.field-error')) {
                isValid = false;
            }
        });

        if (isValid) {
            // Mostrar loading en el botón
            showLoadingState();
            
            // Simular envío al servidor
            setTimeout(() => {
                showSuccessMessage();
                resetForm();
                hideLoadingState();
            }, 2000);
        } else {
            // Shake animation para errores
            form.style.animation = 'shake 0.6s ease-in-out';
            setTimeout(() => {
                form.style.animation = '';
            }, 600);
        }
    }

    // Función para mostrar estado de carga
    function showLoadingState() {
        createAccountBtn.innerHTML = '<span class="loading-spinner"></span> Creando cuenta...';
        createAccountBtn.disabled = true;
        createAccountBtn.style.opacity = '0.7';
        
        // Agregar estilos para el spinner
        const style = document.createElement('style');
        style.textContent = `
            .loading-spinner {
                display: inline-block;
                width: 16px;
                height: 16px;
                border: 2px solid rgba(255,255,255,0.3);
                border-radius: 50%;
                border-top-color: white;
                animation: spin 1s ease-in-out infinite;
                margin-right: 10px;
            }
            
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }

    // Función para ocultar estado de carga
    function hideLoadingState() {
        createAccountBtn.innerHTML = 'Crear Cuenta';
        createAccountBtn.disabled = false;
        createAccountBtn.style.opacity = '1';
    }

    // Función para mostrar mensaje de éxito
    function showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = '¡Cuenta creada exitosamente! 🎉';
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #4ECDC4, #44A08D);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            font-weight: 600;
            box-shadow: 0 10px 30px rgba(78, 205, 196, 0.3);
            z-index: 1000;
            animation: slideInRight 0.5s ease;
        `;
        
        document.body.appendChild(successDiv);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            successDiv.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                document.body.removeChild(successDiv);
            }, 500);
        }, 3000);
    }

    // Función para resetear el formulario
    function resetForm() {
        form.reset();
        inputs.forEach(input => {
            clearFieldError(input);
        });
    }

    // Función para manejar el enlace de login
    function handleLoginLink(e) {
        e.preventDefault();
        
        // Animación de transición
        const card = document.querySelector('.registration-card');
        card.style.transform = 'scale(0.95) rotateY(180deg)';
        card.style.opacity = '0.5';
        
        setTimeout(() => {
            alert('Redirigiendo a la página de inicio de sesión...');
            // Aquí normalmente redirigiríamos a la página de login
            // window.location.href = 'login.html';
            
            // Restaurar animación
            card.style.transform = 'scale(1) rotateY(0deg)';
            card.style.opacity = '1';
        }, 300);
    }

    // Efectos visuales adicionales
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Agregar animaciones CSS adicionales
    const additionalStyles = document.createElement('style');
    additionalStyles.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes errorFadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        input, select {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
    `;
    document.head.appendChild(additionalStyles);

    // Efecto de partículas en el fondo (opcional)
    createFloatingParticles();

    function createFloatingParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
        `;
        
        document.body.appendChild(particlesContainer);
        
        // Crear partículas
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 6 + 2}px;
                height: ${Math.random() * 6 + 2}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                animation: floatParticle ${Math.random() * 10 + 15}s linear infinite;
                left: ${Math.random() * 100}%;
                top: 100%;
            `;
            
            particlesContainer.appendChild(particle);
        }
        
        // Animación de partículas
        const particleAnimation = document.createElement('style');
        particleAnimation.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(particleAnimation);
    }
});

// Funciones adicionales para mejorar la experiencia
window.addEventListener('resize', function() {
    // Ajustar elementos según el tamaño de pantalla
    const card = document.querySelector('.registration-card');
    if (window.innerWidth < 768) {
        card.style.margin = '10px';
    } else {
        card.style.margin = 'auto';
    }
});

// Prevenir zoom en inputs en dispositivos móviles
document.addEventListener('touchstart', function() {
    const viewportMeta = document.querySelector('meta[name="viewport"]');
    if (viewportMeta) {
        viewportMeta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
    }
});

document.getElementById('tipoUsuario').addEventListener('change', function() {
    const gradoGroup = document.getElementById('gradoGroup');
    const gradoSelect = document.getElementById('grado');
    
    if (this.value === 'estudiante') {
        gradoGroup.style.display = 'block';
        gradoSelect.required = true;
    } else {
        gradoGroup.style.display = 'none';
        gradoSelect.required = false;
        gradoSelect.value = ''; // Limpia la selección
    }
});