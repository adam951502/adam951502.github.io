import { createDataStore } from '../assets/js/data.js';
import { createI18nController } from '../assets/js/i18n.js';
import { createElement as element, setSafeTranslatedMarkup } from '../assets/js/shared.js';

const byId = (id) => document.getElementById(id);
const data = createDataStore({
  projects: '../assets/data/projects.bundle.json',
  experience: '../assets/data/experience.json'
});
const featuredIds = ['production-copilot', 'stock-toolkit', 'heraklion'];
const skills = [
  ['ai', 'ri-brain-line'],
  ['data', 'ri-database-2-line'],
  ['frameworks', 'ri-code-s-slash-line'],
  ['languages', 'ri-compass-3-line'],
  ['mechanical', 'ri-settings-3-line']
];
const labels = {
  en: {
    featured: 'Selected work', archive: 'Project index', email: 'Email me', contact: 'Get in touch.',
    intro: 'I build software for people who work with complex data, from production planners to engineering researchers.',
    search: 'Search projects', clear: 'Clear search',
    empty: 'No matching projects found.', reset: 'Reset filters', skip: 'Skip to content',
    previous: 'Previous project', next: 'Next project', close: 'Close project details',
    expand: 'Expand all', collapse: 'Collapse all', unavailable: 'Projects could not be loaded.',
    noExperience: 'Experience could not be loaded.', light: 'Switch to light theme', dark: 'Switch to dark theme'
  },
  zh: {
    featured: '精選作品', archive: '專案總覽', email: '寄信給我', contact: '聯絡我',
    intro: '我為需要處理複雜資料的人開發軟體，從生產規劃人員到工程研究者。',
    search: '搜尋專案', clear: '清除搜尋',
    empty: '找不到符合條件的專案。', reset: '重設篩選', skip: '跳至主要內容',
    previous: '上一個專案', next: '下一個專案', close: '關閉專案詳情',
    expand: '全部展開', collapse: '全部收合', unavailable: '無法載入專案。',
    noExperience: '無法載入工作經歷。', light: '切換至淺色模式', dark: '切換至深色模式'
  }
};

const projectGrid = byId('projects-grid');
const featuredGrid = byId('featured-projects-grid');
const search = byId('project-search');
const filters = [...document.querySelectorAll('.filter-pill')];
const drawer = byId('project-drawer-backdrop');
const drawerBody = byId('drawer-body');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let animate;

function playEntrance(target, offset, duration) {
  if (reducedMotion.matches || !animate) return;
  animate(target, { opacity: [0.8, 1], transform: ['translateY(' + offset + 'px)', 'translateY(0)'] }, {
    duration, ease: [0.22, 1, 0.36, 1]
  });
}

if (!reducedMotion.matches) {
  // Keep the content and controls independent from the optional animation library.
  import('https://cdn.jsdelivr.net/npm/motion@15.0.2/mini/+esm')
    .then(motion => {
      animate = motion.animate;
      if (window.scrollY === 0) playEntrance(document.querySelector('.hero-title'), 8, 0.32);
    })
    .catch(() => {});
}
const experienceList = byId('experience-list');
const expandExperience = byId('toggle-all-exp');
const themeToggle = byId('theme-toggle');
let language = 'en';
let translate = () => '';
let category = 'all';
let drawerProjects = [];
let drawerIndex = 0;
let theme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';

function icon(className) {
  const node = element('i', className);
  node.setAttribute('aria-hidden', 'true');
  return node;
}

