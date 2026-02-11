// ============================================================
//  NAVIGATION — Smooth scroll, active tracking, hamburger
// ============================================================

export function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.navbar__link');
    const sections = document.querySelectorAll('.section, .hero');

    // ── Scroll shadow on navbar ─────────────
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar?.classList.add('navbar--scrolled');
        } else {
            navbar?.classList.remove('navbar--scrolled');
        }
    });

    // ── Active section tracking ─────────────
    const observerOptions = {
        root: null,
        rootMargin: '-40% 0px -60% 0px',
        threshold: 0,
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.dataset.section === id);
                });
            }
        });
    }, observerOptions);

    sections.forEach((section) => sectionObserver.observe(section));

    // ── Smooth scroll on link click ─────────
    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').slice(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }

            // Close mobile menu
            navMenu?.classList.remove('open');
            hamburger?.classList.remove('active');
        });
    });

    // ── Hamburger toggle ────────────────────
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu?.classList.toggle('open');
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (
            navMenu?.classList.contains('open') &&
            !navMenu.contains(e.target) &&
            !hamburger?.contains(e.target)
        ) {
            navMenu.classList.remove('open');
            hamburger?.classList.remove('active');
        }
    });
}
