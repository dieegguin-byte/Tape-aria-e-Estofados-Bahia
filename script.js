// ===================================
// MOBILE MENU
// ===================================

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu nav a');

// Open mobile menu
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });
}

// Close mobile menu
if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
}

// Close menu when clicking on a link
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenu.classList.remove('active');
    }
});

// ===================================
// FAQ ACCORDION
// ===================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// ===================================
// SMOOTH SCROLLING
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// CONTACT FORM - WHATSAPP REDIRECT
// ===================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;
        
        // Build WhatsApp message
        let whatsappMessage = `Olá! Meu nome é ${name}.\n\n`;
        whatsappMessage += `📱 Telefone: ${phone}\n\n`;
        whatsappMessage += `🛋️ Serviço: ${service}\n\n`;
        
        if (message) {
            whatsappMessage += `📝 Mensagem: ${message}`;
        }
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappURL = `https://wa.me/5561994037524?text=${encodedMessage}`;
        
        // Track form submission
        trackEvent('contact_form_submit', { service: service });
        
        // Open WhatsApp
        window.open(whatsappURL, '_blank');
        
        // Reset form
        contactForm.reset();
    });
}

// ===================================
// WHATSAPP CLICK TRACKING
// ===================================

const whatsappButtons = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]');

whatsappButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Get button context
        const buttonText = button.textContent.trim();
        const buttonLocation = getButtonLocation(button);
        
        // Track click
        trackEvent('whatsapp_click', {
            button_text: buttonText,
            location: buttonLocation
        });
        
        console.log('WhatsApp Click:', {
            text: buttonText,
            location: buttonLocation,
            timestamp: new Date().toISOString()
        });
    });
});

// Helper function to determine button location
function getButtonLocation(button) {
    const closestSection = button.closest('section, header, footer');
    if (closestSection) {
        const sectionId = closestSection.id || closestSection.className.split(' ')[0];
        return sectionId;
    }
    
    if (button.classList.contains('whatsapp-float')) {
        return 'floating_button';
    }
    
    return 'unknown';
}

// ===================================
// EVENT TRACKING FUNCTION
// ===================================

function trackEvent(eventName, eventData = {}) {
    // Console log for debugging
    console.log('Event Tracked:', eventName, eventData);
    
    // You can integrate with Google Analytics, Facebook Pixel, etc.
    // Example for Google Analytics 4:
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
    
    // Example for Facebook Pixel:
    if (typeof fbq !== 'undefined') {
        fbq('track', eventName, eventData);
    }
    
    // Store in localStorage for analytics
    const events = JSON.parse(localStorage.getItem('site_events') || '[]');
    events.push({
        event: eventName,
        data: eventData,
        timestamp: new Date().toISOString()
    });
    
    // Keep only last 50 events
    if (events.length > 50) {
        events.shift();
    }
    
    localStorage.setItem('site_events', JSON.stringify(events));
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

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

// Observe all major sections
const sections = document.querySelectorAll('.service-card, .testimonial-card, .why-card, .portfolio-item, .area-card');

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ===================================
// HEADER SCROLL EFFECT
// ===================================

let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow when scrolled
    if (currentScroll > 50) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// PHONE NUMBER MASK
// ===================================

const phoneInput = document.getElementById('phone');

if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else {
                value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
            }
        }
        
        e.target.value = value;
    });
}

// ===================================
// VISITOR COUNTER (SOCIAL PROOF)
// ===================================

function updateVisitorCount() {
    // Get or initialize visitor count
    let count = parseInt(localStorage.getItem('visitor_count') || '0');
    count++;
    localStorage.setItem('visitor_count', count.toString());
    
    // Simulate realistic visitor count (500 + count)
    const displayCount = 500 + count;
    
    console.log('Visitors this session:', displayCount);
}

// Initialize on page load
updateVisitorCount();

// ===================================
// PAGE LOAD TRACKING
// ===================================

window.addEventListener('load', () => {
    trackEvent('page_load', {
        page: window.location.pathname,
        referrer: document.referrer
    });
    
    console.log('Page loaded successfully');
});

// ===================================
// EXIT INTENT DETECTION (Optional)
// ===================================

let exitIntentShown = false;

document.addEventListener('mouseleave', (e) => {
    if (e.clientY <= 0 && !exitIntentShown && window.innerWidth > 768) {
        exitIntentShown = true;
        
        // Track exit intent
        trackEvent('exit_intent', {
            time_on_page: performance.now()
        });
        
        // Optional: Show exit popup or alert
        console.log('User attempting to leave the page');
        
        // You can add a modal or alert here
        // Example: "Espere! Não perca 10% de desconto!"
    }
});

// ===================================
// SERVICE WORKER REGISTRATION (PWA)
// ===================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when you have a service worker file
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => {
        //         console.log('ServiceWorker registered:', registration);
        //     })
        //     .catch(error => {
        //         console.log('ServiceWorker registration failed:', error);
        //     });
    });
}

// ===================================
// ANALYTICS SUMMARY
// ===================================

// Function to get analytics summary
function getAnalyticsSummary() {
    const events = JSON.parse(localStorage.getItem('site_events') || '[]');
    
    const summary = {
        total_events: events.length,
        whatsapp_clicks: events.filter(e => e.event === 'whatsapp_click').length,
        form_submissions: events.filter(e => e.event === 'contact_form_submit').length,
        page_loads: events.filter(e => e.event === 'page_load').length,
        exit_intents: events.filter(e => e.event === 'exit_intent').length
    };
    
    return summary;
}

// Log analytics summary every 30 seconds (for debugging)
setInterval(() => {
    const summary = getAnalyticsSummary();
    console.log('Analytics Summary:', summary);
}, 30000);

// ===================================
// CONSOLE WELCOME MESSAGE
// ===================================

console.log('%c🛋️ Tapeçaria e Estofados Bahia', 'font-size: 20px; font-weight: bold; color: #1e40af;');
console.log('%cSite otimizado para conversão - Versão 2.0', 'font-size: 14px; color: #10b981;');
console.log('%cPara ver o resumo de analytics, digite: getAnalyticsSummary()', 'font-size: 12px; color: #64748b;');