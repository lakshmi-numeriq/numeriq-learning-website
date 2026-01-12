/**
 * Numeriq Learning Website - JavaScript
 * Handles navigation, testimonials carousel, smooth scrolling, and form interactions
 */

(function() {
    'use strict';

    // ============================================
    // Navigation Functionality
    // ============================================

    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // Mobile menu toggle
    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    }

    // Close mobile menu when clicking on a link
    function closeMobileMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }

    // Smooth scroll for anchor links
    function handleSmoothScroll(e) {
        const href = e.target.getAttribute('href');
        
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                closeMobileMenu();
            }
        }
    }

    // Event listeners for navigation
    window.addEventListener('scroll', handleNavbarScroll);
    hamburger.addEventListener('click', toggleMobileMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', handleSmoothScroll);
    });

    // ============================================
    // Testimonials Carousel
    // ============================================

    const testimonialsCarousel = document.getElementById('testimonialsCarousel');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const carouselDots = document.getElementById('carouselDots');
    
    let currentTestimonial = 0;
    let autoPlayInterval;

    // Create dots for carousel
    function createDots() {
        testimonialCards.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('dot');
            dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
            if (index === 0) {
                dot.classList.add('active');
            }
            dot.addEventListener('click', () => goToTestimonial(index));
            carouselDots.appendChild(dot);
        });
    }

    // Show specific testimonial
    function showTestimonial(index) {
        // Remove active class from all cards and dots
        testimonialCards.forEach(card => card.classList.remove('active'));
        const dots = carouselDots.querySelectorAll('.dot');
        dots.forEach(dot => dot.classList.remove('active'));

        // Add active class to current card and dot
        if (testimonialCards[index]) {
            testimonialCards[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }

        currentTestimonial = index;
    }

    // Go to next testimonial
    function nextTestimonial() {
        const nextIndex = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(nextIndex);
    }

    // Go to previous testimonial
    function prevTestimonial() {
        const prevIndex = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(prevIndex);
    }

    // Go to specific testimonial
    function goToTestimonial(index) {
        showTestimonial(index);
        resetAutoPlay();
    }

    // Auto-play carousel
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            nextTestimonial();
        }, 5000); // Change testimonial every 5 seconds
    }

    // Reset auto-play timer
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    // Pause auto-play on hover
    function pauseAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    // Initialize carousel
    if (testimonialsCarousel && testimonialCards.length > 0) {
        createDots();
        showTestimonial(0);
        
        prevBtn.addEventListener('click', () => {
            prevTestimonial();
            resetAutoPlay();
        });
        
        nextBtn.addEventListener('click', () => {
            nextTestimonial();
            resetAutoPlay();
        });

        // Pause on hover
        testimonialsCarousel.addEventListener('mouseenter', pauseAutoPlay);
        testimonialsCarousel.addEventListener('mouseleave', startAutoPlay);

        // Start auto-play
        startAutoPlay();
    }

    // ============================================
    // Form Handling
    // ============================================

    // Handle Google Form iframe loading
    const googleForm = document.querySelector('.google-form');
    if (googleForm) {
        googleForm.addEventListener('load', function() {
            console.log('Google Form loaded successfully');
        });

        googleForm.addEventListener('error', function() {
            console.error('Error loading Google Form');
            const formNote = document.querySelector('.form-note');
            if (formNote) {
                formNote.style.display = 'block';
            }
        });
    }

    // ============================================
    // Intersection Observer for Animations
    // ============================================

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

    // Enhanced scroll animations for all sections
    const animateElements = document.querySelectorAll('.feature-card, .testimonial-card, .social-card, .step, .feature-item, .course-info, .course-methodology');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Animate section headers on scroll
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach(header => {
        observer.observe(header);
    });

    // Parallax effect for hero section
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
        }
        lastScroll = scrolled;
    });

    // Add floating animation to logo
    const logo = document.querySelector('.logo-img');
    if (logo) {
        logo.style.animation = 'float 6s ease-in-out infinite';
    }

    // Animate numbers counting up
    const animateCounter = (element, target, duration = 2000) => {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + (target === 16 ? '+' : target === 1000 ? '+' : '%+');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (target === 16 ? '+' : target === 1000 ? '+' : '%+');
            }
        }, 16);
    };

    // Trigger counter animation when stats come into view
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text.replace(/[^0-9]/g, ''));
                    if (number && !stat.dataset.animated) {
                        stat.dataset.animated = 'true';
                        animateCounter(stat, number);
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }

    // ============================================
    // Performance Optimization
    // ============================================

    // Lazy load images
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }

    // ============================================
    // Analytics & Tracking (Optional)
    // ============================================

    // Track CTA button clicks
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-hero');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add your analytics tracking code here
            console.log('CTA clicked:', this.textContent);
        });
    });

    // Track external link clicks
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('External link clicked:', this.href);
        });
    });

    // ============================================
    // Console Message
    // ============================================

    console.log('%cNumeriq Learning', 'font-size: 20px; font-weight: bold; color: #2563eb;');
    console.log('%cBuilding Confidence in Mathematics', 'font-size: 14px; color: #64748b;');

})();

