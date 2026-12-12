(() => {
  const FEATURED_IDS = ['stock-toolkit', 'production-copilot', 'chatbot'];

  const TOPOLOGY_PRESETS = {
    rag: {
      projectId: 'production-copilot',
      nodes: [
        ['Query', 'Intent'],
        ['GraphDB', 'Ontology'],
        ['Vector', 'Chroma'],
        ['Grounded', 'Answer']
      ],
      stack: 'LangGraph · Neo4j · Ollama · FastAPI',
      en: {
        cta: 'Inspect Copilot Case',
        desc: 'Hybrid graph + vector retrieval grounded in manufacturing rules with local on-prem LLM inference.'
      },
      zh: {
        cta: '查看 Copilot 案例',
        desc: '結合知識圖譜與向量檢索，並以地端 Ollama 模型提供具依據的製造規劃問答。'
      }
    },
    cv: {
      projectId: 'udi-decoder',
      nodes: [
        ['Carton', 'Image'],
        ['Box ROI', 'OpenCV'],
        ['ZXing', 'GS1 Parse'],
        ['PASS /', 'REVIEW']
      ],
      stack: 'Python · OpenCV · ZXing · GS1 UDI',
      en: {
        cta: 'Inspect Vision POC',
        desc: 'Multi-box Data Matrix decoding pipeline with density-aware rescue budgets and safe PASS/REVIEW gates.'
      },
      zh: {
        cta: '查看視覺解碼案例',
        desc: '高密度紙箱多條碼定位與 GS1 UDI 解析管線，具備完整度驗證與安全覆核分流機制。'
      }
    },
    cloud: {
      projectId: 'stock-toolkit',
      nodes: [
        ['Client', 'Workspace'],
        ['CF Edge', 'Functions'],
        ['Supabase', 'Postgres'],
        ['Market', 'Sync API']
      ],
      stack: 'Cloudflare Pages · Supabase · OAuth · RPC',
      en: {
        cta: 'Inspect Analytics App',
        desc: 'Private Taiwan/US portfolio analytics workspace with OAuth, transactional RPC, and edge market adapters.'
      },
      zh: {
        cta: '查看投資分析工作區',
        desc: '整合台美股持倉、交易式 RPC 與邊緣市場報價 API 的跨裝置私有雲端分析平台。'
      }
    }
  };

  const SKILL_DOMAINS = [
    {
      key: 'ai',
      icon: 'ri-robot-2-line',
      clusters: [
        {
          labelKey: 'skills.cluster.orchestration',
          items: [
            { name: 'LangChain', img: 'assets/images/skill-icons/langchain.svg', query: 'RAG' },
            { name: 'LangGraph', img: 'assets/images/skill-icons/langgraph.svg', query: 'RAG' },
            { name: 'LlamaIndex', img: 'assets/images/skill-icons/llamaindex.png', query: 'RAG' },
            { nameKey: 'skills.item.agentic', icon: 'ri-route-line', query: 'Agentic' }
          ]
        },
        {
          labelKey: 'skills.cluster.semantic',
          items: [
            { name: 'SPARQL', icon: 'ri-article-line', query: 'SPARQL' },
            { name: 'GraphDB', icon: 'ri-node-tree', query: 'Graph' },
            { name: 'Neo4j', icon: 'ri-share-forward-line', query: 'Neo4j' },
            { nameKey: 'skills.preview.ontology', icon: 'ri-brain-line', query: 'Ontology' },
            { nameKey: 'skills.preview.graphs', icon: 'ri-share-box-line', query: 'Knowledge Graph' }
          ]
        },
        {
          labelKey: 'skills.cluster.experience',
          items: [
            { name: 'Ollama', icon: 'ri-cpu-line', query: 'Ollama' },
            { name: 'Chainlit', icon: 'ri-chat-3-line', query: 'Chainlit' },
            { name: 'RAG / GraphRAG', icon: 'ri-search-eye-line', query: 'RAG' },
            { name: 'Chroma', icon: 'ri-database-2-line', query: 'Chroma' }
          ]
        }
      ]
    },
    {
      key: 'frameworks',
      icon: 'ri-code-box-line',
      clusters: [
        {
          labelKey: 'skills.cluster.pipeline',
          items: [
            { name: 'Python', img: 'assets/images/skill-icons/python.svg', query: 'Python' },
            { name: 'Postgres / SQL', icon: 'ri-database-2-line', query: 'Postgres' },
            { name: 'Pandas', img: 'assets/images/skill-icons/pandas.svg', query: 'Pandas' },
            { name: 'OpenCV', icon: 'ri-camera-lens-line', query: 'OpenCV' },
            { name: 'GS1 UDI', icon: 'ri-qr-scan-2-line', query: 'GS1' }
          ]
        },
        {
          labelKey: 'skills.cluster.application',
          items: [
            { name: 'FastAPI', img: 'assets/images/skill-icons/fastapi.svg', query: 'FastAPI' },
            { name: 'Flask', img: 'assets/images/skill-icons/flask.svg', query: 'Flask' },
            { name: 'Vue 3', icon: 'ri-vuejs-line', query: 'Vue' },
            { name: 'Node.js / Express', icon: 'ri-server-line', query: 'Express' },
            { name: 'Telegram Bot', icon: 'ri-telegram-2-line', query: 'Telegram' }
          ]
        },
        {
          labelKey: 'skills.cluster.runtime',
          items: [
            { name: 'Docker', img: 'assets/images/icon-docker.svg', query: 'Docker' },
            { name: 'Cloudflare', icon: 'ri-cloud-line', query: 'Cloudflare' },
            { name: 'Supabase', icon: 'ri-database-line', query: 'Supabase' },
            { name: 'Playwright', icon: 'ri-window-line', query: 'Playwright' }
          ]
        }
      ]
    },
    {
      key: 'languages',
      icon: 'ri-compass-3-line',
      clusters: [
        {
          labelKey: 'skills.cluster.lead',
          items: [
            { nameKey: 'skills.item.ownership', icon: 'ri-user-star-line', query: '' },
            { nameKey: 'skills.item.requirements', icon: 'ri-file-list-3-line', query: '' },
            { nameKey: 'skills.item.agile', icon: 'ri-loop-left-line', query: '' },
            { nameKey: 'skills.item.solutionArchitecture', icon: 'ri-building-4-line', query: '' }
          ]
        },
        {
          labelKey: 'skills.cluster.delivery',
          items: [
            { name: 'Git / GitLab', icon: 'ri-git-branch-line', query: 'Git' },
            { name: 'GitHub Actions', img: 'assets/images/skill-github-action.svg', query: 'GitHub' },
            { name: 'CI/CD', icon: 'ri-tools-line', query: 'CI/CD' },
            { name: 'Jira / Notion', icon: 'ri-task-line', query: 'Notion' }
          ]
        }
      ]
    },
    {
      key: 'mechanical',
      icon: 'ri-tools-line',
      clusters: [
        {
          labelKey: 'skills.cluster.modeling',
          items: [
            { name: 'LS-DYNA', img: 'assets/images/skill-icons/ls-dyna.png', query: 'LS-DYNA' },
            { name: 'FEM', icon: 'ri-box-3-line', query: 'FEM' },
            { name: 'Moldex3D', icon: 'ri-shape-2-line', query: 'Moldex3D' },
            { name: 'SolidWorks', icon: 'ri-compasses-2-line', query: 'SolidWorks' }
          ]
        },
        {
          labelKey: 'skills.cluster.physical',
          items: [
            { name: 'Arduino', icon: 'ri-cpu-line', query: 'Arduino' },
            { name: 'MATLAB', icon: 'ri-pulse-line', query: 'MATLAB' },
            { nameKey: 'skills.item.control', icon: 'ri-focus-3-line', query: 'Control' },
            { nameKey: 'skills.item.experimentation', icon: 'ri-flask-line', query: 'Fatigue' }
          ]
        }
      ]
    }
  ];

  const EDU_MILESTONES = [
    {
      key: 'cgu',
      period: '2012 – 2016',
      logo: 'assets/images/cgu.png',
      alt: 'Chang Gung University',
      extras: ['education.cgu.detail'],
      isLatest: false
    },
    {
      key: 'ntust',
      period: '2018',
      logo: 'assets/images/NTUST_logo.png',
      alt: 'NTUST',
      extras: ['education.ntust.detail'],
      isLatest: false
    },
    {
      key: 'freiburg',
      period: '2018 – 2021',
      logo: 'assets/images/uni.png',
      alt: 'University of Freiburg',
      extras: ['education.freiburg.thesis', 'education.freiburg.grade'],
      isLatest: true
    }
  ];

  const state = {
    lang: localStorage.getItem('lang') || (navigator.language && navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'),
    theme: localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    filter: 'all',
    search: '',
    viewMode: 'grid',
    activeTopo: 'rag',
    activeJourneyStep: 4,
    expFilter: 'all',
    showAllExpItems: false,
    allExpExpanded: false,
    openExpIds: new Set(['freelance-taiwan']),
    openEduKeys: new Set(['freiburg']),
    activeEduIndex: 2,
    projects: [],
    experience: [],
    i18n: { en: {}, zh: {} },
    filteredProjects: [],
    activeProjectIndex: -1
  };

  function t(key, fallback = '') {
    const dict = state.i18n[state.lang] || state.i18n.en || {};
    return dict[key] !== undefined ? dict[key] : (state.i18n.en[key] !== undefined ? state.i18n.en[key] : fallback);
  }

  function resolveAssetSrc(relPath) {
    if (!relPath) return '';
    if (relPath.startsWith('http') || relPath.startsWith('../')) return relPath;
    return '../' + relPath.replace(/^\.\//, '');
  }

  /* Split "2025 年 11 月 - 目前 | 台北，台灣" into clean compact non-wrapping date + location */
  function parseDateAndLocation(raw) {
    const parts = String(raw || '').split('|').map(s => s.trim());
    const dateRaw = parts[0] || '';
    const location = parts[1] || '';

    // Format Chinese date cleanly: "2025 年 11 月 - 目前" -> "2025.11 – 目前"
    let compactDate = dateRaw;
    if (/年/.test(dateRaw)) {
      compactDate = dateRaw
        .replace(/(\d{4})\s*年\s*(\d{1,2})\s*月/g, (_, y, m) => `${y}.${m.padStart(2, '0')}`)
        .replace(/\s*-\s*/g, ' – ');
    } else {
      compactDate = dateRaw.replace(/\s*-\s*/g, ' – ');
    }
    return { compactDate, location, dateRaw };
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const icon = document.getElementById('theme-icon');
    const metaTheme = document.getElementById('meta-theme-color');
    if (icon) icon.className = theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line';
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#15110f' : '#f5efe8');
  }

  function applyTranslations() {
    const isChinese = state.lang === 'zh';
    document.documentElement.lang = isChinese ? 'zh-Hant' : 'en';
    document.getElementById('lang-toggle').setAttribute('aria-checked', String(isChinese));
    const langLabel = document.getElementById('lang-label');
    langLabel.lang = document.documentElement.lang;
    langLabel.textContent = isChinese ? '中' : 'EN';
    document.getElementById('backToTop').setAttribute('aria-label', isChinese ? '回到頂端' : 'Back to top');
    document.getElementById('affiliation-pause').textContent = isChinese ? '暫停輪播' : 'Pause scrolling';

    const searchInput = document.getElementById('project-search');
    if (searchInput) {
      searchInput.placeholder = state.lang === 'zh'
        ? '搜尋 Python、RAG、Docker、FastAPI...'
        : 'Search Python, RAG, Docker, FastAPI...';
    }

    const expAllBtn = document.getElementById('exp-filter-all');
    const expIndBtn = document.getElementById('exp-filter-industry');
    const expResBtn = document.getElementById('exp-filter-research');
    if (expAllBtn) expAllBtn.textContent = state.lang === 'zh' ? '全部軌跡 (11)' : 'All Tracks (11)';
    if (expIndBtn) expIndBtn.textContent = state.lang === 'zh' ? '產業與創業' : 'Industry & Founder';
    if (expResBtn) expResBtn.textContent = state.lang === 'zh' ? '研究與實習' : 'Research & Academic';

    const toggleAllLbl = document.getElementById('toggle-all-exp-label');
    if (toggleAllLbl) {
      toggleAllLbl.textContent = state.allExpExpanded
        ? (state.lang === 'zh' ? '全部收合' : 'Collapse All')
        : (state.lang === 'zh' ? '全部展開' : 'Expand All');
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val && typeof val === 'string') {
        el.textContent = val;
      }
    });
  }

  /* Interactive Topology Console */
  function renderTopology(modeKey) {
    state.activeTopo = modeKey;
    const preset = TOPOLOGY_PRESETS[modeKey] || TOPOLOGY_PRESETS.rag;
    document.querySelectorAll('.topo-tab').forEach(btn => {
      const active = btn.getAttribute('data-topo') === modeKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    preset.nodes.forEach((pair, idx) => {
      const titleEl = document.getElementById(`svg-n${idx + 1}`);
      const subEl = document.getElementById(`svg-s${idx + 1}`);
      if (titleEl) titleEl.textContent = pair[0];
      if (subEl) subEl.textContent = pair[1];
    });

    document.getElementById('topo-stack').textContent = preset.stack;
    const copy = preset[state.lang] || preset.en;
    document.getElementById('topo-cta-text').textContent = copy.cta;
    document.getElementById('topo-desc').textContent = copy.desc;
  }

  /* Interactive 5-Stage Career Journey */
  function renderJourney() {
    const nodesContainer = document.getElementById('journey-nodes');
    const detailPanel = document.getElementById('journey-detail-panel');
    const fillBar = document.getElementById('journey-progress-fill');
    if (!nodesContainer || !detailPanel) return;

    const steps = [1, 2, 3, 4, 5].map(num => ({
      num,
      title: t(`journey.step${num}.title`),
      body: t(`journey.step${num}.body`)
    }));

    nodesContainer.innerHTML = steps.map((s, idx) => `
      <button type="button" class="journey-node-btn ${idx === state.activeJourneyStep ? 'active' : ''}"
        data-journey-idx="${idx}" role="tab" aria-selected="${idx === state.activeJourneyStep}">
        <span class="j-step-badge">STAGE 0${s.num}</span>
        <strong>${s.title}</strong>
        <span class="j-sub">${s.body}</span>
      </button>
    `).join('');

    const current = steps[state.activeJourneyStep] || steps[0];
    if (fillBar) {
      fillBar.style.width = `${((state.activeJourneyStep + 1) / steps.length) * 100}%`;
    }

    const jumpHint = state.lang === 'zh' ? '探索相關專案' : 'Explore matching work';
    const stageCategories = ['mechanics', 'data', 'data', 'genai', 'all'];
    const targetCat = stageCategories[state.activeJourneyStep] || 'all';

    detailPanel.innerHTML = `
      <div>
        <span class="mono-tag">STAGE 0${current.num} / 05</span>
        <h3>${current.title}</h3>
        <p>${current.body}</p>
      </div>
      <button type="button" class="secondary-btn compact-btn" id="journey-filter-jump" data-target-cat="${targetCat}">
        <i class="ri-filter-3-line"></i>
        <span>${jumpHint}</span>
      </button>
    `;

    nodesContainer.querySelectorAll('.journey-node-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeJourneyStep = Number(btn.getAttribute('data-journey-idx'));
        renderJourney();
      });
    });

    const jumpBtn = document.getElementById('journey-filter-jump');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        jumpToProjects(jumpBtn.getAttribute('data-target-cat'), '');
      });
    }
  }

  function createProjectCard(project, isFeatured = false) {
    const content = (project.content && (project.content[state.lang] || project.content.en)) || {};
    const catLabel = t(project.pillKey, project.category.toUpperCase());
    const imgSrc = resolveAssetSrc(project.image);
    const chips = (project.chips || []).slice(0, isFeatured ? 5 : 4);
    const viewText = state.lang === 'zh' ? '開啟架構案例' : 'Open case study';

    const card = document.createElement('article');
    card.className = 'project-card spotlight-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', content.title || project.id);

    card.innerHTML = `
      <div class="project-thumb">
        <img src="${imgSrc}" alt="${content.title || project.id}" loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.hidden=false;">
        <div class="thumb-fallback" hidden>
          <i class="${project.icon || 'ri-code-box-line'}"></i>
          <span>${catLabel}</span>
        </div>
        <span class="project-cat-tag">
          <i class="${project.icon || 'ri-folder-line'}"></i>
          ${catLabel}
        </span>
      </div>
      <div class="project-body">
        <span class="project-dates">${content.dates || ''}</span>
        <h3 class="project-title">${content.title || project.id}</h3>
        <p class="project-summary">${content.summary || ''}</p>
        <div class="chip-row">
          ${chips.map(c => `<span class="tech-chip">${c}</span>`).join('')}
        </div>
        <div class="card-footer-cta">
          <span>${viewText}</span>
          <i class="ri-arrow-right-up-line"></i>
        </div>
      </div>
    `;

    const openHandler = () => openProjectDrawerById(project.id);
    card.addEventListener('click', openHandler);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openHandler();
      }
    });
    return card;
  }

  function renderFeaturedProjects() {
    const container = document.getElementById('featured-projects-grid');
    if (!container) return;
    container.innerHTML = '';
    const featured = FEATURED_IDS
      .map(id => state.projects.find(p => p.id === id))
      .filter(Boolean);
    const list = featured.length ? featured : state.projects.slice(0, 3);
    list.forEach(p => container.appendChild(createProjectCard(p, true)));
  }

  function updateCategoryCounts() {
    const counts = { all: state.projects.length, genai: 0, data: 0, web: 0, mechanics: 0 };
    state.projects.forEach(p => {
      if (counts[p.category] !== undefined) counts[p.category]++;
    });
    Object.keys(counts).forEach(cat => {
      const el = document.getElementById('count-' + cat);
      if (el) el.textContent = counts[cat];
    });
  }

  function renderProjectsGrid() {
    const grid = document.getElementById('projects-grid');
    const emptyEl = document.getElementById('projects-empty');
    if (!grid) return;

    grid.classList.toggle('compact-view', state.viewMode === 'compact');

    const q = state.search.trim().toLowerCase();
    state.filteredProjects = state.projects.filter(p => {
      const matchCat = state.filter === 'all' || p.category === state.filter;
      if (!matchCat) return false;
      if (!q) return true;
      const en = (p.content && p.content.en) || {};
      const zh = (p.content && p.content.zh) || {};
      const haystack = [
        p.id,
        p.category,
        ...(p.chips || []),
        en.title, en.summary, en.role, en.challenge,
        zh.title, zh.summary, zh.role, zh.challenge
      ].filter(Boolean).join(' ').toLowerCase();
      return haystack.includes(q);
    });

    grid.innerHTML = '';
    if (!state.filteredProjects.length) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    state.filteredProjects.forEach(p => grid.appendChild(createProjectCard(p, false)));
    bindSpotlightCards();
  }

  function jumpToProjects(category = 'all', searchKeyword = '') {
    state.filter = category;
    state.search = searchKeyword;
    const searchInput = document.getElementById('project-search');
    const clearBtn = document.getElementById('clear-search');
    if (searchInput) searchInput.value = searchKeyword;
    if (clearBtn) clearBtn.hidden = !searchKeyword;

    document.querySelectorAll('#project-filters .filter-pill').forEach(b => {
      const active = b.getAttribute('data-filter') === category;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderProjectsGrid();
    const target = document.getElementById('projects');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }

  /* ==========================================================================
     EXPERIENCE CENTER-SPINE NODE ROADMAP
     ========================================================================== */
  function matchesExpFilter(item) {
    if (state.expFilter === 'all') return true;
    const pill = item.pillKey || '';
    if (state.expFilter === 'industry') {
      return pill.includes('freelance') || pill.includes('fulltime') || pill.includes('founder');
    }
    if (state.expFilter === 'research') {
      return pill.includes('research') || pill.includes('internship') || pill.includes('teaching');
    }
    return true;
  }

  function renderExperience() {
    const list = document.getElementById('experience-list');
    const spanBadge = document.getElementById('experience-span-badge');
    const moreWrap = document.getElementById('exp-more-wrap');
    const moreLabel = document.getElementById('toggle-more-exp-label');
    if (!list) return;

    const totalFiltered = state.experience.filter(matchesExpFilter);
    if (spanBadge) {
      const ongoing = state.lang === 'zh' ? '目前' : 'Present';
      const rolesWord = state.lang === 'zh' ? '段經歷' : 'roles';
      spanBadge.textContent = `2012 – ${ongoing} · ${totalFiltered.length} ${rolesWord}`;
    }

    const limit = (state.expFilter === 'all' && !state.showAllExpItems) ? 5 : totalFiltered.length;
    const visibleItems = totalFiltered.slice(0, limit);

    if (moreWrap && moreLabel) {
      if (state.expFilter !== 'all' || totalFiltered.length <= 5) {
        moreWrap.hidden = true;
      } else {
        moreWrap.hidden = false;
        moreLabel.textContent = state.showAllExpItems
          ? (state.lang === 'zh' ? '收合為精選 5 段經歷' : 'Show Recent 5 Roles')
          : (state.lang === 'zh' ? `展開完整職涯軌跡（共 ${totalFiltered.length} 段）` : `Show Full Career Track (${totalFiltered.length})`);
      }
    }

    list.innerHTML = '';
    visibleItems.forEach((item, idx) => {
      const isLatest = item.id === 'freelance-taiwan' && idx === 0;
      const sideClass = idx % 2 === 0 ? 'side-left' : 'side-right';
      const isOpen = state.allExpExpanded || state.openExpIds.has(item.id);
      const numStr = String(idx + 1).padStart(2, '0');
      const { compactDate, location } = parseDateAndLocation(t(item.datesKey));

      const rawList = t(item.listKey, '');
      let bulletHtml = '';
      if (Array.isArray(rawList)) {
        bulletHtml = `<ul class="exp-bullets">${rawList.map(b => `<li>${b}</li>`).join('')}</ul>`;
      } else if (typeof rawList === 'string' && rawList.trim()) {
        bulletHtml = `<ul class="exp-bullets">${rawList}</ul>`;
      }

      const row = document.createElement('div');
      row.className = `exp-node-row ${sideClass} ${isLatest ? 'is-latest' : ''} ${isOpen ? 'is-open' : ''}`;

      row.innerHTML = `
        <div class="exp-node-marker" aria-hidden="true">
          <span class="exp-node-dot"></span>
          <span class="exp-spine-pill">${compactDate}</span>
        </div>
        <div class="exp-card-slot">
          <span class="exp-connector-arm" aria-hidden="true"></span>
          <article class="exp-card spotlight-card">
            <button type="button" class="exp-card-trigger" aria-expanded="${isOpen}">
              <div class="exp-card-top">
                <div class="exp-meta-left">
                  <span class="exp-index-num">${numStr}</span>
                  <span class="exp-mobile-date">${compactDate}</span>
                  ${location ? `<span class="exp-loc-pill"><i class="ri-map-pin-2-line"></i> ${location}</span>` : ''}
                </div>
                <div class="exp-meta-right">
                  <span class="exp-icon-square" aria-hidden="true"><i class="${item.pillIcon || 'ri-briefcase-line'}"></i></span>
                  <span class="role-pill">${t(item.pillKey)}</span>
                </div>
              </div>
              <div class="exp-card-title-row">
                <h3 class="exp-card-title">${t(item.titleKey)}</h3>
                <span class="plus-toggle-btn" aria-hidden="true"><i class="ri-add-line"></i></span>
              </div>
            </button>
            <div class="collapsible-body">
              <div class="collapsible-inner">
                <div class="exp-details-content">
                  <p class="exp-desc">${t(item.descKey)}</p>
                  ${bulletHtml}
                </div>
              </div>
            </div>
          </article>
        </div>
      `;

      const trigger = row.querySelector('.exp-card-trigger');
      trigger.addEventListener('click', () => {
        const nowOpen = row.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(nowOpen));
        if (nowOpen) {
          state.openExpIds.add(item.id);
        } else {
          state.openExpIds.delete(item.id);
          state.allExpExpanded = false;
          applyTranslations();
        }
      });

      list.appendChild(row);
    });

    bindSpotlightCards();
    updateExpSpineProgress();
  }

  function updateExpSpineProgress() {
    const wrap = document.getElementById('exp-spine-wrap');
    const fill = document.getElementById('exp-spine-fill');
    if (!wrap || !fill) return;
    const rect = wrap.getBoundingClientRect();
    const viewH = window.innerHeight;
    const start = viewH * 0.65;
    const progress = (start - rect.top) / Math.max(1, rect.height);
    const clamped = Math.max(0.06, Math.min(1, progress));
    fill.style.transform = `scaleY(${clamped.toFixed(3)})`;
  }

  /* ==========================================================================
     EDUCATION HORIZONTAL 3-NODE ROADMAP
     ========================================================================== */
  function updateEduTrackBeam(index) {
    state.activeEduIndex = index;
    const beam = document.getElementById('edu-track-beam');
    if (beam) {
      // 3 nodes: 0 -> 0.12, 1 -> 0.5, 2 -> 1.0
      const scales = [0.15, 0.52, 1];
      beam.style.transform = `scaleX(${scales[index] ?? 1})`;
    }
    document.querySelectorAll('.edu-step').forEach((step, idx) => {
      step.classList.toggle('is-active', idx === index);
    });
  }

  function renderEducation() {
    const grid = document.getElementById('education-grid');
    if (!grid) return;

    grid.innerHTML = '';
    EDU_MILESTONES.forEach((m, idx) => {
      const isOpen = state.openEduKeys.has(m.key);
      const { compactDate, location } = parseDateAndLocation(t(`education.${m.key}.dates`));

      const li = document.createElement('li');
      li.className = `edu-step ${m.isLatest ? 'is-latest' : ''} ${idx === state.activeEduIndex ? 'is-active' : ''}`;

      const extrasHtml = m.extras
        .map(k => t(k))
        .filter(Boolean)
        .map(text => `<p class="edu-detail-highlight">${text}</p>`)
        .join('');

      li.innerHTML = `
        <div class="edu-marker">
          <span class="edu-dot" aria-hidden="true"></span>
          <span class="edu-period-pill">${m.period}</span>
        </div>
        <article class="edu-node-card spotlight-card ${isOpen ? 'is-open' : ''}">
          <button type="button" class="edu-card-trigger" aria-expanded="${isOpen}">
            <div class="edu-card-top">
              <div class="school-logo-box">
                <img src="${resolveAssetSrc(m.logo)}" alt="${m.alt}" loading="lazy" onerror="this.style.display='none'">
              </div>
              <span class="degree-pill">${t(`education.${m.key}.degree`)}</span>
            </div>
            <div>
              <div class="edu-meta-line">
                <span class="edu-date-sub">${compactDate}</span>
                ${location ? `<span class="exp-loc-pill"><i class="ri-map-pin-2-line"></i> ${location}</span>` : ''}
              </div>
              <div class="edu-card-bottom">
                <h3 class="edu-title">${t(`education.${m.key}.title`)}</h3>
                <span class="plus-toggle-btn" aria-hidden="true"><i class="ri-add-line"></i></span>
              </div>
            </div>
          </button>
          <div class="collapsible-body">
            <div class="collapsible-inner">
              <div class="edu-details-content">
                ${extrasHtml}
                <p class="edu-detail-note">${t(`education.${m.key}.note`)}</p>
              </div>
            </div>
          </div>
        </article>
      `;

      const card = li.querySelector('.edu-node-card');
      const trigger = li.querySelector('.edu-card-trigger');

      li.addEventListener('mouseenter', () => updateEduTrackBeam(idx));
      trigger.addEventListener('click', () => {
        const nowOpen = card.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(nowOpen));
        if (nowOpen) state.openEduKeys.add(m.key);
        else state.openEduKeys.delete(m.key);
        updateEduTrackBeam(idx);
      });

      grid.appendChild(li);
    });

    updateEduTrackBeam(state.activeEduIndex);
    bindSpotlightCards();
  }

  function renderSkillsMatrix() {
    const matrix = document.getElementById('skills-matrix');
    if (!matrix) return;

    matrix.innerHTML = SKILL_DOMAINS.map(domain => {
      const clustersHtml = domain.clusters.map(cluster => `
        <div class="skill-cluster-block">
          <p class="cluster-label">${t(cluster.labelKey)}</p>
          <div class="interactive-chips">
            ${cluster.items.map(item => {
              const label = item.nameKey ? t(item.nameKey) : item.name;
              const visual = item.img
                ? `<img src="${resolveAssetSrc(item.img)}" alt="" loading="lazy" onerror="this.style.display='none'">`
                : `<i class="${item.icon || 'ri-checkbox-blank-circle-line'}"></i>`;
              return `<button type="button" class="skill-chip-btn" data-skill-query="${item.query || ''}" title="Filter projects by ${label}">
                ${visual}
                <span>${label}</span>
              </button>`;
            }).join('')}
          </div>
        </div>
      `).join('');

      return `
        <article class="graphic-card skill-domain-card spotlight-card">
          <div class="skill-domain-head">
            <div class="skill-domain-title-wrap">
              <div class="skill-domain-icon"><i class="${domain.icon}"></i></div>
              <div>
                <span class="eyebrow" style="margin:0">${t('skills.' + domain.key + '.kicker')}</span>
                <h3>${t('skills.' + domain.key + '.label')}</h3>
              </div>
            </div>
            <span class="version-tag mono">${t('skills.' + domain.key + '.count')}</span>
          </div>
          <p class="skill-domain-note">${t('skills.' + domain.key + '.note')}</p>
          ${clustersHtml}
        </article>
      `;
    }).join('');

    matrix.querySelectorAll('.skill-chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = btn.getAttribute('data-skill-query');
        jumpToProjects('all', q);
      });
    });
  }

  function openProjectDrawerById(id) {
    const list = state.filteredProjects.length ? state.filteredProjects : state.projects;
    let idx = list.findIndex(p => p.id === id);
    if (idx === -1) {
      state.filteredProjects = [...state.projects];
      idx = state.filteredProjects.findIndex(p => p.id === id);
    }
    if (idx === -1) return;
    state.activeProjectIndex = idx;
    renderDrawerContent(state.filteredProjects[idx]);
    const backdrop = document.getElementById('project-drawer-backdrop');
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectDrawer() {
    const backdrop = document.getElementById('project-drawer-backdrop');
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function renderDrawerContent(project) {
    const content = (project.content && (project.content[state.lang] || project.content.en)) || {};
    const catEl = document.getElementById('drawer-category');
    const bodyEl = document.getElementById('drawer-body');
    catEl.innerHTML = `<i class="${project.icon || 'ri-folder-line'}"></i> ${t(project.pillKey, project.category)}`;

    const imgSrc = resolveAssetSrc(project.image);
    const listSection = (titleKey, icon, items) => {
      if (!Array.isArray(items) || !items.length) return '';
      return `
        <div class="drawer-section">
          <h3><i class="${icon}"></i> ${t(titleKey)}</h3>
          <ul class="drawer-list">${items.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
      `;
    };

    const archSection = Array.isArray(content.architecture) && content.architecture.length ? `
      <div class="drawer-section">
        <h3><i class="ri-node-tree"></i> ${t('projects.detail.architecture', 'Architecture path')}</h3>
        <div class="arch-grid">
          ${content.architecture.map((a, idx) => `
            <div class="arch-box">
              <strong><span class="arch-step-pill">0${idx + 1}</span> ${a.label}</strong>
              <span>${a.detail}</span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const linksSection = Array.isArray(project.links) && project.links.length ? `
      <div class="drawer-section">
        <h3><i class="ri-external-link-line"></i> ${t('projects.detail.links', 'Project links')}</h3>
        <div class="drawer-links-row">
          ${project.links.map(l => `
            <a href="${l.url}" target="_blank" rel="noopener" class="secondary-btn compact-btn">
              <i class="${l.icon || 'ri-link'}"></i>
              <span>${(l.label && (l.label[state.lang] || l.label.en)) || l.label || 'Open Link'}</span>
            </a>
          `).join('')}
        </div>
      </div>
    ` : '';

    bodyEl.innerHTML = `
      ${imgSrc ? `<img src="${imgSrc}" alt="${content.title || ''}" class="drawer-hero-img" onerror="this.style.display='none'">` : ''}
      <div class="drawer-header">
        <span class="project-dates">${content.dates || ''}</span>
        <h2 id="drawer-title">${content.title || project.id}</h2>
        <p class="section-lede">${content.summary || ''}</p>
      </div>

      <div class="drawer-meta-grid">
        <div class="drawer-meta-item">
          <small>${t('projects.detail.role', 'Role')}</small>
          <strong>${content.role || 'Engineer'}</strong>
        </div>
        <div class="drawer-meta-item">
          <small>${t('projects.detail.status', 'Status')}</small>
          <strong>${content.status || 'Completed'}</strong>
        </div>
      </div>

      <div class="chip-row">
        ${(project.chips || []).map(c => `<span class="tech-chip">${c}</span>`).join('')}
      </div>

      ${content.challenge ? `
        <div class="drawer-section">
          <h3><i class="ri-focus-2-line"></i> ${t('projects.detail.challenge', 'Problem to solve')}</h3>
          <p>${content.challenge}</p>
        </div>
      ` : ''}

      ${listSection('projects.detail.contribution', 'ri-hammer-line', content.contribution)}
      ${listSection('projects.detail.technical', 'ri-cpu-line', content.technical)}
      ${archSection}
      ${listSection('projects.detail.outcomes', 'ri-checkbox-circle-line', content.outcomes)}
      ${linksSection}
    `;
    bodyEl.scrollTop = 0;
  }

  /* Desktop Nav Sliding Indicator */
  function updateNavIndicator() {
    const nav = document.getElementById('desktop-nav');
    const indicator = document.getElementById('desktop-nav-indicator');
    const activeLink = nav && nav.querySelector('.nav-link.active');
    if (!nav || !indicator || !activeLink) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (linkRect.width === 0) return;
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translateX(${linkRect.left - navRect.left - 4}px)`;
  }

  /* Cursor Spotlight & Subtle 3D Tilt */
  function bindSpotlightCards() {
    document.querySelectorAll('.spotlight-card').forEach(card => {
      if (card.dataset.spotlightBound === 'true') return;
      card.dataset.spotlightBound = 'true';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        if (card.classList.contains('tilt-card') && window.innerWidth >= 960) {
          const rx = ((y / rect.height) - 0.5) * -4;
          const ry = ((x / rect.width) - 0.5) * 4;
          card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        }
      });
      card.addEventListener('pointerleave', () => {
        if (card.classList.contains('tilt-card')) {
          card.style.transform = '';
        }
      });
    });
  }

  /* Scroll Reveal & Animated Counters */
  function setupRevealAndCounters() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const revealEls = document.querySelectorAll('.reveal-up');
    const viewportHeight = window.innerHeight;
    const offscreen = [...revealEls].filter(element => element.getBoundingClientRect().top >= viewportHeight);
    offscreen.forEach(element => { element.dataset.revealPending = ''; });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.querySelectorAll('[data-count-target]').forEach(el => {
          if (el.dataset.counted === 'true') return;
          el.dataset.counted = 'true';
          const target = Number(el.getAttribute('data-count-target'));
          const suffix = el.getAttribute('data-count-suffix') || '';
          let current = 0;
          const step = () => {
            current++;
            el.textContent = `${current}${suffix}`;
            if (current < target) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    offscreen.forEach(element => observer.observe(element));
  }

  function renderAll() {
    applyTranslations();
    renderTopology(state.activeTopo);
    renderJourney();
    renderFeaturedProjects();
    updateCategoryCounts();
    renderProjectsGrid();
    renderExperience();
    renderEducation();
    renderSkillsMatrix();
    bindSpotlightCards();
    requestAnimationFrame(updateNavIndicator);
  }

  function setupAffiliationCarousel() {
    const viewport = document.querySelector('.affiliation-marquee');
    const track = viewport.querySelector('.affiliation-track');
    const original = track.firstElementChild;
    const pauseButton = document.getElementById('affiliation-pause');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const loopDuration = 34_000;
    let cycleWidth = 0;
    let offset = 0;
    let frame = 0;
    let lastTime = 0;
    let visible = false;
    let hovered = false;
    let paused = false;
    let drag = null;

    function moveBy(distance) {
      offset = ((offset + distance) % cycleWidth + cycleWidth) % cycleWidth;
      track.style.transform = `translateX(${-offset}px)`;
    }

    function resizeTrack() {
      cycleWidth = original.getBoundingClientRect().width;
      if (!cycleWidth) return;
      const groups = Math.ceil(viewport.clientWidth / cycleWidth) + 1;
      while (track.childElementCount > groups) track.lastElementChild.remove();
      while (track.childElementCount < groups) {
        const duplicate = original.cloneNode(true);
        duplicate.setAttribute('aria-hidden', 'true');
        track.append(duplicate);
      }
      moveBy(0);
    }

    function tick(time) {
      if (lastTime) moveBy(Math.min(32, time - lastTime) * cycleWidth / loopDuration);
      lastTime = time;
      frame = requestAnimationFrame(tick);
    }

    function updateMotion() {
      const canPlay = visible && cycleWidth > 0 && !paused && !drag && !hovered
        && !reducedMotion.matches && !viewport.matches(':focus-visible');
      if (canPlay && !frame) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
      } else if (!canPlay && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function updateMotionPreference() {
      pauseButton.hidden = reducedMotion.matches;
      updateMotion();
    }

    viewport.classList.add('is-looping');
    resizeTrack();
    new ResizeObserver(() => {
      resizeTrack();
      updateMotion();
    }).observe(viewport);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    }).observe(viewport);
    reducedMotion.addEventListener('change', updateMotionPreference);
    updateMotionPreference();

    pauseButton.addEventListener('click', () => {
      paused = !paused;
      pauseButton.setAttribute('aria-pressed', String(paused));
      updateMotion();
    });

    viewport.addEventListener('pointerenter', event => {
      hovered = event.pointerType === 'mouse';
      updateMotion();
    });
    viewport.addEventListener('pointerleave', () => {
      hovered = false;
      updateMotion();
    });
    viewport.addEventListener('focus', updateMotion);
    viewport.addEventListener('blur', updateMotion);

    viewport.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || !cycleWidth) return;
      drag = { id: event.pointerId, x: event.clientX };
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add('is-dragging');
      updateMotion();
    });
    viewport.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId) return;
      moveBy(drag.x - event.clientX);
      drag.x = event.clientX;
    });
    viewport.addEventListener('lostpointercapture', event => {
      if (drag?.id !== event.pointerId) return;
      drag = null;
      viewport.classList.remove('is-dragging');
      updateMotion();
    });
    viewport.addEventListener('keydown', event => {
      if (!cycleWidth || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
      event.preventDefault();
      moveBy(cycleWidth / original.childElementCount * (event.key === 'ArrowRight' ? 1 : -1));
      updateMotion();
    });
  }

  function setupEvents() {
    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Language toggle
    document.getElementById('lang-toggle').addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'zh' : 'en';
      localStorage.setItem('lang', state.lang);
      renderAll();
      if (!document.getElementById('project-drawer-backdrop').hidden && state.activeProjectIndex >= 0) {
        renderDrawerContent(state.filteredProjects[state.activeProjectIndex]);
      }
    });

    // Resume dropdown
    const dropdown = document.getElementById('header-resume-dropdown');
    const resumeBtn = document.getElementById('header-resume-btn');
    resumeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dropdown.classList.toggle('open');
      resumeBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', () => {
      dropdown.classList.remove('open');
      resumeBtn.setAttribute('aria-expanded', 'false');
    });

    // Hero proof chips jump
    document.querySelectorAll('.proof-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        jumpToProjects(btn.getAttribute('data-jump-filter'), btn.getAttribute('data-jump-search'));
      });
    });

    // Interactive Topology Tabs & Case Inspector
    document.querySelectorAll('.topo-tab').forEach(tab => {
      tab.addEventListener('click', () => renderTopology(tab.getAttribute('data-topo')));
    });
    document.getElementById('topo-inspect-btn').addEventListener('click', () => {
      const preset = TOPOLOGY_PRESETS[state.activeTopo] || TOPOLOGY_PRESETS.rag;
      openProjectDrawerById(preset.projectId);
    });

    // View mode switcher (Grid vs Compact List)
    document.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.view-btn').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        state.viewMode = btn.getAttribute('data-view');
        renderProjectsGrid();
      });
    });

    // Project Filter pills
    document.querySelectorAll('#project-filters .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#project-filters .filter-pill').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.filter = btn.getAttribute('data-filter');
        renderProjectsGrid();
      });
    });

    // Search input
    const searchInput = document.getElementById('project-search');
    const clearBtn = document.getElementById('clear-search');
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      clearBtn.hidden = !state.search;
      renderProjectsGrid();
    });
    clearBtn.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      clearBtn.hidden = true;
      renderProjectsGrid();
    });
    document.getElementById('reset-filters-btn').addEventListener('click', () => {
      jumpToProjects('all', '');
    });

    // Experience Track Filter Pills
    document.querySelectorAll('[data-exp-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-exp-filter]').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.expFilter = btn.getAttribute('data-exp-filter');
        renderExperience();
      });
    });

    // Experience Show All / Recent 5
    document.getElementById('toggle-more-exp').addEventListener('click', () => {
      state.showAllExpItems = !state.showAllExpItems;
      renderExperience();
    });

    // Expand/Collapse all experience
    document.getElementById('toggle-all-exp').addEventListener('click', () => {
      state.allExpExpanded = !state.allExpExpanded;
      if (state.allExpExpanded) {
        state.experience.forEach(item => state.openExpIds.add(item.id));
      } else {
        state.openExpIds.clear();
      }
      applyTranslations();
      renderExperience();
    });

    // Drawer controls & keyboard navigation
    document.getElementById('drawer-close').addEventListener('click', closeProjectDrawer);
    document.getElementById('drawer-close-area').addEventListener('click', closeProjectDrawer);
    document.getElementById('project-drawer-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'project-drawer-backdrop') closeProjectDrawer();
    });
    document.getElementById('drawer-prev').addEventListener('click', () => {
      if (!state.filteredProjects.length) return;
      state.activeProjectIndex = (state.activeProjectIndex - 1 + state.filteredProjects.length) % state.filteredProjects.length;
      renderDrawerContent(state.filteredProjects[state.activeProjectIndex]);
    });
    document.getElementById('drawer-next').addEventListener('click', () => {
      if (!state.filteredProjects.length) return;
      state.activeProjectIndex = (state.activeProjectIndex + 1) % state.filteredProjects.length;
      renderDrawerContent(state.filteredProjects[state.activeProjectIndex]);
    });
    document.addEventListener('keydown', (e) => {
      if (document.getElementById('project-drawer-backdrop').hidden) return;
      if (e.key === 'Escape') closeProjectDrawer();
      if (e.key === 'ArrowLeft') document.getElementById('drawer-prev').click();
      if (e.key === 'ArrowRight') document.getElementById('drawer-next').click();
    });

    // Portrait fallback
    const portrait = document.getElementById('hero-portrait');
    portrait.addEventListener('error', () => {
      portrait.style.display = 'none';
      document.getElementById('portrait-fallback').hidden = false;
    });

    // Scroll progress, experience spine, and return-to-top control.
    const progressBar = document.getElementById('scroll-progress-bar');
    const backToTop = document.getElementById('backToTop');
    const footer = document.querySelector('.site-footer');
    function updateScrollState() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / docHeight))})`;
      }
      backToTop.hidden = window.scrollY < 260 || footer.getBoundingClientRect().top < window.innerHeight - 12;
      updateExpSpineProgress();
    }
    backToTop.addEventListener('click', () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
    });
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', () => {
      updateNavIndicator();
      updateScrollState();
    }, { passive: true });
    updateScrollState();

    const sections = ['intro', 'journey', 'projects', 'experience', 'education', 'skills', 'contact'];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('[data-nav]').forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-nav') === id);
          });
          updateNavIndicator();
        }
      });
    }, { rootMargin: '-28% 0px -55% 0px' });
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  function init() {
    const content = JSON.parse(document.getElementById('portfolio-content').textContent);
    state.projects = content.projects;
    state.experience = content.experience;
    state.i18n = content.i18n;

    applyTheme(state.theme);
    setupEvents();
    setupAffiliationCarousel();
    renderAll();
    setupRevealAndCounters();
  }

  init();
})();
