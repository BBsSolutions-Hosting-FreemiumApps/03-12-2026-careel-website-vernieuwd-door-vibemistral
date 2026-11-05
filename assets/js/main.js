/**
 * Careel Website - Main JavaScript
 * Vanilla JS, no dependencies
 */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const html = document.documentElement;
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const logo = document.getElementById('logo');

    // ============================================
    // Theme Management
    // ============================================
    
    /**
     * Get the current theme from localStorage or system preference
     * @returns {string} 'dark' or 'light'
     */
    function getCurrentTheme() {
        const savedTheme = localStorage.getItem('careel-theme');
        if (savedTheme) {
            return savedTheme;
        }
        
        // Check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        
        return 'dark'; // Default to dark as per design
    }

    /**
     * Set the theme on the HTML element
     * @param {string} theme - 'dark' or 'light'
     */
    function setTheme(theme) {
        if (theme === 'dark') {
            html.setAttribute('data-theme', 'dark');
        } else {
            html.setAttribute('data-theme', 'light');
        }
        localStorage.setItem('careel-theme', theme);
        updateThemeToggleText();
    }

    /**
     * Toggle between dark and light theme
     */
    function toggleTheme() {
        const currentTheme = html.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    }

    /**
     * Update the theme toggle button text
     */
    function updateThemeToggleText() {
        const currentTheme = html.getAttribute('data-theme') || 'dark';
        const textElements = [
            document.getElementById('theme-text'),
            document.getElementById('mobile-theme-text')
        ];
        
        const text = currentTheme === 'dark' ? 'Licht' : 'Donker';
        
        textElements.forEach(el => {
            if (el) {
                el.textContent = text;
            }
        });
    }

    // ============================================
    // Mobile Menu
    // ============================================
    
    /**
     * Toggle mobile menu visibility
     */
    function toggleMobileMenu() {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        const newState = !isExpanded;
        
        hamburger.setAttribute('aria-expanded', newState);
        mobileMenu.setAttribute('aria-hidden', !newState);
        
        // Update body scroll lock
        if (newState) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    }

    /**
     * Close mobile menu
     */
    function closeMobileMenu() {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        body.style.overflow = '';
    }

    // ============================================
    // Language Management (Placeholder for future implementation)
    // ============================================
    
    /**
     * Initialize language selector
     * Currently only NL is active as per requirements
     */
    function initLanguageSelector() {
        const langButtons = document.querySelectorAll('[data-lang]');
        
        langButtons.forEach(button => {
            button.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                // For now, just log the language change
                // In a full implementation, this would update all text content
                console.log('Language changed to:', lang);
                
                // Remove active class from all buttons in the same container
                const container = this.closest('.language-selector, .mobile-language-selector');
                if (container) {
                    const allButtons = container.querySelectorAll('.lang-btn');
                    allButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                }
                
                // Close mobile menu if open
                closeMobileMenu();
            });
        });
    }

    // ============================================
    // Keyboard Navigation
    // ============================================
    
    /**
     * Handle keyboard events for mobile menu
     * @param {KeyboardEvent} event
     */
    function handleKeydown(event) {
        // Escape key closes mobile menu
        if (event.key === 'Escape' && mobileMenu.getAttribute('aria-hidden') === 'false') {
            closeMobileMenu();
            hamburger.focus();
        }
    }

    // ============================================
    // Smooth Scroll
    // ============================================
    
    /**
     * Initialize smooth scroll for anchor links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    closeMobileMenu();
                }
            });
        });
    }

    // ============================================
    // Scroll Behavior
    // ============================================
    
    /**
     * Add scroll effect to header
     */
    function initScrollEffects() {
        let lastScroll = 0;
        
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            // Add/remove shadow based on scroll position
            const header = document.getElementById('header');
            if (header) {
                if (currentScroll > 10) {
                    header.style.backdropFilter = 'blur(12px)';
                } else {
                    header.style.backdropFilter = '';
                }
            }
            
            lastScroll = currentScroll;
        });
    }

    // ============================================
    // Image Loading
    // ============================================
    
    /**
     * Add loading animation for images
     */
    function initImageLoading() {
        const images = document.querySelectorAll('img[data-src], img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries, observer) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });
            
            images.forEach(function(img) {
                imageObserver.observe(img);
            });
        } else {
            // Fallback for browsers without IntersectionObserver
            images.forEach(function(img) {
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
            });
        }
    }

    // ============================================
    // Touch Support
    // ============================================
    
    /**
     * Add touch class to HTML for touch devices
     */
    function detectTouch() {
        if ('ontouchstart' in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0) {
            html.classList.add('touch-device');
        }
    }

    // ============================================
    // Initialize
    // ============================================
    
    /**
     * Initialize all functionality
     */
    function init() {
        // Set initial theme
        setTheme(getCurrentTheme());
        
        // Initialize theme toggles
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
        if (mobileThemeToggle) {
            mobileThemeToggle.addEventListener('click', toggleTheme);
        }
        
        // Initialize mobile menu
        if (hamburger && mobileMenu) {
            hamburger.addEventListener('click', toggleMobileMenu);
        }
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (mobileMenu.getAttribute('aria-hidden') === 'false') {
                if (!hamburger.contains(event.target) && !mobileMenu.contains(event.target)) {
                    closeMobileMenu();
                }
            }
        });
        
        // Initialize language selector
        initLanguageSelector();
        
        // Initialize smooth scroll
        initSmoothScroll();
        
        // Initialize scroll effects
        initScrollEffects();
        
        // Initialize image loading
        initImageLoading();
        
        // Detect touch devices
        detectTouch();
        
        // Add keyboard event listener
        document.addEventListener('keydown', handleKeydown);
        
        // Log initialization
        console.log('Careel Website initialized');
    }

    // ============================================
    // Run on DOM ready
    // ============================================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ============================================
    // Export for potential module usage
    // ============================================
    
    window.Careel = {
        toggleTheme: toggleTheme,
        setTheme: setTheme,
        getCurrentTheme: getCurrentTheme
    };

})();
