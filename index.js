// Banco Nacional - JavaScript Functions
class BancoApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.animateOnLoad();
        this.setupScrollAnimations();
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');
        
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }

        // Close mobile menu when clicking on nav links
        document.querySelectorAll('.nav-item a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        // Login button
        const loginBtn = document.getElementById('loginBtn');
        const loginModal = document.getElementById('loginModal');
        const closeModal = document.querySelector('.close-modal');

        if (loginBtn) {
            loginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showModal(loginModal);
            });
        }

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                this.hideModal(loginModal);
            });
        }

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                this.hideModal(loginModal);
            }
        });

        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin(e);
            });
        }

        // Quick access buttons
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleQuickAction(e.target.dataset.action);
            });
        });

        // Service cards
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.handleServiceClick(e.currentTarget.dataset.service);
            });
        });

        // Open account button
        const openAccountBtn = document.getElementById('openAccountBtn');
        if (openAccountBtn) {
            openAccountBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleOpenAccount();
            });
        }

        // Service card hover effects
        this.setupServiceCardEffects();
    }

    showModal(modal) {
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    hideModal(modal) {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    handleLogin(e) {
        const formData = new FormData(e.target);
        const username = formData.get('username');
        const password = formData.get('password');

        // Simulate login process
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Ingresando...';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');

        // Simulate API call
        setTimeout(() => {
            if (username && password) {
                this.showNotification('¡Bienvenido! Inicio de sesión exitoso.', 'success');
                this.hideModal(document.getElementById('loginModal'));
                
                // Update login button to show user is logged in
                const loginBtn = document.getElementById('loginBtn');
                loginBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg> ${username}`;
                loginBtn.href = '#';
                
                // Reset form
                e.target.reset();
            } else {
                this.showNotification('Por favor complete todos los campos.', 'error');
            }

            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }, 1500);
    }

    handleQuickAction(action) {
        const actions = {
            'consultar-saldos': {
                message: 'Redirigiendo a consulta de saldos...',
                url: '#saldos'
            },
            'transferencias': {
                message: 'Abriendo módulo de transferencias...',
                url: '#transferencias'
            },
            'pagar-servicios': {
                message: 'Cargando pagos de servicios...',
                url: '#pagos'
            },
            'ubicar-agencia': {
                message: 'Buscando agencias cercanas...',
                url: '#agencias'
            }
        };

        const selectedAction = actions[action];
        if (selectedAction) {
            this.showNotification(selectedAction.message, 'success');
            
            // Simulate navigation after delay
            setTimeout(() => {
                console.log(`Navegando a: ${selectedAction.url}`);
                // In a real app, you would navigate here
                // window.location.href = selectedAction.url;
            }, 2000);
        }
    }

    handleServiceClick(service) {
        const services = {
            'cuentas': 'servicios.html',
            'prestamos': 'prestamos.html',
            'inversiones': 'inversiones.html',
            'seguros': 'servicios.html',
            'banca-digital': 'servicios.html',
            'empresas': 'servicios.html'
        };

        const url = services[service];
        if (url) {
            this.animateCardClick(event.currentTarget);
            setTimeout(() => {
                // In a real environment, this would navigate
                console.log(`Navegando a: ${url}`);
                this.showNotification(`Cargando información de ${service}...`, 'success');
                // window.location.href = url;
            }, 300);
        }
    }

    handleOpenAccount() {
        this.showNotification('Redirigiendo al proceso de apertura de cuenta...', 'success');
        setTimeout(() => {
            console.log('Navegando a formulario de apertura de cuenta');
            // window.location.href = 'contacto.html';
        }, 2000);
    }

    animateCardClick(card) {
        card.style.transform = 'scale(0.98)';
        card.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            card.style.transform = '';
        }, 100);
    }

    setupServiceCardEffects() {
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create new notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);

        // Auto remove after 4 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutToRight 0.3s ease forwards';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 4000);
    }

    // Smooth scrolling animation on scroll
    animateOnScroll() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        const windowHeight = window.innerHeight;
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('animate');
            }
        });
    }

    setupScrollAnimations() {
        window.addEventListener('scroll', () => {
            this.animateOnScroll();
        });
    }

    // Hero animation on load
    animateOnLoad() {
        window.addEventListener('load', () => {
            const heroContent = document.querySelector('.hero-content');
            const heroCard = document.querySelector('.hero-card');
            
            if (heroContent) {
                heroContent.style.animation = 'fadeInUp 1s ease forwards';
            }
            
            if (heroCard) {
                heroCard.style.animation = 'fadeInUp 1s ease 0.3s forwards';
            }

            // Initial scroll animation check
            setTimeout(() => {
                this.animateOnScroll();
            }, 100);
        });
    }

    // Utility method to simulate page loading
    simulatePageLoad(buttonElement, targetUrl) {
        if (!buttonElement) return;

        const originalText = buttonElement.textContent;
        buttonElement.textContent = 'Cargando...';
        buttonElement.style.opacity = '0.7';
        buttonElement.style.pointerEvents = 'none';

        setTimeout(() => {
            buttonElement.textContent = originalText;
            buttonElement.style.opacity = '1';
            buttonElement.style.pointerEvents = 'auto';
            
            this.showNotification(`Cargando ${targetUrl}...`, 'success');
            // In real implementation: window.location.href = targetUrl;
        }, 1000);
    }

    // Enhanced button loading effect
    addLoadingEffect(buttons) {
        buttons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                // Only prevent default for buttons without href or with # href
                if (!this.href || this.href.includes('#')) {
                    e.preventDefault();
                    const app = new BancoApp();
                    app.simulatePageLoad(this, this.href);
                }
                // Allow normal navigation for links with real hrefs
            });
        });
    }
}

// CSS Animation for notification slide out
const notificationStyles = `
    @keyframes slideOutToRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new BancoApp();
    
    // Add loading effects to all buttons with href
    const buttonsWithLinks = document.querySelectorAll('.btn, .cta-button, a[href]:not([href="#"])');
    app.addLoadingEffect(buttonsWithLinks);

    // Add some interactive feedback to quick buttons
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    console.log('🏦 Banco Nacional - Sistema inicializado correctamente');
});

// Handle page visibility change (for when user comes back to tab)
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        console.log('¡Bienvenido de vuelta a Banco Nacional!');
    }
});

