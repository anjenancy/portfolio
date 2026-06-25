/* ============================================================
   ANJE NANCY D S – Personal Portfolio
   script.js – Interactivity, Animations & UX Enhancements
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────
   1. DOM READY HANDLER
   ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavbar();
    initScrollAnimations();
    initSkillBars();
    initScrollTopBtn();
    initContactForm();
    initActiveNavLinks();
    initMobileMenu();
});

/* ──────────────────────────────────────────
   2. THEME TOGGLE (DARK / LIGHT MODE)
   ────────────────────────────────────────── */
function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const html      = document.documentElement;

    // Load saved theme (default: light)
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    applyTheme(savedTheme);

    toggleBtn?.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next    = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('portfolio-theme', next);
    });

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }
}

/* ──────────────────────────────────────────
   3. NAVBAR – SCROLL EFFECT & ACTIVE STATE
   ────────────────────────────────────────── */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let lastScroll = 0;

    const onScroll = throttle(() => {
        const currentScroll = window.scrollY;

        // Add shadow on scroll
        if (currentScroll > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, 80);

    window.addEventListener('scroll', onScroll, { passive: true });
}

/* ──────────────────────────────────────────
   4. MOBILE MENU TOGGLE
   ────────────────────────────────────────── */
function initMobileMenu() {
    const toggleBtn  = document.getElementById('nav-toggle');
    const navLinks   = document.getElementById('nav-links');
    if (!toggleBtn || !navLinks) return;

    toggleBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        toggleBtn.classList.toggle('active', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu on nav link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            toggleBtn.classList.remove('active');
            toggleBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !toggleBtn.contains(e.target)) {
            navLinks.classList.remove('open');
            toggleBtn.classList.remove('active');
            toggleBtn.setAttribute('aria-expanded', 'false');
        }
    });
}

/* ──────────────────────────────────────────
   5. ACTIVE NAV LINKS ON SCROLL
   ────────────────────────────────────────── */
function initActiveNavLinks() {
    const sections  = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-link');
    const navHeight = 80;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.toggle(
                            'active',
                            link.getAttribute('href') === `#${id}`
                        );
                    });
                }
            });
        },
        {
            rootMargin: `-${navHeight}px 0px -50% 0px`,
            threshold: 0,
        }
    );

    sections.forEach(sec => observer.observe(sec));
}

/* ──────────────────────────────────────────
   6. SCROLL ANIMATIONS (IntersectionObserver)
   ────────────────────────────────────────── */
function initScrollAnimations() {
    const animatedEls = document.querySelectorAll('[data-animate]');
    if (!animatedEls.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    // Stagger sibling animations slightly
                    const delay = entry.target.style.animationDelay || '0s';
                    const delayMs = parseFloat(delay) * 1000;

                    setTimeout(() => {
                        entry.target.classList.add('in-view');
                    }, delayMs);

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px',
        }
    );

    animatedEls.forEach(el => observer.observe(el));
}

/* ──────────────────────────────────────────
   7. ANIMATED SKILL BARS & CGPA BAR
   ────────────────────────────────────────── */
function initSkillBars() {
    // Skill progress bars
    const skillFills = document.querySelectorAll('.skill-fill');
    const cgpaFill   = document.querySelector('.cgpa-fill');

    const allBars = [...skillFills, ...(cgpaFill ? [cgpaFill] : [])];

    if (!allBars.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el        = entry.target;
                    const targetWidth = el.dataset.width || '0%';

                    // Small delay for visual drama
                    requestAnimationFrame(() => {
                        setTimeout(() => {
                            el.style.width = targetWidth;
                        }, 200);
                    });

                    observer.unobserve(el);
                }
            });
        },
        {
            threshold: 0.3,
        }
    );

    allBars.forEach(bar => observer.observe(bar));
}

/* ──────────────────────────────────────────
   8. SCROLL TO TOP BUTTON
   ────────────────────────────────────────── */
function initScrollTopBtn() {
    const btn = document.getElementById('scroll-top');
    if (!btn) return;

    const onScroll = throttle(() => {
        btn.classList.toggle('visible', window.scrollY > 400);
    }, 100);

    window.addEventListener('scroll', onScroll, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ──────────────────────────────────────────
   9. CONTACT FORM HANDLER
   ────────────────────────────────────────── */
function initContactForm() {
    const form        = document.getElementById('contact-form');
    const submitBtn   = document.getElementById('contact-submit-btn');
    const successMsg  = document.getElementById('form-success');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name    = form.querySelector('#contact-name')?.value.trim();
        const email   = form.querySelector('#contact-email')?.value.trim();
        const message = form.querySelector('#contact-message')?.value.trim();

        // Basic validation
        if (!name || !email || !message) {
            shakeForm(form);
            return;
        }

        if (!isValidEmail(email)) {
            const emailInput = form.querySelector('#contact-email');
            emailInput?.focus();
            emailInput?.style && (emailInput.style.borderColor = 'var(--color-secondary)');
            return;
        }

        // Simulate sending
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending…';
        }

        setTimeout(() => {
            form.reset();
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane" aria-hidden="true"></i> Send Message';
            }
            if (successMsg) {
                successMsg.classList.add('show');
                setTimeout(() => successMsg.classList.remove('show'), 5000);
            }
        }, 1500);
    });

    // Reset border color on re-input
    form.querySelectorAll('.form-input, .form-textarea').forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '';
        });
    });
}

/* ──────────────────────────────────────────
   10. UTILITIES
   ────────────────────────────────────────── */

/**
 * Throttle a function call
 * @param {Function} fn
 * @param {number} ms
 * @returns {Function}
 */
function throttle(fn, ms) {
    let lastTime = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastTime >= ms) {
            lastTime = now;
            fn.apply(this, args);
        }
    };
}

/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Shake animation on form validation failure
 * @param {HTMLElement} el
 */
function shakeForm(el) {
    el.style.animation = 'none';
    void el.offsetWidth; // Trigger reflow
    el.style.animation = 'shake 0.45s ease';
    setTimeout(() => { el.style.animation = ''; }, 450);
}

// Inject shake keyframes dynamically
(function injectShakeAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%       { transform: translateX(-8px); }
            40%       { transform: translateX(8px); }
            60%       { transform: translateX(-5px); }
            80%       { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
})();

/* ──────────────────────────────────────────
   11. SMOOTH SCROLL FOR ANCHOR LINKS
   ────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const navHeight = 72;
            const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
    });
});