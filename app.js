/* ============================================================
   KENT — Portfolio App JS
   Architecture: Data → State → Router → Renderers → Init
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────
   1. CONTENT DATA
   ───────────────────────────────────────── */

/** @type {Project[]} */
const PROJECTS = [
  {
    id: 'p1',
    index: '01',
    category: 'websites',
    title: 'TN - Tricy Notifier',
    description: 'Built to notify tricyle drivers on the terminal via dispatcher.',
    tags: [ 'Tailwind CSS', 'JavaScript'],
    image: 'images/tricycle.png',
    imageAlt: 'Tricycle Notifier System interface',
    link: 'https://kennssnn.github.io/Tricycle-Notifier-System-TNS-/',
  },
  {
    id: 'p2',
    index: '02',
    category: 'websites',
    title: 'UNITRACK — Project Dashboard',
    description: 'Data-dense yet visually quiet web application with full dark-mode integration, calendar resource scheduling, and secure messaging threads.',
    tags: ['PHP', 'Tailwind CSS', 'Session Management', 'MySQL'],
    image: 'images/unitrack.png',
    imageAlt: 'UNITRACK analytics dashboard charts',
    link: '#',
  },
  {
    id: 'p3',
    index: '03',
    category: 'design',
    title: 'Jersey Design; Sportswear',
    description: '',
    tags: ['Photoshop'],
    image: 'images/clothing.jpg',
    imageAlt: 'Sportswear jersey design mockup',
    link: '#',
  },
  {
    id: 'p4',
    index: '04',
    category: 'design',
    title: 'Cover/Header Graphic Design',
    description: '',
    tags: ['Alight Motion'],
    image: 'images/graphic.jpg',
    imageAlt: 'Cover and header graphic design',
    link: '#',
  },
  {
    id: 'p5',
    index: '05',
    category: 'video-editing',
    title: 'Mograph/Typograph',
    description: '',
    tags: ['Sound Design', 'Alight Motion'],
    image: 'images/vid3.gif',
    imageAlt: 'Motion graphics and typography edit preview',
    link: '#',
  },
  {
    id: 'p6',
    index: '06',
    category: 'video-editing',
    title: 'Glitch',
    description: '',
    tags: ['Sound Design', 'Alight Motion'],
    image: 'images/vid4.gif',
    imageAlt: 'Glitch edit preview',
    link: '#',
  },
  {
    id: 'p7',
    index: '07',
    category: 'video-editing',
    title: 'Flow/Freestyle',
    description: '',
    tags: ['Sound Design', 'Alight Motion'],
    image: 'images/vid1.gif',
    imageAlt: 'Flow and freestyle edit preview',
    link: '#',
  },
  {
    id: 'p8',
    index: '08',
    category: 'video-editing',
    title: 'Flow/Freestyle',
    description: '',
    tags: ['Sound Design', 'Alight Motion'],
    image: 'images/vid2.gif',
    imageAlt: 'Flow and freestyle edit preview, second cut',
    link: '#',
  },
];

/** @type {Expertise[]} */
const EXPERTISE = [
  {
    icon: '',
    title: 'Web Development',
    desc: 'Full-stack development utilizing PHP for server-side configurations, secure MySQL databases, and Tailwind CSS for fluid, highly responsive frontends.',
    skills: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'HTML / CSS'],
  },
  {
    icon: '',
    title: 'Video Editing',
    desc: 'Creating engaging short-form and long-form videos with sharp color grading, clean sound design, and great pacing that keeps viewers hooked.',
    skills: [ 'After Effects','CapCut', 'Alight Motion(MAIN)'],
  },
  {
    icon: '',
    title: 'Graphic & Clothing Design',
    desc: 'Designing bold typography layouts, custom streetwear prints, and realistic clothing mockups.',
    skills: ['Figma', 'Photoshop'],
  },
];

/** @type {Social[]} */
const SOCIALS = [
  { name: 'TikTok', handle: '@craftedbykent', icon: '♪', url: 'https://tiktok.com/@craftedbykent' },
  { name: 'Facebook', handle: 'Kent Patrick Marfil', icon: 'f', url: 'https://www.facebook.com/kntxr' },
  { name: 'Instagram', handle: '@kntxr_', icon: '◉', url: 'https://www.instagram.com/kntxr_/' },
  { name: 'GitHub', handle: 'kennssn', icon: '⌥', url: 'https://github.com/kennssnn' },
  { name: 'LinkedIn', handle: 'still processing sorry', icon: 'in', url: '#' },
];

const SECTION_TITLES = {
  home:     'KENT — Developer & Designer',
  projects: 'Projects — KENT',
  about:    'About — KENT',
  contacts: 'Contacts — KENT',
};

const CATEGORY_LABELS = {
  'websites':      'Websites',
  'video-editing': 'Video Editing',
  'design':        'Graphic & Clothing Design',
};