// Mobile menu toggle function (global)
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Make function globally available
window.toggleMobileMenu = toggleMobileMenu;

// Smooth scrolling animation on scroll (original from HTML)
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    const windowHeight = window.innerHeight;
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
}

// Service card hover effects (original from HTML)
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Quick access buttons functionality
document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Visual effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);

        // Get button text to determine action
        const buttonText = this.textContent.trim();
        
        if (buttonText.includes('Consultar saldos')) {
            showBalanceModal();
        } else if (buttonText.includes('Transferencias')) {
            showTransferModal();
        } else if (buttonText.includes('Pagar servicios')) {
            showPayServicesModal();
        } else if (buttonText.includes('Ubicar agencia')) {
            showBranchLocator();
        }
    });
});

// Show balance modal
function showBalanceModal() {
    showModal('balance', {
        title: 'Consultar Saldos',
        content: `
            <div class="balance-info">
                <h3>Tus Cuentas</h3>
                <div class="account-item">
                    <span class="account-name">Cuenta de Ahorros **** 1234</span>
                    <span class="account-balance">S/ 5,420.50</span>
                </div>
                <div class="account-item">
                    <span class="account-name">Cuenta Corriente **** 5678</span>
                    <span class="account-balance">S/ 2,150.75</span>
                </div>
                <div class="account-item">
                    <span class="account-name">Tarjeta de Crédito **** 9012</span>
                    <span class="account-balance credit">Disponible: S/ 3,500.00</span>
                </div>
                <p class="info-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg> Para ver movimientos detallados, ingresa a tu banca digital</p>
            </div>
        `,
        buttons: `
            <button class="btn btn-primary" onclick="closeModal()">Entendido</button>
            <button class="btn btn-secondary" onclick="alert('Redirigiendo a banca digital...')">Ver más detalles</button>
        `
    });
}