function image(path, alt, className) {
  const node = element('img', className);
  node.src = '../' + path.replace(/^\.\//, '');
  node.alt = alt;
  node.loading = 'lazy';
  node.decoding = 'async';
  return node;
}

function chips(values) {
  const row = element('div', 'chip-row');
  row.append(...values.map(value => element('span', 'tech-chip', value)));
  return row;
}

function createProjectCard(project, collection, featured = false) {
  const content = project.content[language] || project.content.en;
  const categoryName = translate(project.pillKey);
  const card = element('article', 'project-card');
  if (featured) {
    const thumb = element('div', 'project-thumb');
    const fallback = element('span', 'thumb-fallback', content.title);
    fallback.hidden = true;
    const thumbnail = image(project.image, '');
    thumbnail.addEventListener('error', () => {
      thumbnail.hidden = true;
      fallback.hidden = false;
    }, { once: true });
    thumb.append(thumbnail, fallback);
    card.append(thumb);
  }

  const body = element('div', 'project-body');
  const meta = element('div', 'project-meta');
  meta.append(element('span', 'project-cat-tag', categoryName), element('span', 'project-dates', content.dates));
  const title = element('h3', 'project-title', content.title);
  const open = element('button', 'card-footer-cta');
  open.type = 'button';
  open.setAttribute('aria-label', translate('projects.toggle.open') + ' · ' + content.title);
  open.setAttribute('aria-haspopup', 'dialog');
  open.append(icon('ri-arrow-right-up-line'));
  open.addEventListener('click', () => {
    drawerProjects = collection;
    drawerIndex = collection.indexOf(project);
    renderDrawer();
    drawer.showModal();
    playEntrance(byId('project-drawer'), 12, 0.22);
  });
  body.append(meta, title, open);
  if (featured) body.append(element('p', 'project-summary', content.summary));
  card.append(body);
  return card;
}

function renderProjects() {
  const all = data.getProjectsData();
  const query = search.value.trim().toLowerCase();
  const matching = all.filter(project => {
    if (category !== 'all' && category !== project.category) return false;
    const words = [project.id, ...project.chips];
    for (const content of Object.values(project.content)) {
      words.push(content.title, content.summary, content.role);
    }
    return words.join(' ').toLowerCase().includes(query);
  });
  const status = byId('projects-status');
  status.textContent = all.length ? matching.length + ' / ' + all.length : labels[language].unavailable;
  status.classList.toggle('visually-hidden', all.length > 0);
  byId('projects-empty').hidden = !all.length || matching.length > 0;
  byId('clear-search').hidden = !search.value;
  projectGrid.replaceChildren(...matching.map(project => createProjectCard(project, matching)));
}

function selectCategory(selected) {
  category = selected;
  for (const button of filters) {
    const active = button.dataset.filter === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  renderProjects();
}

function renderDrawer() {
  const project = drawerProjects[drawerIndex];
  const content = project.content[language] || project.content.en;
  byId('drawer-category').replaceChildren(icon(project.icon), translate(project.pillKey));
  byId('drawer-prev').disabled = byId('drawer-next').disabled = drawerProjects.length < 2;
  const header = element('div', 'drawer-header');
  const title = element('h2', '', content.title);
  title.id = 'drawer-title';
  header.append(element('span', 'project-dates', content.dates), title,
    element('p', 'section-lede', content.summary));
  const meta = element('div', 'drawer-meta-grid');
  for (const field of ['role', 'status']) {
    const item = element('div', 'drawer-meta-item');
    item.append(element('small', '', translate('projects.detail.' + field)), element('strong', '', content[field]));
    meta.append(item);
  }

  drawerBody.replaceChildren(image(project.image, '', 'drawer-hero-img'), header, meta, chips(project.chips));
  const addSection = (key, contentNode) => {
    const section = element('section', 'drawer-section');
    section.append(element('h3', '', translate('projects.detail.' + key)), contentNode);
    drawerBody.append(section);
  };
  addSection('challenge', element('p', '', content.challenge));
  for (const key of ['contribution', 'technical']) {
    const list = element('ul', 'drawer-list');
    list.append(...content[key].map(text => element('li', '', text)));
    addSection(key, list);
  }
  const architecture = element('div');
  if (project.architectureImage) {
    architecture.append(image(project.architectureImage,
      content.title + ' · ' + translate('projects.detail.architectureImage'), 'drawer-architecture-image'));
  }
  const flow = element('ol', 'arch-grid');
  for (const step of content.architecture) {
    const item = element('li', 'arch-box');
    item.append(element('strong', '', step.label), element('span', '', step.detail));
    flow.append(item);
  }
  architecture.append(flow);
  addSection('architecture', architecture);
  const outcomes = element('ul', 'drawer-list');
  outcomes.append(...content.outcomes.map(text => element('li', '', text)));
  addSection('outcomes', outcomes);

  if (project.links?.length) {
    const links = element('div', 'drawer-links-row');
    for (const link of project.links) {
      const url = new URL(link.url, location.href);
      if (url.protocol !== 'https:' && url.protocol !== 'http:') continue;
      const anchor = element('a', 'secondary-btn compact-btn', link.label);
      anchor.href = url.href;
      anchor.target = '_blank';
      anchor.rel = 'noopener';
      links.append(anchor);
    }
    if (links.childElementCount) addSection('links', links);
  }
  drawerBody.scrollTop = 0;
}

function syncExperienceButton() {
  const entries = [...experienceList.children];
  const expanded = entries.length > 0 && entries.every(entry => entry.open);
  expandExperience.hidden = !entries.length;
  expandExperience.setAttribute('aria-expanded', String(expanded));
  byId('toggle-all-exp-label').textContent = labels[language][expanded ? 'collapse' : 'expand'];
}

function renderExperience() {
  const previous = new Map([...experienceList.children].map(entry => [entry.dataset.id, entry.open]));
  const entries = data.getExperienceData().map(item => {
    const details = element('details', 'exp-item');
    details.dataset.id = item.id;
    details.open = previous.get(item.id) ?? item.open;
    details.addEventListener('toggle', syncExperienceButton);
    const heading = element('summary', 'exp-summary');
    const info = element('div', 'exp-main-info');
    info.append(element('span', 'exp-dates', translate(item.datesKey)),
      element('h3', 'exp-title', translate(item.titleKey)));
    const badge = element('span', 'role-pill');
    badge.append(icon(item.pillIcon), translate(item.pillKey));
    const right = element('div', 'exp-right');
    right.append(badge, icon('ri-arrow-down-s-line exp-chevron'));
    heading.append(info, right);

    const body = element('div', 'exp-content');
    const bullets = element('ul', 'exp-bullets');
    setSafeTranslatedMarkup(bullets, translate(item.listKey));
    body.append(element('p', 'exp-desc', translate(item.descKey)), bullets);
    details.append(heading, body);
    return details;
  });
  experienceList.replaceChildren(...entries);
  const status = byId('experience-status');
  status.hidden = entries.length > 0;
  status.textContent = labels[language].noExperience;
  syncExperienceButton();
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  byId('meta-theme-color').content = theme === 'dark' ? '#161813' : '#f5f4ee';
  byId('theme-icon').className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
  themeToggle.setAttribute('aria-label', labels[language][theme === 'dark' ? 'light' : 'dark']);
}

function renderPage() {
  const copy = labels[language];
  byId('lang-label').textContent = language === 'zh' ? 'EN' : '繁';
  byId('featured-label').textContent = copy.featured;
  byId('work-link-label').textContent = copy.featured;
  byId('archive-link-label').textContent = copy.archive;
  byId('archive-title').textContent = copy.archive;
  byId('intro-copy').textContent = copy.intro;
  byId('email-link').textContent = copy.email;
  byId('contact-heading').textContent = copy.contact;
  byId('empty-state-text').textContent = copy.empty;
  byId('reset-filters-btn').textContent = copy.reset;
  document.querySelector('.skip-link').textContent = copy.skip;
  search.placeholder = copy.search;
  for (const [id, label] of [
    ['project-search', 'search'], ['clear-search', 'clear'], ['drawer-prev', 'previous'],
    ['drawer-next', 'next'], ['drawer-close', 'close']
  ]) byId(id).setAttribute('aria-label', copy[label]);
  applyTheme();

  const all = data.getProjectsData();
  const featured = featuredIds.map(id => all.find(project => project.id === id)).filter(Boolean);
  featuredGrid.closest('.featured-block').hidden = !featured.length;
  featuredGrid.replaceChildren(...featured.map(project => createProjectCard(project, featured, true)));
  for (const button of filters) {
    const filter = button.dataset.filter;
    byId('count-' + filter).textContent = filter === 'all' ? all.length
      : all.filter(project => project.category === filter).length;
  }
  renderProjects();
  renderExperience();

  byId('skills-grid').replaceChildren(...skills.map(([key, glyph]) => {
    const card = element('article', 'skill-card');
    const row = element('div', 'skill-card-top');
    const kicker = element('span', 'skill-kicker');
    kicker.append(icon(glyph), translate('skills.' + key + '.kicker'));
    row.append(kicker, element('span', 'skill-count', translate('skills.' + key + '.count')));
    card.append(row, element('h3', '', translate('skills.' + key + '.label')),
      element('p', '', translate('skills.' + key + '.note')));
    return card;
  }));

  byId('education-grid').replaceChildren(...['freiburg', 'ntust', 'cgu'].map(key => {
    const card = element('article', 'edu-card');
    const field = name => translate('education.' + key + '.' + name);
    card.append(element('span', 'edu-dates', field('dates')), element('h3', '', field('title')),
      element('p', 'edu-detail', field('detail')), element('p', 'edu-note', field('note')));
    return card;
  }));
}

const i18n = createI18nController({
  i18nBasePath: '../assets/i18n',
  pageTitleKey: null,
  onApply({ lang, translate: nextTranslate }) {
    language = lang;
    translate = nextTranslate;
    renderPage();
  }
});

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  applyTheme();
});
applyTheme();