/* ─────────────────────────────────────────
   2. APP STATE
   ───────────────────────────────────────── */
const state = {
  activeSection: 'home',
  theme: 'dark',
  mobileNavOpen: false,

  // Nested view tracking inside the projects portal
  activeProjectCategory: null, // null means gateway entry, otherwise 'websites', 'video-editing', 'design'
  lastProjectCategory: null,   // remembered so focus can return to it
};

/* ─────────────────────────────────────────
   3. DOM REFERENCES
   ───────────────────────────────────────── */
const dom = {
  loader:      null,
  body:        null,
  themeToggle: null,
  menuToggle:  null,
  mobileNav:   null,
  navLinks:    null,
  mobileLinks: null,
  sections:    null,

  // Project Sub-Views components
  projectsGateway: null,
  projectsListing: null,
  projectsList:    null,
  breadcrumb:      null,
  backToGateBtn:   null,

  init() {
    this.loader      = document.getElementById('loader');
    this.body        = document.body;
    this.themeToggle = document.getElementById('theme-toggle');
    this.menuToggle  = document.getElementById('menu-toggle');
    this.mobileNav   = document.getElementById('mobile-nav');
    this.navLinks    = document.querySelectorAll('.nav__link');
    this.mobileLinks = document.querySelectorAll('.mobile-nav__link');
    this.sections    = document.querySelectorAll('.section');

    this.projectsGateway = document.getElementById('projects-gateway');
    this.projectsListing = document.getElementById('projects-listing');
    this.projectsList    = document.getElementById('projects-list');
    this.breadcrumb      = document.getElementById('listing-breadcrumb');
    this.backToGateBtn   = document.getElementById('btn-back-to-categories');
  },
};

/* ─────────────────────────────────────────
   4. LOADER
   A short veil between views. `busy` blocks overlapping
   transitions when someone clicks quickly.
   ───────────────────────────────────────── */
const Loader = {
  busy: false,

  show(duration = 380) {
    const { loader } = dom;
    this.busy = true;
    loader.classList.remove('is-hidden');
    loader.removeAttribute('aria-hidden');

    return new Promise((resolve) => {
      setTimeout(() => {
        loader.classList.add('is-hidden');
        loader.setAttribute('aria-hidden', 'true');
        this.busy = false;
        resolve();
      }, duration);
    });
  },
};

/* ─────────────────────────────────────────
   5. THEME
   ───────────────────────────────────────── */
const Theme = {
  STORAGE_KEY: 'kent_theme',
  META_COLORS: { dark: '#09090A', light: '#FFFFFF' },

  load() {
    let saved = null;
    try { saved = localStorage.getItem(this.STORAGE_KEY); } catch (e) { /* storage blocked */ }
    state.theme = saved === 'light' ? 'light' : 'dark';
    this.apply(state.theme, { persist: false });
  },

  apply(theme, { persist = true } = {}) {
    document.documentElement.setAttribute('data-theme', theme);
    dom.body.setAttribute('data-theme', theme);
    state.theme = theme;

    // Keep browser chrome, the toggle label and the toggle title in step
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', this.META_COLORS[theme]);

    const next = theme === 'dark' ? 'light' : 'dark';
    dom.themeToggle.setAttribute('aria-label', `Switch to ${next} mode`);
    dom.themeToggle.setAttribute('title', `Switch to ${next} mode`);

    if (persist) {
      try { localStorage.setItem(this.STORAGE_KEY, theme); } catch (e) { /* storage blocked */ }
    }
  },

  toggle() {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Brief class that lets every colour cross-fade together
    const root = document.documentElement;
    if (!reduce) {
      root.classList.add('theme-switching');
      clearTimeout(this._switchTimer);
      this._switchTimer = setTimeout(() => root.classList.remove('theme-switching'), 450);
    }

    this.apply(next);
  },
};

/* ─────────────────────────────────────────
   6. ROUTER / SWITCHER
   ───────────────────────────────────────── */
const Router = {
  async navigate(sectionKey) {
    // Ignore clicks while a transition is already running
    if (Loader.busy) return;

    if (state.mobileNavOpen) MobileNav.close();

    // Force complete re-init on projects navigation if clicked from header
    if (sectionKey === 'projects') {
      state.activeProjectCategory = null;
    }

    if (sectionKey === state.activeSection && sectionKey !== 'projects') return;

    await Loader.show(380);

    dom.sections.forEach((el) => {
      el.hidden = true;
      el.classList.remove('is-active');
    });

    const target = document.getElementById(`section-${sectionKey}`);
    if (target) {
      target.hidden = false;

      // Manage projects view resetting flags
      if (sectionKey === 'projects') {
        renderProjectsPortal();
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          target.classList.add('is-active');
        });
      });

      // Move keyboard / screen-reader focus to the new view
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }

    state.activeSection = sectionKey;
    Nav.updateActive(sectionKey);
    document.title = SECTION_TITLES[sectionKey] || SECTION_TITLES.home;

    window.scrollTo({ top: 0, behavior: 'instant' });
  },
};