// Show transfer modal
function showTransferModal() {
    showModal('transfer', {
        title: 'Realizar Transferencia',
        content: `
            <form id="transferForm">
                <div class="form-group">
                    <label>Cuenta origen:</label>
                    <select class="form-control">
                        <option>Cuenta Ahorros **** 1234 - S/ 5,420.50</option>
                        <option>Cuenta Corriente **** 5678 - S/ 2,150.75</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Número de cuenta destino:</label>
                    <input type="text" class="form-control" placeholder="Ej: 123-456789-0-12" required>
                </div>
                <div class="form-group">
                    <label>Monto:</label>
                    <input type="number" class="form-control" placeholder="0.00" min="1" required>
                </div>
                <div class="form-group">
                    <label>Concepto:</label>
                    <input type="text" class="form-control" placeholder="Descripción de la transferencia">
                </div>
            </form>
        `,
        buttons: `
            <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
            <button class="btn btn-primary" onclick="processTransfer()">Transferir</button>
        `
    });
}

// Show pay services modal
function showPayServicesModal() {
    showModal('payServices', {
        title: 'Pagar Servicios',
        content: `
            <div class="services-grid-modal">
                <div class="service-option" onclick="payService('luz')">
                    <div class="service-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg></div>
                    <span>Luz</span>
                </div>
                <div class="service-option" onclick="payService('agua')">
                    <div class="service-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8zM7.83 14c.37 0 .67.26.74.62.41 2.22 2.28 2.98 3.64 2.87.43-.02.79.32.79.75 0 .4-.32.73-.72.75-2.13.13-4.62-1.09-5.19-4.12-.06-.3.16-.59.46-.67.05-.01.1-.02.15-.02z"/></svg></div>
                    <span>Agua</span>
                </div>
                <div class="service-option" onclick="payService('internet')">
                    <div class="service-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg></div>
                    <span>Internet</span>
                </div>
                <div class="service-option" onclick="payService('telefono')">
                    <div class="service-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg></div>
                    <span>Teléfono</span>
                </div>
                <div class="service-option" onclick="payService('cable')">
                    <div class="service-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5l-1 1v1h8v-1l-1-1h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 12H3V5h18v10zm-10-8v6l5-3-5-3z"/></svg></div>
                    <span>TV Cable</span>
                </div>
                <div class="service-option" onclick="payService('gas')">
                    <div class="service-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.66 7.93L12 2.27 6.34 7.93c-3.12 3.12-3.12 8.19 0 11.31C7.9 20.8 9.95 21.58 12 21.58c2.05 0 4.1-.78 5.66-2.34 3.12-3.12 3.12-8.19 0-11.31zM12 19.59c-1.6 0-3.11-.62-4.24-1.76C6.62 16.69 6 15.19 6 13.59s.62-3.11 1.76-4.24L12 5.1v14.49z"/></svg></div>
                    <span>Gas</span>
                </div>
            </div>
            <p class="info-note">Selecciona el servicio que deseas pagar</p>
        `,
        buttons: `
            <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
        `
    });
}

// Show branch locator
function showBranchLocator() {
    showModal('branchLocator', {
        title: 'Ubicar Agencias',
        content: `
            <div class="branch-locator">
                <div class="form-group">
                    <label>Buscar por ubicación:</label>
                    <input type="text" class="form-control" placeholder="Ingresa tu distrito o dirección" id="locationInput">
                    <button class="btn btn-primary btn-small" onclick="searchBranches()"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg> Buscar</button>
                </div>
                
                <div class="branches-list">
                    <h4>Agencias cercanas:</h4>
                    <div class="branch-item">
                        <strong>Agencia San Isidro</strong>
                        <p><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> Av. Javier Prado Este 492, San Isidro</p>
                        <p><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z"/></svg> Lun-Vie: 9:00-18:00 | Sáb: 9:00-13:00</p>
                        <button class="btn btn-outline btn-small" onclick="getBranchDirections('san-isidro')">Cómo llegar</button>
                    </div>
                    <div class="branch-item">
                        <strong>Agencia Miraflores</strong>
                        <p><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> Av. Larco 345, Miraflores</p>
                        <p><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z"/></svg> Lun-Vie: 9:00-18:00 | Sáb: 9:00-13:00</p>
                        <button class="btn btn-outline btn-small" onclick="getBranchDirections('miraflores')">Cómo llegar</button>
                    </div>
                    <div class="branch-item">
                        <strong>Agencia La Molina</strong>
                        <p><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> Av. Javier Prado Este 4200, La Molina</p>
                        <p><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z"/></svg> Lun-Vie: 9:00-18:00 | Sáb: 9:00-13:00</p>
                        <button class="btn btn-outline btn-small" onclick="getBranchDirections('la-molina')">Cómo llegar</button>
                    </div>
                </div>
            </div>
        `,
        buttons: `
            <button class="btn btn-secondary" onclick="closeModal()">Cerrar</button>
        `
    });
}