const resume = byId('header-resume-dropdown');
const resumeButton = byId('header-resume-btn');
function setResumeOpen(open) {
  resume.classList.toggle('open', open);
  resumeButton.setAttribute('aria-expanded', String(open));
}
resumeButton.addEventListener('click', () => setResumeOpen(!resume.classList.contains('open')));
document.addEventListener('click', event => {
  if (!resume.contains(event.target)) setResumeOpen(false);
});
resume.addEventListener('focusout', event => {
  if (!resume.contains(event.relatedTarget)) setResumeOpen(false);
});
resume.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !resume.classList.contains('open')) return;
  setResumeOpen(false);
  resumeButton.focus();
});

filters.forEach(button => button.addEventListener('click', () => selectCategory(button.dataset.filter)));
search.addEventListener('input', renderProjects);
byId('clear-search').addEventListener('click', () => {
  search.value = '';
  renderProjects();
  search.focus();
});
byId('reset-filters-btn').addEventListener('click', () => {
  search.value = '';
  selectCategory('all');
  filters[0].focus();
});
expandExperience.addEventListener('click', () => {
  const open = expandExperience.getAttribute('aria-expanded') !== 'true';
  for (const entry of experienceList.children) entry.open = open;
  syncExperienceButton();
});

byId('drawer-close').addEventListener('click', () => drawer.close());
drawer.addEventListener('click', event => {
  if (event.target === drawer) drawer.close();
});
for (const [control, step] of [['drawer-prev', -1], ['drawer-next', 1]]) {
  byId(control).addEventListener('click', () => {
    drawerIndex = (drawerIndex + step + drawerProjects.length) % drawerProjects.length;
    renderDrawer();
  });
}

const navLinks = [...document.querySelectorAll('[data-nav]')];
const navSections = [...new Set(navLinks.map(link => byId(link.dataset.nav)))];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of navLinks) {
      const active = link.dataset.nav === entry.target.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-30% 0px -55% 0px' });
navSections.forEach(section => observer.observe(section));

await data.ensureData();
await i18n.applyTranslations();
i18n.bind();
