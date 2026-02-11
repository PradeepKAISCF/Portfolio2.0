// ============================================================
//  RENDERER — Reads data files and renders DOM sections
// ============================================================

import profile from '../data/profile.js';
import skills from '../data/skills.js';
import projects from '../data/projects.js';
import experience from '../data/experience.js';
import contact from '../data/contact.js';

// ── Hero ──────────────────────────────────
export function renderHero() {
    // Name
    const nameEl = document.getElementById('hero-name');
    if (nameEl) nameEl.textContent = `${profile.firstName} ${profile.lastName}`;

    // Bio
    const bioEl = document.getElementById('hero-bio');
    if (bioEl) bioEl.textContent = profile.bio.replace(/\s+/g, ' ').trim();

    // Social links
    const socialsEl = document.getElementById('hero-socials');
    if (socialsEl) {
        socialsEl.innerHTML = profile.socials
            .map(
                (s) =>
                    `<a href="${s.url}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="${s.platform}">
            <i class="${s.icon}"></i>
          </a>`
            )
            .join('');
    }
}

// ── About ─────────────────────────────────
export function renderAbout() {
    const container = document.getElementById('about-content');
    if (!container) return;

    const paragraphs = profile.about.paragraphs
        .map((p) => `<p class="animate-on-scroll">${p.replace(/\s+/g, ' ').trim()}</p>`)
        .join('');

    const stats = profile.about.stats
        .map(
            (s) =>
                `<div class="about__stat card animate-on-scroll">
          <div class="about__stat-value" data-count="${s.value}">0</div>
          <div class="about__stat-label">${s.label}</div>
        </div>`
        )
        .join('');

    container.innerHTML = `
    <div class="about__text">${paragraphs}</div>
    <div class="about__stats">${stats}</div>
  `;
}

// ── Skills ────────────────────────────────
export function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    grid.innerHTML = skills
        .map(
            (cat) => `
      <div class="card animate-on-scroll">
        <div class="skills__category-header">
          <div class="skills__category-icon"><i class="${cat.icon}"></i></div>
          <h3 class="skills__category-name">${cat.name}</h3>
        </div>
        ${cat.items
                    .map(
                        (item) => `
          <div class="skill-bar" data-level="${item.level}">
            <div class="skill-bar__header">
              <span class="skill-bar__name">${item.name}</span>
              <span class="skill-bar__level">${item.level}%</span>
            </div>
            <div class="skill-bar__track">
              <div class="skill-bar__fill"></div>
            </div>
          </div>`
                    )
                    .join('')}
      </div>`
        )
        .join('');
}

// ── Projects ──────────────────────────────
export function renderProjects() {
    const filtersContainer = document.getElementById('project-filters');
    const grid = document.getElementById('projects-grid');
    if (!filtersContainer || !grid) return;

    // Extract unique tags
    const allTags = [...new Set(projects.flatMap((p) => p.tags))];

    // Render filter buttons
    filtersContainer.innerHTML =
        `<button class="projects__filter-btn active" data-filter="all">All</button>` +
        allTags
            .map((tag) => `<button class="projects__filter-btn" data-filter="${tag}">${tag}</button>`)
            .join('');

    // Render project cards
    function renderGrid(filter = 'all') {
        const filtered =
            filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter));

        grid.innerHTML = filtered
            .map(
                (p) => `
        <div class="card project-card animate-on-scroll ${p.featured ? 'featured' : ''}" data-tags='${JSON.stringify(p.tags)}'>
          ${p.featured ? '<div class="project-card__featured-badge">Featured</div>' : ''}
          <div class="project-card__content">
            <div class="project-card__icon"><i class="ph ph-folder-notch-open"></i></div>
            <h3 class="project-card__title">${p.title}</h3>
            <p class="project-card__desc">${p.description}</p>
            <div class="project-card__tags">
              ${p.tags.map((t) => `<span class="badge">${t}</span>`).join('')}
            </div>
            <div class="project-card__links">
              ${p.githubUrl ? `<a href="${p.githubUrl}" class="project-card__link" target="_blank" rel="noopener noreferrer"><i class="ph ph-github-logo"></i> Code</a>` : ''}
              ${p.liveUrl ? `<a href="${p.liveUrl}" class="project-card__link" target="_blank" rel="noopener noreferrer"><i class="ph ph-arrow-square-out"></i> Live</a>` : ''}
            </div>
          </div>
        </div>`
            )
            .join('');

        // Re-init scroll animations for newly rendered cards
        document.querySelectorAll('.project-card.animate-on-scroll').forEach((el) => {
            el.classList.add('revealed');
        });
    }

    renderGrid();

    // Filter click handlers
    filtersContainer.addEventListener('click', (e) => {
        if (!e.target.classList.contains('projects__filter-btn')) return;
        filtersContainer.querySelectorAll('.projects__filter-btn').forEach((b) => b.classList.remove('active'));
        e.target.classList.add('active');
        renderGrid(e.target.dataset.filter);
    });
}