// Generic modal system
function showModal(type, options) {
    // Remove existing modal
    const existingModal = document.querySelector('.custom-modal');
    if (existingModal) {
        existingModal.remove();
    }

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'custom-modal';
    modal.innerHTML = `
        <div class="custom-modal-content">
            <div class="custom-modal-header">
                <h2>${options.title}</h2>
                <span class="close-modal" onclick="closeModal()">&times;</span>
            </div>
            <div class="custom-modal-body">
                ${options.content}
            </div>
            <div class="custom-modal-footer">
                ${options.buttons}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function closeModal() {
    const modal = document.querySelector('.custom-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Supporting functions
function processTransfer() {
    const form = document.getElementById('transferForm');
    const formData = new FormData(form);
    
    // Simple validation
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            input.style.borderColor = '#0066cc';
        }
    });
    
    if (isValid) {
        closeModal();
        showNotification('<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Transferencia procesada exitosamente', 'success');
    } else {
        showNotification('<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg> Por favor completa todos los campos requeridos', 'error');
    }
}

function payService(serviceType) {
    closeModal();
    showNotification(`<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 2v12h16V6H4zm2 2h12v2H6V8zm0 4h8v2H6v-2z"/></svg> Abriendo módulo de pago para ${serviceType}...`, 'success');
    setTimeout(() => {
        showNotification(`Redirigiendo al pago de ${serviceType}`, 'info');
    }, 2000);
}

function searchBranches() {
    const location = document.getElementById('locationInput').value;
    if (location.trim()) {
        showNotification(`<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg> Buscando agencias cerca de: ${location}`, 'info');
    } else {
        showNotification('<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> Por favor ingresa una ubicación', 'warning');
    }
}

function getBranchDirections(branch) {
    showNotification(`<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 5px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> Abriendo direcciones para la agencia ${branch}`, 'success');
    // Aquí podrías integrar con Google Maps o similar
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);

    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutToRight 0.3s ease forwards';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 4000);
}

// Event listeners (original from HTML)
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Hero animation on load (original from HTML)
window.addEventListener('load', function() {
    const heroContent = document.querySelector('.hero-content');
    const heroCard = document.querySelector('.hero-card');
    
    heroContent.style.animation = 'fadeInUp 1s ease forwards';
    heroCard.style.animation = 'fadeInUp 1s ease 0.3s forwards';
});

// Close mobile menu when clicking on a link (original from HTML)
document.querySelectorAll('.nav-item a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navMenu').classList.remove('active');
    });
});

// Add loading animation to buttons (original from HTML)
document.querySelectorAll('.btn, .cta-button').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Only add animation effect, don't prevent navigation
        if (this.href && !this.href.includes('#')) {
            this.style.transform = 'scale(0.98)';
            this.style.opacity = '0.8';
            // Allow normal navigation to proceed
        }
    });
});

