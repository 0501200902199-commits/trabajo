
// =========================================
// JAVASCRIPT - Hamburger Menu & Utilities
// =========================================
(function() {
    'use strict';

    // DOM Elements
    const header = document.getElementById('header');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBackdrop = document.getElementById('menuBackdrop');
    const mobileLinks = document.querySelectorAll('.mobile-menu__link');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    let lastScrollY = 0;
    let ticking = false;

    // Toggle Mobile Menu
    function toggleMenu() {
        const isOpen = mobileMenu.classList.contains('mobile-menu--open');
        
        mobileMenu.classList.toggle('mobile-menu--open');
        menuBackdrop.classList.toggle('mobile-menu__backdrop--visible');
        hamburgerBtn.classList.toggle('header__hamburger--active');
        hamburgerBtn.setAttribute('aria-expanded', !isOpen);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? '' : 'hidden';
    }

    // Close Menu
    function closeMenu() {
        mobileMenu.classList.remove('mobile-menu--open');
        menuBackdrop.classList.remove('mobile-menu__backdrop--visible');
        hamburgerBtn.classList.remove('header__hamburger--active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    // Header Scroll Behavior
    function handleScroll() {
        const currentScrollY = window.scrollY;

        // Add solid background after scrolling past hero
        if (currentScrollY > 100) {
            header.classList.add('header--solid');
        } else {
            header.classList.remove('header--solid');
        }

        // Hide/show header on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 300) {
            header.classList.add('header--hidden');
        } else {
            header.classList.remove('header--hidden');
        }

        // Scroll to top button visibility
        if (currentScrollY > 500) {
            scrollTopBtn.classList.add('scroll-top--visible');
        } else {
            scrollTopBtn.classList.remove('scroll-top--visible');
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    // Scroll Event with RAF
    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(handleScroll);
            ticking = true;
        }
    }

    // Scroll to Top
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Event Listeners
    if (hamburgerBtn) hamburgerBtn.addEventListener('click', toggleMenu);
    if (menuBackdrop) menuBackdrop.addEventListener('click', closeMenu);
    
    if (mobileLinks) {
        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    if (scrollTopBtn) scrollTopBtn.addEventListener('click', scrollToTop);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Keyboard accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('mobile-menu--open')) {
            closeMenu();
        }
    });

    // Initial check
    handleScroll();
})();

