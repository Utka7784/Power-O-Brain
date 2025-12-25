// ========================================
// Global Functions - Defined First for Immediate Availability
// ========================================

// Modal Functions - Available immediately
function openDemoModal() {
    try {
        const modal = document.getElementById('demo-modal');
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Focus on first input
            setTimeout(function() {
                const firstInput = modal.querySelector('input');
                if (firstInput) {
                    firstInput.focus();
                }
            }, 100);
        } else {
            console.error('Demo modal not found');
        }
    } catch (error) {
        console.error('Error opening demo modal:', error);
    }
}

function closeDemoModal() {
    try {
        const modal = document.getElementById('demo-modal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    } catch (error) {
        console.error('Error closing demo modal:', error);
    }
}

// Scroll Function - Available immediately
function scrollToSection(sectionId) {
    try {
        const section = document.getElementById(sectionId);
        if (section) {
            const offsetTop = section.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        } else {
            console.error('Section not found:', sectionId);
            // Fallback: try to scroll using anchor
            window.location.hash = sectionId;
        }
    } catch (error) {
        console.error('Error scrolling to section:', error);
        // Fallback: try to scroll using anchor
        window.location.hash = sectionId;
    }
}

// Make functions globally available immediately
window.openDemoModal = openDemoModal;
window.closeDemoModal = closeDemoModal;
window.scrollToSection = scrollToSection;

// ========================================
// DOM Content Loaded
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initTestimonials();
    initFAQ();
    initForms();
    initModal();
    initFloatingCTA();
    initHeroVideo();
    initHeroButtons();
});

// ========================================
// Hero Button Handlers
// ========================================
function initHeroButtons() {
    // The buttons use onclick handlers which work immediately
    // This function just verifies the buttons exist and functions are available
    const demoButton = document.getElementById('demo-btn');
    const exploreButton = document.getElementById('explore-btn');
    
    // Verify buttons exist
    if (!demoButton) {
        console.error('Demo button (#demo-btn) not found in DOM');
    } else {
        console.log('Demo button found and ready');
        // Ensure button is clickable
        demoButton.style.pointerEvents = 'auto';
        demoButton.style.cursor = 'pointer';
    }
    
    if (!exploreButton) {
        console.error('Explore button (#explore-btn) not found in DOM');
    } else {
        console.log('Explore button found and ready');
        // Ensure button is clickable
        exploreButton.style.pointerEvents = 'auto';
        exploreButton.style.cursor = 'pointer';
    }
    
    // Verify functions are available globally
    if (typeof window.openDemoModal !== 'function') {
        console.error('openDemoModal function is not available on window object!');
    } else {
        console.log('openDemoModal function is available');
    }
    
    if (typeof window.scrollToSection !== 'function') {
        console.error('scrollToSection function is not available on window object!');
    } else {
        console.log('scrollToSection function is available');
    }
    
    // Test button clicks programmatically to verify they work
    console.log('Hero buttons initialized. Click handlers should work via onclick attributes.');
}

// ========================================
// Navigation Functions
// ========================================
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (hamburger) {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Add fade-in class to sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const children = section.querySelectorAll('.program-card, .feature-card, .gallery-item, .faq-item, .testimonial-card');
        children.forEach(child => {
            if (!child.classList.contains('fade-in')) {
                child.classList.add('fade-in');
                observer.observe(child);
            }
        });
    });
}

// ========================================
// Testimonials Slider
// ========================================
let currentTestimonialIndex = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function initTestimonials() {
    if (testimonials.length === 0) return;

    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
        showTestimonial(currentTestimonialIndex);
    }, 5000);

    // Initialize first testimonial
    showTestimonial(0);
}

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (i === index) {
            testimonial.classList.add('active');
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === index) {
            dot.classList.add('active');
        }
    });

    currentTestimonialIndex = index;
}

