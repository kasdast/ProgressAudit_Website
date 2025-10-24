/*
   Progress Audit Website JavaScript
   Handles interactive functionality including navigation, form handling, and user interactions
*/

// ===== DOCUMENT READY AND INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeContactForm();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeFAQ();
    initializeLanguageSwitcher();
    console.log('Progress Audit website initialized successfully');
});

// ===== MOBILE NAVIGATION FUNCTIONALITY =====
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target) || hamburger.contains(event.target);
            
            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Add active class to current nav item based on scroll position
    initializeNavHighlight();
}

// ===== NAVIGATION HIGHLIGHT ON SCROLL =====
function initializeNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNavigation() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Add CSS for active nav state if not already defined
    if (!document.querySelector('#nav-active-styles')) {
        const style = document.createElement('style');
        style.id = 'nav-active-styles';
        style.textContent = `
            .nav-link.active {
                color: var(--primary-color);
                background-color: var(--gray-100);
            }
        `;
        document.head.appendChild(style);
    }

    window.addEventListener('scroll', highlightNavigation);
    highlightNavigation(); // Run once on load
}

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') {
                return;
            }
            
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                e.preventDefault();
                
                const headerOffset = 80; // Account for fixed header
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== LANGUAGE SWITCHER FUNCTIONALITY =====
function initializeLanguageSwitcher() {
    const langButton = document.getElementById('langButton');
    const langDropdown = document.getElementById('langDropdown');
    const langOptions = document.querySelectorAll('.lang-option');
    const currentLangSpan = document.querySelector('.current-lang');
    const languageSwitcher = document.querySelector('.language-switcher');
    
    // Language translations
    const translations = {
        en: {
            home: 'Home',
            services: 'Services',
            about: 'About Us',
            contact: 'Contact',
            heroTitle: 'Professional Auditing Services',
            heroSubtitle: 'Comprehensive audit solutions for your business success',
            langCode: 'EN'
        },
        ru: {
            home: 'Главная',
            services: 'Услуги',
            about: 'О нас',
            contact: 'Контакты',
            heroTitle: 'Профессиональные аудиторские услуги',
            heroSubtitle: 'Комплексные аудиторские решения для успеха вашего бизнеса',
            langCode: 'RU'
        },
        ky: {
            home: 'Башкы бет',
            services: 'Кызматтар',
            about: 'Биз жөнүндө',
            contact: 'Байланыш',
            heroTitle: 'Кесиптик аудиторлук кызматтары',
            heroSubtitle: 'Бизнесиңиздин ийгилиги үчүн комплекстүү аудиторлук чечимдери',
            langCode: 'KY'
        }
    };
    
    // Get current language from localStorage or default to English
    let currentLang = localStorage.getItem('preferredLanguage') || 'en';
    
    // Initialize language switcher
    if (langButton && langDropdown && languageSwitcher) {
        // Set initial language
        updateLanguage(currentLang);
        
        // Toggle dropdown
        langButton.addEventListener('click', function(e) {
            e.stopPropagation();
            languageSwitcher.classList.toggle('active');
            
            // Update aria-expanded for accessibility
            const isExpanded = languageSwitcher.classList.contains('active');
            langButton.setAttribute('aria-expanded', isExpanded);
        });
        
        // Keyboard navigation
        langButton.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                langButton.click();
            } else if (e.key === 'Escape') {
                languageSwitcher.classList.remove('active');
                langButton.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Handle language selection
        langOptions.forEach(option => {
            option.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const selectedLang = this.getAttribute('data-lang');
                if (selectedLang !== currentLang) {
                    currentLang = selectedLang;
                    updateLanguage(selectedLang);
                    localStorage.setItem('preferredLanguage', selectedLang);
                }
                
                languageSwitcher.classList.remove('active');
            });
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(event) {
            if (!languageSwitcher.contains(event.target)) {
                languageSwitcher.classList.remove('active');
            }
        });
    }
    
    function updateLanguage(lang) {
        const translation = translations[lang];
        if (!translation) return;
        
        // Update current language display
        if (currentLangSpan) {
            currentLangSpan.textContent = translation.langCode;
        }
        
        // Update navigation links with smooth transition
        const navLinks = document.querySelectorAll('.nav-link');
        const navTargets = ['home', 'services', 'about', 'contact'];
        
        navLinks.forEach((link, index) => {
            if (navTargets[index] && translation[navTargets[index]]) {
                // Add a subtle fade effect during language change
                link.style.opacity = '0.7';
                setTimeout(() => {
                    link.textContent = translation[navTargets[index]];
                    link.style.opacity = '1';
                }, 150);
            }
        });
        
        // Update hero section if available
        const heroTitle = document.querySelector('.hero-content h1, .hero h1, h1');
        const heroSubtitle = document.querySelector('.hero-content p, .hero p, .hero .subtitle');
        
        if (heroTitle && translation.heroTitle) {
            heroTitle.textContent = translation.heroTitle;
        }
        
        if (heroSubtitle && translation.heroSubtitle) {
            heroSubtitle.textContent = translation.heroSubtitle;
        }
        
        // Update page title
        if (translation.heroTitle) {
            document.title = `Progress Audit - ${translation.heroTitle}`;
        }
        
        // Update active state in dropdown
        langOptions.forEach(option => {
            option.classList.remove('active');
            if (option.getAttribute('data-lang') === lang) {
                option.classList.add('active');
            }
        });
        
        // Update document language attribute
        document.documentElement.setAttribute('lang', lang);
    }
}

