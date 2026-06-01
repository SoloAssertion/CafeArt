/* ============================================================================
   PREMIUM CAFE WEBSITE - JAVASCRIPT
   Vanilla JS for responsive behavior, interactions, and mobile/desktop optimization
   ============================================================================ */

// ============================================================================
// MOBILE NAVIGATION
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle hamburger menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// ============================================================================
// NAVBAR SCROLL EFFECT
// ============================================================================

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============================================================================
// ACTIVE NAV LINK TRACKING
// ============================================================================

function updateActiveNavLink() {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        // Get the href and normalize it
        const href = link.getAttribute('href');
        const normalizedHref = href === '/' ? '/' : href.replace(/\.html$/, '');
        const normalizedPage = currentPage === '/' ? '/' : currentPage.replace(/\.html$/, '');
        
        if (normalizedHref === normalizedPage || 
            (normalizedPage === '' && normalizedHref === '/') ||
            (normalizedPage.endsWith(normalizedHref) && normalizedHref !== '/')) {
            link.classList.add('active');
        }
    });
}

// Call on page load and when location changes
updateActiveNavLink();
window.addEventListener('popstate', updateActiveNavLink);

// ============================================================================
// MENU CARD INTERACTIONS
// ============================================================================

function setupMenuCardInteractions() {
    const menuCards = document.querySelectorAll('.menu-card');
    
    menuCards.forEach(card => {
        // Desktop hover effect
        if (!isTouchDevice()) {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        }
        
        // Mobile tap effect
        if (isTouchDevice()) {
            card.addEventListener('click', function(e) {
                // Prevent default if it's a link
                if (e.target.tagName !== 'A') {
                    e.preventDefault();
                }
                
                // Visual feedback
                this.style.borderColor = 'var(--color-terracotta)';
                setTimeout(() => {
                    this.style.borderColor = 'var(--color-light-gray)';
                }, 300);
            });
        }
    });
}

// ============================================================================
// NEWSLETTER FORM HANDLING
// ============================================================================

function setupNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    const messageEl = document.getElementById('newsletterMessage');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        // Basic email validation
        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address.', 'error', messageEl);
            return;
        }
        
        // Simulate form submission
        const button = form.querySelector('button');
        const originalText = button.textContent;
        button.textContent = 'Subscribing...';
        button.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showMessage('✓ Successfully subscribed! Check your email for confirmation.', 'success', messageEl);
            emailInput.value = '';
            button.textContent = originalText;
            button.disabled = false;
        }, 1500);
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showMessage(text, type, element) {
    element.textContent = text;
    element.style.color = type === 'success' ? 'white' : '#ff6b6b';
    element.style.animation = 'fadeIn 0.3s ease-out';
    
    if (type === 'success') {
        setTimeout(() => {
            element.textContent = '';
        }, 4000);
    }
}

// ============================================================================
// SCROLL ANIMATIONS
// ============================================================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe feature cards and testimonial cards
    const animatedElements = document.querySelectorAll('.feature-card, .testimonial-card, .menu-card');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// Add fadeInUp animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ============================================================================
// TOUCH DEVICE DETECTION
// ============================================================================

function isTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

// ============================================================================
// SMOOTH SCROLL POLYFILL FOR OLDER BROWSERS
// ============================================================================

function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================================================
// PERFORMANCE OPTIMIZATION - LAZY LOADING
// ============================================================================

function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// ============================================================================
// RESPONSIVE BEHAVIOR DETECTION
// ============================================================================

function handleResponsiveChanges() {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const isDesktop = window.innerWidth >= 1024;
    
    // Store in window object for use in other functions
    window.deviceType = isMobile ? 'mobile' : (isTablet ? 'tablet' : 'desktop');
    
    // Disable certain hover effects on touch devices
    if (isTouchDevice()) {
        document.body.classList.add('touch-device');
    } else {
        document.body.classList.remove('touch-device');
    }
}

// Listen for window resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResponsiveChanges, 250);
});

// ============================================================================
// ACCESSIBILITY - KEYBOARD NAVIGATION
// ============================================================================

function setupKeyboardNavigation() {
    // Allow Enter key to activate buttons
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const target = document.activeElement;
            if (target.tagName === 'BUTTON' || target.classList.contains('cta-button') || target.classList.contains('link-button')) {
                target.click();
            }
        }
    });
    
    // Allow Escape to close mobile menu
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('navMenu');
            if (navMenu && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });
}

// ============================================================================
// ANALYTICS TRACKING (Optional)
// ============================================================================

function trackPageView() {
    // This can be connected to Google Analytics or similar
    console.log('Page view tracked:', window.location.pathname);
}

function trackEvent(eventName, eventData = {}) {
    // This can be connected to Google Analytics or similar
    console.log('Event tracked:', eventName, eventData);
}

// Track external links
function setupExternalLinkTracking() {
    const links = document.querySelectorAll('a[target="_blank"]');
    links.forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('external_link_click', { url: this.href });
        });
    });
}

// ============================================================================
// INITIALIZATION
// ============================================================================

function init() {
    // Call all setup functions
    setupMenuCardInteractions();
    setupNewsletterForm();
    setupScrollAnimations();
    setupLazyLoading();
    handleResponsiveChanges();
    setupKeyboardNavigation();
    setupExternalLinkTracking();
    trackPageView();
    
    // Log initialization
    console.log('Premium Cafe Website initialized successfully');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// Debounce function for performance
function debounce(func, wait) {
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

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
