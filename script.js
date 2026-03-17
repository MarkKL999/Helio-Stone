/**
 * Helio & Stone - Solar Solutions
 * Main JavaScript
 */

// ---------- View Router ----------
function goToView(viewId) {
    const transition = document.getElementById('page-transition');

    // Fade out
    if (transition) {
        transition.classList.add('active');
    }

    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });

        // Hide all views
        document.querySelectorAll('.view-section').forEach(el => {
            el.classList.remove('active-view');
        });

        // Show target view
        const target = document.getElementById(viewId + '-view');
        if (target) {
            target.classList.add('active-view');
        }

        // Update active nav state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('text-white', 'bg-white/10');
            link.classList.add('text-text-muted');
            if (link.dataset.view === viewId) {
                link.classList.add('text-white', 'bg-white/10');
                link.classList.remove('text-text-muted');
            }
        });

        // Update URL hash without jumping
        history.pushState({ view: viewId }, '', '#' + viewId);

        closeMobileMenu();

        // Re-trigger reveal animations for new view
        triggerRevealAnimations();
        initImageZoomObserver();

        // Fade in
        setTimeout(() => {
            if (transition) {
                transition.classList.remove('active');
            }
        }, 100);
    }, 300);
}

// ---------- Mobile Menu ----------
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
let isMenuOpen = false;

function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
        mobileMenu.classList.remove('translate-x-full');
        menuIcon.classList.replace('fa-bars', 'fa-xmark');
        document.body.style.overflow = 'hidden';
    } else {
        closeMobileMenu();
    }
}

function closeMobileMenu() {
    isMenuOpen = false;
    mobileMenu.classList.add('translate-x-full');
    if (menuIcon) {
        menuIcon.classList.replace('fa-xmark', 'fa-bars');
    }
    document.body.style.overflow = '';
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// ---------- FAQ Toggle ----------
function toggleFaq(button) {
    const item = button.closest('.faq-item');
    const isActive = item.classList.contains('active');

    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(acc => {
        acc.classList.remove('active');
    });

    if (!isActive) {
        item.classList.add('active');
    }
}

// ---------- Form Handling ----------
function handleQuoteSubmit(e) {
    e.preventDefault();
    const btnText = document.getElementById('btn-text');
    const btnLoading = document.getElementById('btn-loading');
    const successMsg = document.getElementById('success-message');

    if (btnText) btnText.parentElement.classList.add('opacity-0');
    if (btnLoading) btnLoading.classList.remove('hidden');

    setTimeout(() => {
        if (btnText) btnText.parentElement.classList.remove('opacity-0');
        if (btnLoading) btnLoading.classList.add('hidden');
        document.getElementById('quote-form').reset();
        if (successMsg) successMsg.classList.remove('hidden');

        setTimeout(() => {
            if (successMsg) successMsg.classList.add('hidden');
        }, 5000);
    }, 1500);
}

// ---------- Scroll Progress ----------
window.addEventListener('scroll', () => {
    const scrollProgress = document.querySelector('.scroll-progress');
    if (scrollProgress) {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        scrollProgress.style.width = scrolled + '%';
    }
}, { passive: true });

// ---------- Intersection Observer for Reveal Animations ----------
let observer;

function initObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
}

function triggerRevealAnimations() {
    // Reset and observe all reveal elements in the active view
    const activeView = document.querySelector('.view-section.active-view');
    if (activeView) {
        const revealElements = activeView.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
        revealElements.forEach(el => {
            el.classList.remove('visible');
            if (observer) {
                observer.observe(el);
            }
        });
    }
}

// ---------- Image Zoom on Scroll ----------
let imageZoomObserver;

function initImageZoomObserver() {
    // Disconnect existing observer if any
    if (imageZoomObserver) {
        imageZoomObserver.disconnect();
    }

    const zoomOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    imageZoomObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('zoomed');
                imageZoomObserver.unobserve(entry.target);
            }
        });
    }, zoomOptions);

    // Observe all scroll-zoom images in active view
    const activeView = document.querySelector('.view-section.active-view');
    if (activeView) {
        const zoomImages = activeView.querySelectorAll('.img-scroll-zoom');
        zoomImages.forEach(el => {
            el.classList.remove('zoomed');
            imageZoomObserver.observe(el);
        });
    }
}

// ---------- Initialize ----------
document.addEventListener('DOMContentLoaded', () => {
    initObserver();

    // Handle initial hash
    const hash = window.location.hash.replace('#', '');
    if (hash && ['home', 'services', 'quote'].includes(hash)) {
        goToView(hash);
    } else {
        // Set default active nav
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.dataset.view === 'home') {
                link.classList.add('text-white', 'bg-white/10');
                link.classList.remove('text-text-muted');
            }
        });
        triggerRevealAnimations();
        initImageZoomObserver();
    }
});

// ---------- Handle Browser Back/Forward ----------
window.addEventListener('popstate', (e) => {
    const hash = window.location.hash.replace('#', '') || 'home';
    if (['home', 'services', 'quote'].includes(hash)) {
        // Direct view switch without transition for back/forward
        document.querySelectorAll('.view-section').forEach(el => {
            el.classList.remove('active-view');
        });
        const target = document.getElementById(hash + '-view');
        if (target) {
            target.classList.add('active-view');
        }
        // Update nav state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('text-white', 'bg-white/10');
            link.classList.add('text-text-muted');
            if (link.dataset.view === hash) {
                link.classList.add('text-white', 'bg-white/10');
                link.classList.remove('text-text-muted');
            }
        });
        triggerRevealAnimations();
        initImageZoomObserver();
    }
});