function changeTestimonial(direction) {
    const newIndex = currentTestimonialIndex + direction;
    if (newIndex < 0) {
        showTestimonial(testimonials.length - 1);
    } else if (newIndex >= testimonials.length) {
        showTestimonial(0);
    } else {
        showTestimonial(newIndex);
    }
}

function currentTestimonial(index) {
    showTestimonial(index);
}

// Make functions globally available
window.changeTestimonial = changeTestimonial;
window.currentTestimonial = currentTestimonial;

// ========================================
// FAQ Accordion
// ========================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length === 0) {
        console.error('No FAQ items found');
        return;
    }
    
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        if (question) {
            // Remove any existing onclick attributes to avoid conflicts
            question.removeAttribute('onclick');
            
            // Add click event listener
            question.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('FAQ question clicked:', index + 1);
                toggleFAQItem(item);
            }, false);
            
            // Ensure cursor pointer and proper styling
            question.style.cursor = 'pointer';
            question.setAttribute('role', 'button');
            question.setAttribute('aria-expanded', 'false');
            question.setAttribute('tabindex', '0');
            
            // Keyboard support
            question.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFAQItem(item);
                }
            });
        } else {
            console.error('FAQ question not found in item', index + 1);
        }
    });
    
    console.log('FAQ initialized successfully with', faqItems.length, 'items');
    
    // Test: Try to open first FAQ to verify it works
    // Uncomment the line below to test
    // if (faqItems.length > 0) { setTimeout(() => toggleFAQItem(faqItems[0]), 1000); }
}

function toggleFAQItem(item) {
    if (!item) {
        console.error('FAQ item not found');
        return;
    }
    
    const question = item.querySelector('.faq-question');
    const isActive = item.classList.contains('active');
    
    // Close all other FAQ items with smooth transition
    document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherQuestion = otherItem.querySelector('.faq-question');
            if (otherQuestion) {
                otherQuestion.setAttribute('aria-expanded', 'false');
            }
        }
    });
    
    // Toggle current item (open if closed, close if open)
    if (isActive) {
        item.classList.remove('active');
        if (question) {
            question.setAttribute('aria-expanded', 'false');
        }
        console.log('FAQ item closed');
    } else {
        item.classList.add('active');
        if (question) {
            question.setAttribute('aria-expanded', 'true');
        }
        console.log('FAQ item opened');
        
        // Force reflow to ensure CSS transition works
        void item.offsetHeight;
        
        // Smooth scroll to FAQ item if it's partially off-screen
        setTimeout(() => {
            const rect = item.getBoundingClientRect();
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            if (rect.top < 100) {
                window.scrollTo({
                    top: scrollTop + rect.top - 100,
                    behavior: 'smooth'
                });
            }
        }, 150);
    }
}

function toggleFAQ(element) {
    // Handle both direct element and onclick scenarios
    let faqItem;
    
    if (element && element.classList && element.classList.contains('faq-question')) {
        faqItem = element.closest('.faq-item');
    } else if (element && element.classList && element.classList.contains('faq-item')) {
        faqItem = element;
    } else {
        faqItem = element ? element.closest('.faq-item') : null;
    }
    
    if (faqItem) {
        toggleFAQItem(faqItem);
    } else {
        console.error('Could not find FAQ item for element:', element);
    }
}

// Make function globally available
window.toggleFAQ = toggleFAQ;

// ========================================
// Form Handling
// ========================================
function initForms() {
    // Demo form
    const demoForm = document.getElementById('demo-form');
    if (demoForm) {
        demoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'Demo Class Booking');
        });
    }

    // Enroll form
    const enrollForm = document.getElementById('enroll-form');
    if (enrollForm) {
        enrollForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'Enrollment Inquiry');
        });
    }
}

