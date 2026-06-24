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
    imageAlt: 'Lumara e-commerce dashboard UI',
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
    imageAlt: '',
    link: '#',
  },
  {
    id: 'p3',
    index: '03',
    category: 'design',
    title: 'Cover/Header Graphic Design',
    description: '',
    tags: ['Alight Motion'],
    image: 'images/graphic.jpg',
    imageAlt: '',
    link: '#',
  },
  {
    id: 'p4',
    index: '04',
    category: 'video-editing',
    title: 'Mograph/Typograph',
    description: '',
    tags: ['Sound Design', 'Alight Motion'],
    image: 'images/vid3.gif',
    imageAlt: '',
    link: '#',
  },
  {
    id: 'p4',
    index: '04',
    category: 'video-editing',
    title: 'Glitch',
    description: '',
    tags: ['Sound Design', 'Alight Motion'],
    image: 'images/vid4.gif',
    imageAlt: '',
    link: '#',
  },
  {
    id: 'p4',
    index: '04',
    category: 'video-editing',
    title: 'Flow/Freestyle',
    description: '',
    tags: ['Sound Design', 'Alight Motion'],
    image: 'images/vid1.gif',
    imageAlt: '',
    link: '#',
  },
  {
    id: 'p4',
    index: '04',
    category: 'video-editing',
    title: 'Flow/Freestyle',
    description: '',
    tags: ['Sound Design', 'Alight Motion'],
    image: 'images/vid2.gif',
    imageAlt: '',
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

/* ─────────────────────────────────────────
   2. APP STATE
   ───────────────────────────────────────── */
const state = {
  activeSection: 'home',
  theme: 'dark',
  mobileNavOpen: false,
  
  // Nested view tracking inside the projects portal
  activeProjectCategory: null, // null means gateway entry, otherwise 'websites', 'video-editing', 'design'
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
   ───────────────────────────────────────── */
const Loader = {
  show(duration = 700) {
    const { loader } = dom;
    loader.classList.remove('is-hidden');
    loader.removeAttribute('aria-hidden');

    return new Promise((resolve) => {
      setTimeout(() => {
        loader.classList.add('is-hidden');
        loader.setAttribute('aria-hidden', 'true');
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

  load() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    state.theme = saved === 'light' ? 'light' : 'dark';
    this.apply(state.theme);
  },

  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    dom.body.setAttribute('data-theme', theme);
    state.theme = theme;
    localStorage.setItem(this.STORAGE_KEY, theme);
  },

  toggle() {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    this.apply(next);
  },
};

/* ─────────────────────────────────────────
   6. ROUTER / SWITCHER
   ───────────────────────────────────────── */
const Router = {
  async navigate(sectionKey) {
    // Force complete re-init on projects navigation if clicked from header
    if (sectionKey === 'projects') {
      state.activeProjectCategory = null;
    }

    if (sectionKey === state.activeSection && sectionKey !== 'projects') return;

    const loaderPromise = Loader.show(700);
    await loaderPromise;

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
    }

    state.activeSection = sectionKey;
    Nav.updateActive(sectionKey);

    if (state.mobileNavOpen) MobileNav.close();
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
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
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
  },

  close() {
    state.mobileNavOpen = false;
    dom.mobileNav.classList.remove('is-open');
    dom.mobileNav.setAttribute('aria-hidden', 'true');
    dom.menuToggle.classList.remove('is-open');
    dom.menuToggle.setAttribute('aria-expanded', 'false');
  },

  toggle() {
    state.mobileNavOpen ? this.close() : this.open();
  },
};

/* ─────────────────────────────────────────
   8. RENDERERS
   ───────────────────────────────────────── */

/**
 * Handles toggling, counting, and rendering between Gateway selection or Filtered Lists
 */
function renderProjectsPortal() {
  // 1. Refresh Dynamic Categorical Item Quantities
  const counts = { websites: 0, 'video-editing': 0, design: 0 };
  PROJECTS.forEach(p => { if(counts[p.category] !== undefined) counts[p.category]++; });
  
  document.getElementById('count-websites').innerText = `${counts.websites} ${counts.websites === 1 ? 'project' : 'projects'}`;
  document.getElementById('count-video-editing').innerText = `${counts['video-editing']} ${counts['video-editing'] === 1 ? 'project' : 'projects'}`;
  document.getElementById('count-design').innerText = `${counts.design} ${counts.design === 1 ? 'project' : 'projects'}`;

  // 2. Structural View Routing Block Switch
  if (state.activeProjectCategory === null) {
    // Show Gateway Choice Block Interface
    dom.projectsListing.style.display = 'none';
    dom.projectsListing.classList.remove('subview--enter');
    
    dom.projectsGateway.style.display = 'block';
    requestAnimationFrame(() => dom.projectsGateway.classList.add('subview--enter'));
  } else {
    // Show Specific Filtered Target Data View
    dom.projectsGateway.style.display = 'none';
    dom.projectsGateway.classList.remove('subview--enter');

    // Update String Label Map Indicators
    const labelMap = { 'websites': 'Websites', 'video-editing': 'Video Editing', 'design': 'Graphic & Clothing Design' };
    dom.breadcrumb.innerText = labelMap[state.activeProjectCategory] || '';

    // Filter project list arrays
    const filtered = PROJECTS.filter(p => p.category === state.activeProjectCategory);
    
    if (filtered.length === 0) {
      dom.projectsList.innerHTML = `<div class="projects-empty">No projects added under this folder yet.</div>`;
    } else {
      dom.projectsList.innerHTML = filtered.map((project, idx) => /* html */`
        <article class="project-row" role="listitem" data-project="${project.id}">
          <div class="project__visual">
            <img class="project__img" src="${escHtml(project.image)}" alt="${escHtml(project.imageAlt)}" loading="lazy" decoding="async" />
          </div>
          <div class="project__info">
            <span class="project__index">0${idx + 1}</span>
            <h3 class="project__title">${escHtml(project.title)}</h3>
            <div class="project__tags" aria-label="Technologies used">
              ${project.tags.map((tag) => `<span class="project__tag">${escHtml(tag)}</span>`).join('')}
            </div>
            <p class="project__desc">${escHtml(project.description)}</p>
            <a class="project__link" href="${escHtml(project.link)}" target="_blank" rel="noopener noreferrer" aria-label="View Project">
              View Project
            </a>
          </div>
        </article>
      `).join('');
    }

    dom.projectsListing.style.display = 'block';
    requestAnimationFrame(() => dom.projectsListing.classList.add('subview--enter'));
  }
}

async function handleCategoryTransition(categoryKey) {
  await Loader.show(600);
  state.activeProjectCategory = categoryKey;
  renderProjectsPortal();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderExpertise() {
  const container = document.getElementById('expertise-list');
  if (!container) return;

  container.innerHTML = EXPERTISE.map((item) => /* html */`
    <div class="expertise-card" role="listitem">
      <div class="expertise-card__icon" aria-hidden="true">${item.icon}</div>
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

  container.innerHTML = SOCIALS.map((social) => /* html */`
    <li class="social-item" role="listitem">
      <a class="social-link" href="${escHtml(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escHtml(social.name)}">
        <div class="social-link__left">
          <span class="social-link__icon" aria-hidden="true">${escHtml(social.icon)}</span>
          <div>
            <div class="social-link__name">${escHtml(social.name)}</div>
            <div class="social-link__handle">${escHtml(social.handle)}</div>
          </div>
        </div>
        <span class="social-link__arrow" aria-hidden="true">↗</span>
      </a>
    </li>
  `).join('');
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

  await Loader.show(900);
  homeSection.classList.add('is-active');
  Nav.updateActive('home');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}