/* ─────────────────────────────────────────
   7. NAVIGATION HELPERS
   ───────────────────────────────────────── */
const Nav = {
  updateActive(sectionKey) {
    [...dom.navLinks, ...dom.mobileLinks].forEach((link) => {
      const isActive = link.dataset.nav === sectionKey;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  },
};

const MobileNav = {
  open() {
    state.mobileNavOpen = true;
    dom.mobileNav.classList.add('is-open');
    dom.mobileNav.removeAttribute('aria-hidden');
    dom.menuToggle.classList.add('is-open');
    dom.menuToggle.setAttribute('aria-expanded', 'true');
    dom.menuToggle.setAttribute('aria-label', 'Close menu');
  },

  close() {
    state.mobileNavOpen = false;
    dom.mobileNav.classList.remove('is-open');
    dom.mobileNav.setAttribute('aria-hidden', 'true');
    dom.menuToggle.classList.remove('is-open');
    dom.menuToggle.setAttribute('aria-expanded', 'false');
    dom.menuToggle.setAttribute('aria-label', 'Open menu');
  },

  toggle() {
    state.mobileNavOpen ? this.close() : this.open();
  },
};

/* ─────────────────────────────────────────
   8. RENDERERS
   ───────────────────────────────────────── */

/** Restarts the sub-view entrance animation */
function playSubviewEnter(el) {
  el.classList.remove('subview--enter');
  // Force a reflow so the animation restarts even on a re-render
  void el.offsetWidth;
  el.classList.add('subview--enter');
}

/**
 * Handles toggling, counting, and rendering between Gateway selection or Filtered Lists
 */
function renderProjectsPortal() {
  // 1. Refresh Dynamic Categorical Item Quantities
  const counts = { websites: 0, 'video-editing': 0, design: 0 };
  PROJECTS.forEach(p => { if (counts[p.category] !== undefined) counts[p.category]++; });

  const fmt = (n) => `${n} ${n === 1 ? 'project' : 'projects'}`;
  document.getElementById('count-websites').textContent      = fmt(counts.websites);
  document.getElementById('count-video-editing').textContent = fmt(counts['video-editing']);
  document.getElementById('count-design').textContent        = fmt(counts.design);

  // 2. Structural View Routing Block Switch
  if (state.activeProjectCategory === null) {
    // Show Gateway Choice Block Interface
    dom.projectsListing.style.display = 'none';
    dom.projectsListing.classList.remove('subview--enter');

    dom.projectsGateway.style.display = 'block';
    playSubviewEnter(dom.projectsGateway);
  } else {
    // Show Specific Filtered Target Data View
    dom.projectsGateway.style.display = 'none';
    dom.projectsGateway.classList.remove('subview--enter');

    // Update String Label Map Indicators
    dom.breadcrumb.textContent = CATEGORY_LABELS[state.activeProjectCategory] || '';

    // Filter project list arrays
    const filtered = PROJECTS.filter(p => p.category === state.activeProjectCategory);

    if (filtered.length === 0) {
      dom.projectsList.innerHTML = `<div class="projects-empty">No projects added under this folder yet.</div>`;
    } else {
      dom.projectsList.innerHTML = filtered.map((project, idx) => {
        // A link of "#" is a placeholder: show a quiet label instead of a dead link
        const hasLink = project.link && project.link !== '#';
        const linkMarkup = hasLink
          ? /* html */`
            <a class="project__link" href="${escHtml(project.link)}" target="_blank" rel="noopener noreferrer" aria-label="View project: ${escHtml(project.title)} (opens in a new tab)">
              <span>View project</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="8 7 17 7 17 16"></polyline>
              </svg>
            </a>`
          : `<span class="project__link project__link--pending">Link coming soon</span>`;

        return /* html */`
        <article class="project-row" role="listitem" data-project="${escHtml(project.id)}">
          <div class="project__visual">
            <img class="project__img" src="${escHtml(project.image)}" alt="${escHtml(project.imageAlt)}" loading="lazy" decoding="async" />
          </div>
          <div class="project__info">
            <span class="project__index">${String(idx + 1).padStart(2, '0')}</span>
            <h3 class="project__title">${escHtml(project.title)}</h3>
            <div class="project__tags" aria-label="Technologies used">
              ${project.tags.map((tag) => `<span class="project__tag">${escHtml(tag)}</span>`).join('')}
            </div>
            ${project.description ? `<p class="project__desc">${escHtml(project.description)}</p>` : ''}
            ${linkMarkup}
          </div>
        </article>
      `;
      }).join('');

      // Graceful fallback if an image file is missing
      dom.projectsList.querySelectorAll('.project__img').forEach((img) => {
        const markBroken = () => img.closest('.project__visual').classList.add('is-broken');
        img.addEventListener('error', markBroken, { once: true });
        if (img.complete && img.currentSrc && img.naturalWidth === 0) markBroken();
      });
    }

    dom.projectsListing.style.display = 'block';
    playSubviewEnter(dom.projectsListing);
  }
}

async function handleCategoryTransition(categoryKey) {
  if (Loader.busy) return;

  const leaving = state.activeProjectCategory;
  await Loader.show(340);
  state.activeProjectCategory = categoryKey;
  if (categoryKey) state.lastProjectCategory = categoryKey;
  renderProjectsPortal();
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Keep keyboard focus somewhere sensible after the view swaps
  if (categoryKey) {
    dom.backToGateBtn.focus({ preventScroll: true });
  } else {
    const returnTo = document.querySelector(`.category-block[data-category="${leaving || state.lastProjectCategory}"]`);
    if (returnTo) returnTo.focus({ preventScroll: true });
  }
}

function renderExpertise() {
  const container = document.getElementById('expertise-list');
  if (!container) return;

  container.innerHTML = EXPERTISE.map((item) => /* html */`
    <div class="expertise-card" role="listitem">
      ${item.icon ? `<div class="expertise-card__icon" aria-hidden="true">${item.icon}</div>` : ''}
      <h3 class="expertise-card__title">${escHtml(item.title)}</h3>
      <p class="expertise-card__desc">${escHtml(item.desc)}</p>
      <div class="expertise-card__skills" aria-label="Skills">
        ${item.skills.map((s) => `<span class="skill-tag">${escHtml(s)}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderSocials() {
  const container = document.getElementById('social-list');
  if (!container) return;

  container.innerHTML = SOCIALS.map((social) => {
    const inner = /* html */`
        <div class="social-link__left">
          <span class="social-link__icon" aria-hidden="true">${escHtml(social.icon)}</span>
          <div>
            <div class="social-link__name">${escHtml(social.name)}</div>
            <div class="social-link__handle">${escHtml(social.handle)}</div>
          </div>
        </div>`;

    // A url of "#" is a placeholder: render a non-link row so nothing opens a dead tab
    if (!social.url || social.url === '#') {
      return /* html */`
        <li class="social-item" role="listitem">
          <div class="social-link social-link--pending" aria-disabled="true">${inner}
          </div>
        </li>`;
    }

    return /* html */`
      <li class="social-item" role="listitem">
        <a class="social-link" href="${escHtml(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escHtml(social.name)}: ${escHtml(social.handle)} (opens in a new tab)">${inner}
          <span class="social-link__arrow" aria-hidden="true">↗</span>
        </a>
      </li>`;
  }).join('');
}

/* ─────────────────────────────────────────
   9. EVENT DELEGATION
   ───────────────────────────────────────── */
function attachEventListeners() {
  // Global View Navigation Event Assignment
  document.body.addEventListener('click', (e) => {
    const navTarget = e.target.closest('[data-nav]');
    if (navTarget) {
      e.preventDefault();
      Router.navigate(navTarget.dataset.nav);
    }
  });

  // Projects Gateway Subcategory Selection Clones
  document.body.addEventListener('click', (e) => {
    const block = e.target.closest('.category-block');
    if (block) {
      handleCategoryTransition(block.dataset.category);
    }
  });

  // Handle Keyboard execution commands for cards
  document.body.addEventListener('keydown', (e) => {
    const block = e.target.closest('.category-block');
    if (block && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      handleCategoryTransition(block.dataset.category);
    }
  });

  // Back Button to Gateway trigger routing loops
  dom.backToGateBtn.addEventListener('click', () => {
    handleCategoryTransition(null);
  });

  dom.themeToggle.addEventListener('click', () => Theme.toggle());
  dom.menuToggle.addEventListener('click', () => MobileNav.toggle());

  document.addEventListener('click', (e) => {
    if (state.mobileNavOpen && !dom.mobileNav.contains(e.target) && !dom.menuToggle.contains(e.target)) {
      MobileNav.close();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.mobileNavOpen) {
      MobileNav.close();
      dom.menuToggle.focus();
    }
  });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ─────────────────────────────────────────
   10. INITIALISATION
   ───────────────────────────────────────── */
async function init() {
  dom.init();
  Theme.load();

  // Dynamic distribution engine mappings
  renderExpertise();
  renderSocials();
  renderProjectsPortal();

  attachEventListeners();

  const homeSection = document.getElementById('section-home');
  homeSection.hidden = false;

  await Loader.show(700);
  homeSection.classList.add('is-active');
  Nav.updateActive('home');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
