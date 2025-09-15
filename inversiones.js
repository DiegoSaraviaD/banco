// Mobile menu functionality
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Investment calculator functionality
function updateInvestmentCalculation() {
    const investmentType = document.getElementById('investmentType').value;
    const initialAmount = parseFloat(document.getElementById('initialAmount').value) || 0;
    const monthlyContribution = parseFloat(document.getElementById('monthlyContribution').value) || 0;
    const term = parseInt(document.getElementById('investmentTerm').value);
    const riskProfile = document.getElementById('riskProfile').value;
    
    // Interest rates based on investment type and risk profile
    const rates = {
        deposito: { conservador: 0.065, moderado: 0.075, agresivo: 0.085 },
        fondo: { conservador: 0.08, moderado: 0.10, agresivo: 0.15 },
        mixto: { conservador: 0.075, moderado: 0.095, agresivo: 0.125 },
        cts: { conservador: 0.055, moderado: 0.065, agresivo: 0.07 }
    };
    
    const annualRate = rates[investmentType][riskProfile];
    const monthlyRate = annualRate / 12;
    const months = term * 12;
    
    // Calculate final amount with compound interest
    let finalAmount = initialAmount * Math.pow(1 + annualRate, term);
    
    // Add monthly contributions with compound interest
    if (monthlyContribution > 0) {
        const futureValueAnnuity = monthlyContribution * 
            (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
        finalAmount += futureValueAnnuity;
    }
    
    const totalInvested = initialAmount + (monthlyContribution * months);
    const totalGain = finalAmount - totalInvested;
    const totalReturnPercent = totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0;
    
    // Update display elements
    const finalAmountElement = document.getElementById('finalAmount');
    const totalInvestedElement = document.getElementById('totalInvested');
    const totalGainElement = document.getElementById('totalGain');
    const totalReturnElement = document.getElementById('totalReturn');
    const annualRateElement = document.getElementById('annualRate');
    
    if (finalAmountElement) finalAmountElement.textContent = 'S/ ' + Math.round(finalAmount).toLocaleString();
    if (totalInvestedElement) totalInvestedElement.textContent = 'S/ ' + Math.round(totalInvested).toLocaleString();
    if (totalGainElement) {
        totalGainElement.textContent = 'S/ ' + Math.round(totalGain).toLocaleString();
        totalGainElement.style.color = totalGain > 0 ? '#28a745' : '#dc3545';
    }
    if (totalReturnElement) totalReturnElement.textContent = totalReturnPercent.toFixed(1) + '%';
    if (annualRateElement) annualRateElement.textContent = (annualRate * 100).toFixed(1) + '%';
}

// Market data animation
function animateMarketData() {
    const marketValues = document.querySelectorAll('.market-value');
    marketValues.forEach(value => {
        const finalValue = value.textContent;
        const numValue = parseFloat(finalValue.replace(/[^\d.-]/g, ''));
        let currentValue = 0;
        const increment = numValue / 50;
        
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= numValue) {
                currentValue = numValue;
                clearInterval(timer);
            }
            
            if (finalValue.includes('%')) {
                value.textContent = currentValue.toFixed(1) + '%';
            } else if (finalValue.includes('.')) {
                value.textContent = currentValue.toFixed(2);
            } else {
                value.textContent = Math.round(currentValue).toLocaleString();
            }
        }, 50);
    });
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

// Add interactive effects to product cards
function initProductCardEffects() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            const header = this.querySelector('.product-header');
            if (header) {
                header.style.background = 'linear-gradient(135deg, #0066cc, #004499)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            const header = this.querySelector('.product-header');
            if (header) {
                header.style.background = 'linear-gradient(135deg, #1a1a2e, #16213e)';
            }
        });
    });
}

// Add hover effects to market cards
function initMarketCardEffects() {
    document.querySelectorAll('.market-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.boxShadow = '0 20px 40px rgba(0,102,204,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        });
    });
}

// Add ripple effect to buttons
function initButtonEffects() {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                left: ${x}px;
                top: ${y}px;
                width: ${size}px;
                height: ${size}px;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.remove();
                }
            }, 600);
        });
    });
}

// Add hover effects to risk cards
function initRiskCardEffects() {
    document.querySelectorAll('.risk-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.background = 'rgba(255,255,255,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.background = 'rgba(255,255,255,0.1)';
        });
    });
}

// Simulate real-time market updates
function updateMarketData() {
    const marketCards = document.querySelectorAll('.market-card');
    marketCards.forEach(card => {
        const valueElement = card.querySelector('.market-value');
        const changeElement = card.querySelector('.market-change');
        
        if (!valueElement || !changeElement) return;
        
        // Simulate small random changes
        const currentValue = parseFloat(valueElement.textContent.replace(/[^\d.-]/g, ''));
        const change = (Math.random() - 0.5) * 0.1;
        const newValue = currentValue + change;
        
        // Update display with animation
        valueElement.style.transition = 'all 0.3s ease';
        if (valueElement.textContent.includes('%')) {
            valueElement.textContent = newValue.toFixed(1) + '%';
        } else if (valueElement.textContent.includes('.')) {
            valueElement.textContent = newValue.toFixed(2);
        } else {
            valueElement.textContent = Math.round(newValue).toLocaleString();
        }
        
        // Update change indicator
        const randomChangePercent = (Math.random() * 2).toFixed(2);
        if (change > 0) {
            changeElement.className = 'market-change positive';
            changeElement.textContent = `+${Math.abs(change).toFixed(2)} (+${randomChangePercent}%)`;
        } else {
            changeElement.className = 'market-change negative';
            changeElement.textContent = `-${Math.abs(change).toFixed(2)} (-${randomChangePercent}%)`;
        }
    });
}

// Close mobile menu when clicking on links
function initMobileMenuClose() {
    document.querySelectorAll('.nav-item a').forEach(link => {
        link.addEventListener('click', () => {
            const navMenu = document.getElementById('navMenu');
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        });
    });
}

// Intersection Observer for better performance
function initIntersectionObserver() {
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
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive effects
    initProductCardEffects();
    initMarketCardEffects();
    initButtonEffects();
    initRiskCardEffects();
    initMobileMenuClose();
    initIntersectionObserver();
    
    // Initialize calculator
    updateInvestmentCalculation();
    
    // Start animations after a short delay
    setTimeout(() => {
        animateOnScroll();
        animateMarketData();
    }, 500);
    
    // Update market data every 10 seconds
    setInterval(updateMarketData, 10000);
});

// Add scroll event listener for animations
window.addEventListener('scroll', animateOnScroll);

// Handle window resize for responsive behavior
window.addEventListener('resize', function() {
    // Close mobile menu if window is resized to desktop
    if (window.innerWidth > 768) {
        const navMenu = document.getElementById('navMenu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }
});

// Smooth scrolling for anchor links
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

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});