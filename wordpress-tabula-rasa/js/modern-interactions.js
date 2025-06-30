/**
 * Modern Interactions - Gabriele Balog Education Theme
 * Advanced UI interactions including dissolving hamburger menu
 */

(function() {
    'use strict';

    // DOM elements
    const mobileMenuToggle = document.querySelector('.js-mobile-menu-toggle');
    const mobileNavOverlay = document.querySelector('#mobile-nav-overlay');
    const mobileMenuClose = document.querySelector('.js-mobile-menu-close');
    const header = document.querySelector('.js-scroll-header');
    const animateElements = document.querySelectorAll('.js-animate-on-scroll');

    /**
     * HAMBURGER MENU - DISSOLVING EFFECT
     */
    function initMobileMenu() {
        if (!mobileMenuToggle || !mobileNavOverlay) return;

        // Toggle mobile menu
        function toggleMobileMenu() {
            const isActive = mobileMenuToggle.classList.contains('active');
            
            if (isActive) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        }

        // Open mobile menu with dissolving effect
        function openMobileMenu() {
            mobileMenuToggle.classList.add('active');
            mobileNavOverlay.classList.add('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            
            // Add stagger animation to menu items
            const menuItems = mobileNavOverlay.querySelectorAll('.mobile-nav-menu li');
            menuItems.forEach((item, index) => {
                item.style.animationDelay = `${0.1 + (index * 0.1)}s`;
            });

            // Trigger haptic feedback on supported devices
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
        }

        // Close mobile menu with reverse dissolving
        function closeMobileMenu() {
            mobileMenuToggle.classList.remove('active');
            mobileNavOverlay.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            
            // Clear animation delays
            const menuItems = mobileNavOverlay.querySelectorAll('.mobile-nav-menu li');
            menuItems.forEach(item => {
                item.style.animationDelay = '';
            });
        }

        // Event listeners
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
        
        if (mobileMenuClose) {
            mobileMenuClose.addEventListener('click', closeMobileMenu);
        }

        // Close on overlay click
        mobileNavOverlay.addEventListener('click', (e) => {
            if (e.target === mobileNavOverlay) {
                closeMobileMenu();
            }
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileNavOverlay.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // Close menu on link click
        const mobileNavLinks = mobileNavOverlay.querySelectorAll('a');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(closeMobileMenu, 150); // Small delay for better UX
            });
        });
    }

    /**
     * HEADER SCROLL EFFECTS
     */
    function initScrollHeader() {
        if (!header) return;

        let lastScrollY = window.scrollY;
        let ticking = false;

        function updateHeader() {
            const scrollY = window.scrollY;
            
            // Add scrolled class for blur effect
            if (scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScrollY = scrollY;
            ticking = false;
        }

        function onScroll() {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /**
     * SCROLL ANIMATIONS
     */
    function initScrollAnimations() {
        if (!animateElements.length) return;

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, observerOptions);

        animateElements.forEach(el => observer.observe(el));
    }

    /**
     * 3D CARD HOVER EFFECTS
     */
    function init3DCards() {
        const cards = document.querySelectorAll('.section-card, .article-card, .game-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            });
        });
    }

    /**
     * SMOOTH SCROLL FOR ANCHOR LINKS
     */
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * PERFORMANCE OPTIMIZATIONS
     */
    function initPerformanceOptimizations() {
        // Lazy load images
        const images = document.querySelectorAll('img[data-src]');
        
        if (images.length && 'IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }

        // Prefetch hover targets
        const hoverLinks = document.querySelectorAll('a[href]');
        hoverLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('/') && !href.includes('#')) {
                    const prefetchLink = document.createElement('link');
                    prefetchLink.rel = 'prefetch';
                    prefetchLink.href = href;
                    document.head.appendChild(prefetchLink);
                }
            }, { once: true });
        });
    }

    /**
     * EDUCATIONAL GAME ENHANCEMENTS
     */
    function initGameEnhancements() {
        const gameCards = document.querySelectorAll('.game-card');
        
        gameCards.forEach(card => {
            // Add loading state
            const gameButtons = card.querySelectorAll('button');
            gameButtons.forEach(button => {
                button.addEventListener('click', function() {
                    this.classList.add('loading');
                    setTimeout(() => {
                        this.classList.remove('loading');
                    }, 1000);
                });
            });

            // Add success animations
            const successMessages = card.querySelectorAll('.success-message, .alert-success');
            successMessages.forEach(message => {
                message.style.animation = 'fadeInUp 0.5s ease forwards';
            });
        });
    }

    /**
     * ACCESSIBILITY ENHANCEMENTS
     */
    function initAccessibility() {
        // Focus management for mobile menu
        const focusableElements = mobileNavOverlay?.querySelectorAll(
            'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );

        if (mobileMenuToggle && focusableElements) {
            mobileMenuToggle.addEventListener('click', () => {
                setTimeout(() => {
                    if (mobileNavOverlay.classList.contains('active')) {
                        focusableElements[0]?.focus();
                    }
                }, 100);
            });
        }

        // Keyboard navigation improvements
        document.addEventListener('keydown', (e) => {
            // Tab trapping in mobile menu
            if (mobileNavOverlay?.classList.contains('active') && e.key === 'Tab') {
                const firstFocusable = focusableElements[0];
                const lastFocusable = focusableElements[focusableElements.length - 1];

                if (e.shiftKey && document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                } else if (!e.shiftKey && document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        });

        // Reduce motion for users who prefer it
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--animation-duration', '0.01ms');
            document.documentElement.style.setProperty('--transition-duration', '0.01ms');
        }
    }

    /**
     * INITIALIZATION
     */
    function init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // Initialize all features
        initMobileMenu();
        initScrollHeader();
        initScrollAnimations();
        init3DCards();
        initSmoothScroll();
        initPerformanceOptimizations();
        initGameEnhancements();
        initAccessibility();

        // Add loaded class to body for CSS transitions
        document.body.classList.add('js-loaded');

        console.log('🚀 Modern Interactions Initialized - Gabriele Balog Education');
    }

    // Start initialization
    init();

    /**
     * GLOBAL UTILITIES
     */
    window.GabrieleEducation = {
        mobileMenu: {
            open: () => mobileMenuToggle?.click(),
            close: () => mobileMenuClose?.click()
        },
        
        animations: {
            triggerScrollAnimations: () => initScrollAnimations()
        },

        accessibility: {
            announceToScreenReader: (message) => {
                const announcement = document.createElement('div');
                announcement.setAttribute('aria-live', 'polite');
                announcement.setAttribute('aria-atomic', 'true');
                announcement.style.position = 'absolute';
                announcement.style.left = '-10000px';
                announcement.textContent = message;
                document.body.appendChild(announcement);
                setTimeout(() => document.body.removeChild(announcement), 1000);
            }
        }
    };

})();