// ===== CONTACT FORM HANDLING =====
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });

        // Add real-time validation
        const formInputs = contactForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
}

// ===== FORM VALIDATION =====
function validateField(field) {
    const fieldName = field.name;
    const fieldValue = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Remove existing error styling
    clearFieldError(field);

    // Required field validation
    if (field.hasAttribute('required') && !fieldValue) {
        isValid = false;
        errorMessage = `${getFieldLabel(field)} is required.`;
    }
    
    // Email validation
    else if (fieldName === 'email' && fieldValue) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(fieldValue)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address.';
        }
    }
    
    // Phone validation (optional but if provided, should be valid)
    else if (fieldName === 'phone' && fieldValue) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(fieldValue.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number.';
        }
    }

    // Show error if validation failed
    if (!isValid) {
        showFieldError(field, errorMessage);
    }

    return isValid;
}

// ===== FORM HELPER FUNCTIONS =====
function getFieldLabel(field) {
    const label = field.parentElement.querySelector('label');
    return label ? label.textContent.replace('*', '').trim() : field.name;
}

function showFieldError(field, message) {
    field.style.borderColor = 'var(--danger-color)';
    
    // Remove existing error message
    const existingError = field.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add error message
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = 'var(--danger-color)';
    errorElement.style.fontSize = 'var(--font-size-sm)';
    errorElement.style.marginTop = 'var(--spacing-1)';
    errorElement.textContent = message;
    
    field.parentElement.appendChild(errorElement);
}

function clearFieldError(field) {
    field.style.borderColor = '';
    const errorMessage = field.parentElement.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// ===== FORM SUBMISSION HANDLER =====
function handleFormSubmission(form) {
    const formData = new FormData(form);
    const formObject = {};
    let isFormValid = true;

    // Validate all fields
    const formInputs = form.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
        formObject[input.name] = input.value;
    });

    if (!isFormValid) {
        showFormMessage('Please correct the errors above and try again.', 'error');
        return;
    }

    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Simulate form submission (replace with actual submission logic)
    setTimeout(() => {
        try {
            // TODO: Replace this with actual form submission to your server
            console.log('Form submission data:', formObject);
            
            // For now, show success message
            showFormMessage('Thank you for your message! We will get back to you within 24 hours.', 'success');
            form.reset();
            
        } catch (error) {
            console.error('Form submission error:', error);
            showFormMessage('Sorry, there was an error sending your message. Please try again or contact us directly.', 'error');
        } finally {
            // Reset button state
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
        }
    }, 2000);
}

