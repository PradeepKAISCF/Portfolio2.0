// ============================================================
//  ANIMATIONS — Scroll reveals, typing effect, counters, particles
// ============================================================

import profile from '../data/profile.js';

// ── Scroll reveal ─────────────────────────
export function initScrollReveal() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.1,
        }
    );

    elements.forEach((el) => observer.observe(el));
}

// ── Skill bar animation ──────────────────
export function initSkillBars() {
    const bars = document.querySelectorAll('.skill-bar');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const fill = entry.target.querySelector('.skill-bar__fill');
                    const level = entry.target.dataset.level;
                    if (fill) {
                        fill.style.width = `${level}%`;
                    }
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    bars.forEach((bar) => observer.observe(bar));
}

// ── Counter animation ────────────────────
export function initCounters() {
    const counters = document.querySelectorAll('[data-count]');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.count, 10);
                    animateCounter(el, target);
                    observer.unobserve(el);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((c) => observer.observe(c));
}

function animateCounter(el, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        el.textContent = current >= 1000 ? `${(current / 1000).toFixed(1)}K` : current.toString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent =
                target >= 1000
                    ? target % 1000 === 0
                        ? `${target / 1000}K+`
                        : `${(target / 1000).toFixed(1)}K+`
                    : `${target}+`;
        }
    }

    requestAnimationFrame(update);
}

// ── Typing effect ────────────────────────
export function initTypingEffect() {
    const taglineEl = document.getElementById('hero-tagline');
    if (!taglineEl) return;

    const taglines = profile.taglines || [profile.title];
    let taglineIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const current = taglines[taglineIndex];

        if (isDeleting) {
            charIndex--;
            typingSpeed = 50;
        } else {
            charIndex++;
            typingSpeed = 100;
        }

        taglineEl.textContent = current.substring(0, charIndex);

        if (!isDeleting && charIndex === current.length) {
            // Pause at end of word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            taglineIndex = (taglineIndex + 1) % taglines.length;
            typingSpeed = 300;
        }

        setTimeout(type, typingSpeed);
    }

    // Small delay before starting
    setTimeout(type, 1000);
}

// ── Floating particles ───────────────────
export function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const count = 30;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero__particle');

        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${Math.random() * 15 + 10}s`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.opacity = `${Math.random() * 0.3 + 0.1}`;

        container.appendChild(particle);
    }
}

// ── Init all animations ──────────────────
export function initAnimations() {
    initScrollReveal();
    initTypingEffect();
    initParticles();

    // Delay skill bars & counters to allow render
    setTimeout(() => {
        initSkillBars();
        initCounters();
    }, 300);
}
