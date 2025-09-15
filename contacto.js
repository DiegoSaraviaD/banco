// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Form validation
function validateForm() {
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('show');
    });
    document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
        input.classList.remove('error');
    });
    
    // Validate first name
    const firstName = document.getElementById('firstName');
    if (!firstName.value.trim()) {
        showError('firstName', 'firstNameError');
        isValid = false;
    }
    
    // Validate last name
    const lastName = document.getElementById('lastName');
    if (!lastName.value.trim()) {
        showError('lastName', 'lastNameError');
        isValid = false;
    }
    
    // Validate email
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
        showError('email', 'emailError');
        isValid = false;
    }
    
    // Validate phone
    const phone = document.getElementById('phone');
    const phoneRegex = /^\d{9}$/;
    if (!phone.value.trim() || !phoneRegex.test(phone.value.replace(/\D/g, ''))) {
        showError('phone', 'phoneError');
        isValid = false;
    }
    
    // Validate subject
    const subject = document.getElementById('subject');
    if (!subject.value) {
        showError('subject', 'subjectError');
        isValid = false;
    }
    
    // Validate message
    const message = document.getElementById('message');
    if (!message.value.trim() || message.value.length < 10) {
        showError('message', 'messageError');
        isValid = false;
    }
    
    return isValid;
}

function showError(inputId, errorId) {
    document.getElementById(inputId).classList.add('error');
    document.getElementById(errorId).classList.add('show');
}

// Form submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Simulate form submission
                const submitBtn = document.querySelector('.submit-btn');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Enviando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    document.getElementById('successMessage').classList.add('show');
                    document.getElementById('contactForm').reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        document.getElementById('successMessage').classList.remove('show');
                    }, 5000);
                }, 2000);
            }
        });
    }
});

// FAQ functionality
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.faq-question').forEach((question, index) => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('.icon');
            
            // Close other FAQs
            document.querySelectorAll('.faq-question').forEach(otherQuestion => {
                if (otherQuestion !== this) {
                    otherQuestion.classList.remove('active');
                    otherQuestion.querySelector('.icon').style.transform = 'rotate(0deg)';
                    otherQuestion.nextElementSibling.classList.remove('active');
                }
            });
            
            // Toggle current FAQ
            this.classList.toggle('active');
            answer.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                icon.style.transform = 'rotate(45deg)';
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
        });

        // Keyboard navigation for FAQ
        question.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                const nextQuestion = document.querySelectorAll('.faq-question')[index + 1];
                if (nextQuestion) nextQuestion.focus();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prevQuestion = document.querySelectorAll('.faq-question')[index - 1];
                if (prevQuestion) prevQuestion.focus();
            }
        });
    });
});

// Smooth scrolling animation on scroll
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

// Card hover effects
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.info-card, .location-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Emergency cards hover effect
    document.querySelectorAll('.emergency-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.background = 'rgba(255,255,255,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.background = 'rgba(255,255,255,0.1)';
        });
    });
});

// Form input focus effects
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
            // Clear error on blur if field is now valid
            if (this.value.trim()) {
                this.classList.remove('error');
                const errorElement = this.parentElement.querySelector('.error-message');
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            }
        });
    });

    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length <= 9) {
                this.value = value;
            } else {
                this.value = value.slice(0, 9);
            }
        });
    }
});

// Emergency phone click to call
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.emergency-phone').forEach(phone => {
        phone.addEventListener('click', function() {
            const phoneNumber = this.textContent.replace(/\D/g, '');
            if (phoneNumber) {
                window.location.href = `tel:+51${phoneNumber}`;
            }
        });
        
        phone.style.cursor = 'pointer';
        phone.title = 'Hacer llamada';
    });
});

// Social links hover effect
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Copy to clipboard functionality for phone numbers and emails
function addCopyFunctionality() {
    document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]').forEach(link => {
        link.addEventListener('click', function(e) {
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                const text = this.textContent;
                navigator.clipboard.writeText(text).then(() => {
                    // Show temporary tooltip
                    const tooltip = document.createElement('div');
                    tooltip.textContent = 'Copiado!';
                    tooltip.style.cssText = `
                        position: absolute;
                        background: #333;
                        color: white;
                        padding: 5px 10px;
                        border-radius: 5px;
                        font-size: 12px;
                        z-index: 1000;
                        top: ${e.clientY - 30}px;
                        left: ${e.clientX}px;
                        pointer-events: none;
                    `;
                    document.body.appendChild(tooltip);
                    
                    setTimeout(() => {
                        if (document.body.contains(tooltip)) {
                            document.body.removeChild(tooltip);
                        }
                    }, 2000);
                }).catch(() => {
                    console.log('Copy failed');
                });
            }
        });
        
        const originalTitle = link.title || '';
        link.title = originalTitle + (originalTitle ? ' ' : '') + '(Ctrl+Click para copiar)';
    });
}

// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.submit-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = 20;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                left: ${e.clientX - rect.left - size/2}px;
                top: ${e.clientY - rect.top - size/2}px;
                width: ${size}px;
                height: ${size}px;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (this.contains(ripple)) {
                    this.removeChild(ripple);
                }
            }, 600);
        });
    });
});

// Form field auto-complete suggestions
document.addEventListener('DOMContentLoaded', function() {
    const emailSuggestions = ['gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com'];
    const emailInput = document.getElementById('email');
    
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            const value = this.value;
            const atIndex = value.indexOf('@');
            
            if (atIndex > 0 && atIndex < value.length - 1) {
                const domain = value.substring(atIndex + 1);
                const suggestion = emailSuggestions.find(s => s.startsWith(domain.toLowerCase()));
                
                if (suggestion && domain.length < suggestion.length) {
                    this.setAttribute('placeholder', `${value.substring(0, atIndex + 1)}${suggestion}`);
                }
            } else {
                this.setAttribute('placeholder', 'correo@ejemplo.com');
            }
        });
    }
});

// Intersection Observer for better performance
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all animate-on-scroll elements
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
});

// Event listeners
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', () => {
    animateOnScroll();
    
    // Add loading effect
    document.body.classList.add('loaded');
    document.body.style.opacity = '1';
    
    // Initialize copy functionality
    addCopyFunctionality();
});

// Close mobile menu when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.nav-item a').forEach(link => {
        link.addEventListener('click', () => {
            document.getElementById('navMenu').classList.remove('active');
        });
    });
});

// Auto-scroll to form if there's a hash in URL
window.addEventListener('load', function() {
    if (window.location.hash === '#contact') {
        const formContainer = document.querySelector('.contact-form-container');
        if (formContainer) {
            formContainer.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }
});

// Add CSS for ripple animation dynamically
document.addEventListener('DOMContentLoaded', function() {
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
});

// Escape key to close mobile menu
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('navMenu');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    }
});

// Click outside to close mobile menu
document.addEventListener('click', function(e) {
    const navMenu = document.getElementById('navMenu');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    if (navMenu && navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !menuBtn.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// Form reset function
function resetForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.reset();
        
        // Clear all error states
        document.querySelectorAll('.error-message').forEach(error => {
            error.classList.remove('show');
        });
        document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
            input.classList.remove('error');
        });
        
        // Hide success message
        const successMessage = document.getElementById('successMessage');
        if (successMessage) {
            successMessage.classList.remove('show');
        }
    }
}

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Performance optimization: Debounce scroll events
let scrollTimeout;
function debouncedAnimateOnScroll() {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(animateOnScroll, 10);
}

// Replace direct scroll listener with debounced version for better performance
window.removeEventListener('scroll', animateOnScroll);
window.addEventListener('scroll', debouncedAnimateOnScroll, { passive: true });