// ===== FORM MESSAGE DISPLAY =====
function showFormMessage(message, type) {
    const form = document.getElementById('contact-form');
    
    // Remove existing message
    const existingMessage = form.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = 'form-message';
    messageElement.style.padding = 'var(--spacing-4)';
    messageElement.style.marginBottom = 'var(--spacing-4)';
    messageElement.style.borderRadius = 'var(--border-radius)';
    messageElement.style.fontSize = 'var(--font-size-sm)';
    messageElement.style.fontWeight = '500';
    messageElement.textContent = message;

    if (type === 'success') {
        messageElement.style.backgroundColor = '#d1fae5';
        messageElement.style.color = '#065f46';
        messageElement.style.border = '1px solid #a7f3d0';
    } else {
        messageElement.style.backgroundColor = '#fee2e2';
        messageElement.style.color = '#991b1b';
        messageElement.style.border = '1px solid #fca5a5';
    }

    // Insert message at the beginning of the form
    form.insertBefore(messageElement, form.firstChild);

    // Auto-remove success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            if (messageElement && messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    }
}

// ===== SCROLL ANIMATIONS =====
function initializeAnimations() {
    // Simple intersection observer for fade-in animations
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

    // Observe service cards and other elements for animation
    const animateElements = document.querySelectorAll('.service-card, .about-content, .contact-form, .stat-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Add CSS for animations if not already defined
    if (!document.querySelector('#animation-styles')) {
        const style = document.createElement('style');
        style.id = 'animation-styles';
        style.textContent = `
            .service-card,
            .about-content,
            .contact-form,
            .stat-item {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.6s ease-out, transform 0.6s ease-out;
            }
            
            .animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            @media (prefers-reduced-motion: reduce) {
                .service-card,
                .about-content,
                .contact-form,
                .stat-item {
                    opacity: 1;
                    transform: none;
                    transition: none;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== FAQ ACCORDION FUNCTIONALITY =====
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = question.querySelector('i');
        
        if (question && answer && icon) {
            // Initially hide all answers
            answer.style.maxHeight = '0';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.4s ease-out, padding 0.4s ease-out';
            answer.style.padding = '0 20px';
            
            // Add click event to question
            question.addEventListener('click', function() {
                const isOpen = answer.style.maxHeight !== '0px' && answer.style.maxHeight !== '';
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        const otherIcon = otherItem.querySelector('.faq-question i');
                        
                        if (otherAnswer && otherIcon) {
                            otherAnswer.style.maxHeight = '0';
                            otherAnswer.style.padding = '0 20px';
                            otherIcon.classList.remove('fa-minus');
                            otherIcon.classList.add('fa-plus');
                            otherItem.classList.remove('active');
                        }
                    }
                });
                
                // Toggle current item
                if (isOpen) {
                    // Close current item
                    answer.style.maxHeight = '0';
                    answer.style.padding = '0 20px';
                    icon.classList.remove('fa-minus');
                    icon.classList.add('fa-plus');
                    item.classList.remove('active');
                } else {
                    // Open current item - first set padding, then calculate height
                    answer.style.padding = '16px 20px';
                    answer.style.maxHeight = (answer.scrollHeight + 40) + 'px'; // Add extra space for padding
                    icon.classList.remove('fa-plus');
                    icon.classList.add('fa-minus');
                    item.classList.add('active');
                    
                    // Double-check height after a brief delay to ensure content is measured properly
                    setTimeout(() => {
                        if (item.classList.contains('active')) {
                            answer.style.maxHeight = (answer.scrollHeight + 40) + 'px';
                        }
                    }, 50);
                }
            });
            
            // Add hover effect and cursor pointer
            question.style.cursor = 'pointer';
            question.style.transition = 'background-color 0.2s ease';
            
            question.addEventListener('mouseenter', function() {
                if (!item.classList.contains('active')) {
                    question.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
                }
            });
            
            question.addEventListener('mouseleave', function() {
                question.style.backgroundColor = '';
            });
        }
    });

    // Add CSS styles for FAQ if not already defined
    if (!document.querySelector('#faq-styles')) {
        const style = document.createElement('style');
        style.id = 'faq-styles';
        style.textContent = `
            .faq-item {
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                margin-bottom: 12px;
                overflow: hidden;
            }
            
            .faq-question {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 16px 20px;
                background-color: #f9fafb;
                border-bottom: 1px solid transparent;
                transition: all 0.2s ease;
            }
            
            .faq-question:hover {
                background-color: #f3f4f6 !important;
            }
            
            .faq-question h4 {
                margin: 0;
                font-size: 16px;
                font-weight: 600;
                color: #374151;
            }
            
            .faq-question i {
                color: #6b7280;
                font-size: 14px;
                transition: transform 0.2s ease, color 0.2s ease;
            }
            
            .faq-item.active .faq-question {
                background-color: #eff6ff;
                border-bottom-color: #e5e7eb;
            }
            
            .faq-item.active .faq-question h4 {
                color: #1d4ed8;
            }
            
            .faq-item.active .faq-question i {
                color: #1d4ed8;
                transform: rotate(180deg);
            }
            
            .faq-answer {
                background-color: white;
                box-sizing: border-box;
            }
            
            .faq-answer p {
                margin: 0;
                color: #6b7280;
                line-height: 1.7;
                font-size: 15px;
                word-wrap: break-word;
                overflow-wrap: break-word;
            }
            
            .contact-faq {
                flex: 1;
                max-width: 100%;
            }
            
            .contact-faq h3 {
                color: #1f2937;
                margin-bottom: 24px;
                font-size: 24px;
                font-weight: 700;
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance optimization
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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
document.addEventListener('keydown', function(e) {
    // Handle escape key to close mobile menu
    if (e.key === 'Escape') {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        
        if (hamburger && navMenu && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// ===== PERFORMANCE OPTIMIZATIONS =====

// Optimize scroll event listener
const optimizedScrollHandler = throttle(function() {
    // Handle scroll-based functionality here if needed
}, 100);

window.addEventListener('scroll', optimizedScrollHandler);

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('JavaScript error occurred:', e.error);
    // You could send error reports to your analytics service here
});

// ===== ANALYTICS AND TRACKING =====
function trackEvent(eventName, eventData = {}) {
    // TODO: Implement analytics tracking
    // Example: Google Analytics, Facebook Pixel, etc.
    console.log('Event tracked:', eventName, eventData);
    
    // Example implementation:
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', eventName, eventData);
    // }
}

// Track form submissions
document.addEventListener('submit', function(e) {
    if (e.target.id === 'contact-form') {
        trackEvent('form_submission', {
            form_name: 'contact_form',
            page_location: window.location.href
        });
    }
});

// Track button clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn')) {
        trackEvent('button_click', {
            button_text: e.target.textContent.trim(),
            button_location: e.target.closest('section')?.id || 'unknown'
        });
    }
});

// ===== PLACEHOLDER IMAGE HANDLER =====
// Handle missing images gracefully
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Create a placeholder if image fails to load
            this.style.backgroundColor = 'var(--gray-100)';
            this.style.color = 'var(--gray-500)';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.style.minHeight = '200px';
            this.innerHTML = '<span>Image Placeholder</span>';
            this.alt = 'Image placeholder - please add your image';
        });
    });
});

// ===== EXPORT FOR TESTING (if needed) =====
// Uncomment if you need to test functions individually
// window.ProgressAudit = {
//     validateField,
//     handleFormSubmission,
//     trackEvent
// };