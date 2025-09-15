// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Update amount display
function updateAmount() {
    const amount = document.getElementById('amount').value;
    document.getElementById('currentAmount').textContent = 'S/ ' + Number(amount).toLocaleString();
}

// Update term display
function updateTerm() {
    const term = document.getElementById('term').value;
    document.getElementById('currentTerm').textContent = term + ' meses';
}

// Loan calculator
function updateCalculation() {
    const loanType = document.getElementById('loanType').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const term = parseInt(document.getElementById('term').value);
    const income = parseFloat(document.getElementById('income').value) || 3000;
    
    // Interest rates based on loan type
    const rates = {
        personal: 0.185,
        vehicular: 0.089,
        hipotecario: 0.065
    };
    
    const annualRate = rates[loanType] || 0.15;
    const monthlyRate = annualRate / 12;
    
    // Calculate monthly payment using PMT formula
    const monthlyPayment = (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                         (Math.pow(1 + monthlyRate, term) - 1);
    
    const totalAmount = monthlyPayment * term;
    const totalInterest = totalAmount - amount;
    const paymentCapacity = (monthlyPayment / income) * 100;
    
    // Update display
    document.getElementById('monthlyPayment').textContent = 'S/ ' + Math.round(monthlyPayment).toLocaleString();
    document.getElementById('totalAmount').textContent = 'S/ ' + Math.round(totalAmount).toLocaleString();
    document.getElementById('totalInterest').textContent = 'S/ ' + Math.round(totalInterest).toLocaleString();
    document.getElementById('interestRate').textContent = (annualRate * 100).toFixed(1) + '%';
    document.getElementById('paymentCapacity').textContent = paymentCapacity.toFixed(1) + '%';
    
    // Update capacity color based on risk
    const capacityElement = document.getElementById('paymentCapacity');
    if (paymentCapacity > 40) {
        capacityElement.style.color = '#dc3545';
    } else if (paymentCapacity > 30) {
        capacityElement.style.color = '#ffc107';
    } else {
        capacityElement.style.color = '#28a745';
    }
}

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

// Initialize interactions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Loan card hover effects
    document.querySelectorAll('.loan-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            const overlay = this.querySelector('.loan-overlay');
            if (overlay) {
                overlay.style.background = 'linear-gradient(135deg, rgba(0, 102, 204, 0.9), rgba(0, 68, 153, 0.9))';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            const overlay = this.querySelector('.loan-overlay');
            if (overlay) {
                overlay.style.background = 'linear-gradient(135deg, rgba(255, 107, 53, 0.8), rgba(247, 147, 30, 0.8))';
            }
        });
    });

    // Button hover effects with ripple
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255,255,255,0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = (e.clientX - this.offsetLeft) + 'px';
            ripple.style.top = (e.clientY - this.offsetTop) + 'px';
            ripple.style.width = ripple.style.height = '20px';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Range input styling
    document.querySelectorAll('.range-input').forEach(input => {
        input.addEventListener('input', function() {
            const value = (this.value - this.min) / (this.max - this.min) * 100;
            this.style.background = `linear-gradient(to right, #0066cc 0%, #0066cc ${value}%, #e1e5e9 ${value}%, #e1e5e9 100%)`;
        });
        
        // Initialize styling
        const value = (input.value - input.min) / (input.max - input.min) * 100;
        input.style.background = `linear-gradient(to right, #0066cc 0%, #0066cc ${value}%, #e1e5e9 ${value}%, #e1e5e9 100%)`;
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-item a').forEach(link => {
        link.addEventListener('click', () => {
            document.getElementById('navMenu').classList.remove('active');
        });
    });

    // Requirement cards interaction
    document.querySelectorAll('.requirement-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.background = 'rgba(255,255,255,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.background = 'rgba(255,255,255,0.1)';
        });
    });

    // Initialize animations and calculations
    animateOnScroll();
    updateCalculation();
});

// Event listeners for scroll and window load
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', () => {
    animateOnScroll();
    updateCalculation();
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);