// ── Experience ────────────────────────────
export function renderExperience() {
    const timeline = document.getElementById('experience-timeline');
    if (!timeline) return;

    timeline.innerHTML = experience
        .map(
            (item) => `
      <div class="timeline-item animate-on-scroll">
        <div class="timeline-item__header">
          <span class="timeline-item__title">${item.title}</span>
          <span class="timeline-item__type-badge timeline-item__type-badge--${item.type}">
            <i class="ph ph-${item.type === 'work' ? 'briefcase' : 'graduation-cap'}"></i>
            ${item.type}
          </span>
        </div>
        <div class="timeline-item__org">${item.organization} — ${item.location}</div>
        <div class="timeline-item__meta">${item.startDate} — ${item.endDate}</div>
        <ul class="timeline-item__list">
          ${item.description.map((d) => `<li>${d}</li>`).join('')}
        </ul>
      </div>`
        )
        .join('');
}

// ── Contact ───────────────────────────────
export function renderContact() {
    const container = document.getElementById('contact-content');
    if (!container) return;

    const infoCards = contact.info
        .map(
            (info) => `
      <${info.href ? `a href="${info.href}"` : 'div'} class="card contact__info-card animate-on-scroll" ${info.href ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        <div class="contact__info-icon"><i class="${info.icon}"></i></div>
        <div>
          <div class="contact__info-label">${info.label}</div>
          <div class="contact__info-value">${info.value}</div>
        </div>
      </${info.href ? 'a' : 'div'}>`
        )
        .join('');

    const formHTML = contact.showForm
        ? `<form class="card contact__form animate-on-scroll" onsubmit="event.preventDefault(); alert('Thanks for reaching out! (Form not wired yet)')">
        <div class="form-group">
          <label for="contact-name">Name</label>
          <input type="text" id="contact-name" placeholder="Your name" required />
        </div>
        <div class="form-group">
          <label for="contact-email">Email</label>
          <input type="email" id="contact-email" placeholder="your@email.com" required />
        </div>
        <div class="form-group">
          <label for="contact-message">Message</label>
          <textarea id="contact-message" rows="5" placeholder="Tell me about your project..." required></textarea>
        </div>
        <button type="submit" class="btn btn--primary">
          <i class="ph ph-paper-plane-tilt"></i> Send Message
        </button>
      </form>`
        : '';

    container.innerHTML = `
    <h3 class="contact__heading animate-on-scroll">${contact.heading}</h3>
    <p class="contact__subtext animate-on-scroll">${contact.subtext}</p>
    <div class="contact__grid">
      <div class="contact__info">${infoCards}</div>
      ${formHTML}
    </div>
  `;
}

// ── Render All ────────────────────────────
export function renderAll() {
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderExperience();
    renderContact();
}
