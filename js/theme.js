// ============================================================
//  THEME — Dark / Light mode toggle
// ============================================================

const STORAGE_KEY = 'portfolio-theme';

export function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Load saved preference or OS preference
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        html.setAttribute('data-theme', saved);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        html.setAttribute('data-theme', 'light');
    }
    // Default is already 'dark' in the HTML

    // Toggle handler
    if (toggle) {
        toggle.addEventListener('click', () => {
            const current = html.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', next);
            localStorage.setItem(STORAGE_KEY, next);
        });
    }
}