function handleFormSubmission(form, formType) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitBtn.disabled = true;

    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Show success message
        showNotification(`${formType} submitted successfully! We'll get back to you soon.`, 'success');
        
        // Reset form
        form.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Close modal if it's the demo form
        if (formType === 'Demo Class Booking') {
            closeDemoModal();
        }

        // Log form data (in production, send to server)
        console.log('Form Data:', data);
    }, 2000);
}

// ========================================
// Modal Functions
// ========================================
function initModal() {
    const modal = document.getElementById('demo-modal');
    if (!modal) return;

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeDemoModal();
    }
});

    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeDemoModal();
        }
    });
}


// ========================================
// Floating CTA Button
// ========================================
function initFloatingCTA() {
    const floatingBtn = document.querySelector('.floating-btn');
    if (floatingBtn) {
        floatingBtn.addEventListener('click', function() {
            openDemoModal();
            // Add confetti effect
            createConfetti();
        });
    }
}

// ========================================
// Notification System
// ========================================
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button onclick="this.closest('.notification').remove()" class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(120%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 1rem;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
        font-size: 1.2rem;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(120%)';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}


// ========================================
// Confetti Effect
// ========================================
function createConfetti() {
    const colors = ['#2563eb', '#fbbf24', '#10b981', '#f59e0b', '#3b82f6'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 10 + 5;
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 0.5;
        
        confetti.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${startX}px;
            top: -10px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: confetti-fall ${duration}s linear ${delay}s forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentElement) {
            confetti.remove();
            }
        }, (duration + delay) * 1000);
    }
}

// Add confetti animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        to {
            transform: translateY(${window.innerHeight + 100}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========================================
// Gallery Image Lightbox (Optional Enhancement)
// ========================================
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        if (img) {
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.9);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            `;
            
            const lightboxImg = document.createElement('img');
            lightboxImg.src = img.src;
            lightboxImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: 10px;
            `;
            
            lightbox.appendChild(lightboxImg);
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            lightbox.addEventListener('click', function() {
                lightbox.remove();
                document.body.style.overflow = 'auto';
            });
        }
    });
});

// ========================================
// WhatsApp Integration
// ========================================
function openWhatsApp(message = 'Hello, I am interested in Power O Brain Abacus Academy') {
    const phoneNumber = '919876543210'; // Replace with actual phone number
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// ========================================
// Performance Optimization: Lazy Loading Images
// ========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// Hero Video Initialization
// ========================================
function initHeroVideo() {
    const heroVideo = document.querySelector('.hero-video');
    if (!heroVideo) return;

    // Handle video loading
    heroVideo.addEventListener('loadeddata', function() {
        // Video loaded successfully
        this.classList.add('loaded');
    });

    // Handle video errors - fallback to gradient background
    heroVideo.addEventListener('error', function() {
        console.warn('Hero video failed to load. Falling back to gradient background.');
        this.style.display = 'none';
        // The gradient background in CSS will show as fallback
    });

    // Pause video when page is not visible (save resources)
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            heroVideo.pause();
        } else {
            heroVideo.play().catch(function(error) {
                // Autoplay was prevented (common on mobile)
                console.log('Video autoplay prevented:', error);
            });
        }
    });

    // Try to play video (required for some mobile browsers)
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
        playPromise.catch(function(error) {
            // Autoplay was prevented
            console.log('Video autoplay prevented. User interaction required.');
            // Optionally, show a play button overlay
            // You can add a play button overlay here if needed
        });
    }

    // Optimize video for mobile devices
    if (window.innerWidth <= 768) {
        // Reduce video quality on mobile for better performance
        heroVideo.setAttribute('playsinline', 'true');
        heroVideo.setAttribute('muted', 'true');
    }
}

// ========================================
// Console Welcome Message
// ========================================
console.log('%c Power O Brain Abacus Academy ', 'background: #2563eb; color: #fbbf24; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Welcome to our website! ', 'color: #2563eb; font-size: 14px;');
console.log('%c For inquiries, contact us at info@powerobrain.com ', 'color: #64748b; font-size: 12px;');