// Global button functions for all pages
window.showMoreInfo = function(serviceType) {
    const info = {
        'cuenta-ahorro': 'Nuestra cuenta de ahorro ofrece una tasa de interés competitiva del 3.5% anual, sin comisiones por mantenimiento y acceso 24/7 a través de nuestra banca digital.',
        'cuenta-corriente': 'Cuenta corriente con tarjeta de débito gratuita, transferencias ilimitadas y acceso a más de 200 cajeros automáticos en todo el país.',
        'tarjeta-credito': 'Tarjeta de crédito con hasta 45 días sin intereses, programa de puntos que se canjean por millas, descuentos exclusivos y seguro de compras.',
        'banca-digital': 'Aplicación móvil con transferencias instantáneas, pago de servicios, consulta de saldos, bloqueo de tarjetas y notificaciones en tiempo real.',
        'prestamo-personal': 'Préstamos personales desde $5,000 hasta $50,000 con tasas desde 12% anual, aprobación en 24 horas y sin aval para montos menores a $15,000.',
        'prestamo-hipotecario': 'Crédito hipotecario con tasa fija desde 8.5% anual, financiamiento hasta el 90% del valor de la propiedad y plazo hasta 30 años.',
        'inversion-fondos': 'Fondos de inversión con rendimientos históricos del 8-12% anual, diversificación automática y liquidez diaria.',
        'seguro-vida': 'Seguro de vida con cobertura hasta $500,000, primas desde $25 mensuales y cobertura por muerte natural y accidental.'
    };
    
    const message = info[serviceType] || 'Información detallada disponible. Contáctanos para más detalles.';
    showNotification(message, 'info');
};

window.showComparison = function(serviceType) {
    const comparisons = {
        'tarjetas': 'Compara nuestras tarjetas: Clásica (sin anualidad), Gold (2x puntos), Platinum (acceso a salas VIP) y Black (concierge 24/7).',
        'cuentas': 'Compara: Ahorro (3.5% interés), Corriente (sin comisiones), Premium (asesor personal) y Empresarial (múltiples usuarios).',
        'prestamos': 'Compara: Personal (12-18%), Hipotecario (8.5-12%), Vehicular (9-15%) y Educativo (6-10% con garantía estatal).',
        'inversiones': 'Compara: Fondos conservadores (4-6%), Moderados (6-10%), Agresivos (10-15%) y CTS (3.5% garantizado).'
    };
    
    const message = comparisons[serviceType] || 'Comparación de productos disponible. Visita nuestras oficinas para más detalles.';
    showNotification(message, 'info');
};

window.showTutorial = function(serviceType) {
    const tutorials = {
        'banca-digital': 'Tutorial: 1) Descarga la app, 2) Regístrate con tu cédula, 3) Activa tu cuenta, 4) Configura tu PIN, 5) ¡Listo para usar!',
        'transferencias': 'Tutorial: 1) Selecciona "Transferir", 2) Ingresa el número de cuenta, 3) Confirma los datos, 4) Autoriza con tu PIN, 5) ¡Transferencia exitosa!',
        'pago-servicios': 'Tutorial: 1) Ve a "Pagar servicios", 2) Selecciona el servicio, 3) Ingresa tu número de contrato, 4) Confirma el monto, 5) ¡Pago realizado!'
    };
    
    const message = tutorials[serviceType] || 'Tutorial paso a paso disponible. Contáctanos para una demostración personalizada.';
    showNotification(message, 'success');
};

window.showDemo = function(serviceType) {
    const demos = {
        'banca-digital': 'Demo interactivo disponible. Simula transferencias, consultas de saldo y pagos de servicios en tiempo real.',
        'inversiones': 'Simulador de inversiones: Ingresa el monto y plazo, ve proyecciones de rendimiento y compara diferentes opciones.',
        'prestamos': 'Calculadora de préstamos: Simula cuotas, intereses totales y plazos según tu perfil crediticio.'
    };
    
    const message = demos[serviceType] || 'Demo interactivo disponible. Visita nuestras oficinas para una demostración personalizada.';
    showNotification(message, 'success');
};

window.showSimulator = function(type) {
    const simulators = {
        'prestamo': 'Simulador de préstamos: Calcula cuotas mensuales, intereses totales y plazos según el monto solicitado.',
        'inversion': 'Simulador de inversiones: Proyecta rendimientos futuros basados en montos, plazos y perfiles de riesgo.',
        'hipotecario': 'Simulador hipotecario: Calcula cuotas mensuales, enganche requerido y capacidad de pago.'
    };
    
    const message = simulators[type] || 'Simulador disponible. Contáctanos para acceder a nuestras herramientas de cálculo.';
    showNotification(message, 'info');
};

// Export for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BancoApp;
}