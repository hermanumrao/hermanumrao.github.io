(() => {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') node.className = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k.startsWith('on') && typeof v === 'function') node[k] = v;
      else if (v !== false && v != null) node.setAttribute(k, v === true ? '' : v);
    });
    children.flat().forEach(child => {
      if (child == null) return;
      node.append(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  };

  const DEFAULT_FALLBACK_IMG = './assets/images/proj-uwb-radar.svg';

  const makeImg = (src, alt, fallbackSrc = DEFAULT_FALLBACK_IMG, extraAttrs = {}) => {
    const img = el('img', { src: src || fallbackSrc, alt: alt || '', loading: 'lazy', ...extraAttrs });
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = fallbackSrc;
    });
    return img;
  };

  /* ── Render Services ── */
  function renderServices() {
    const grid = $('#services-grid');
    if (!grid) return;
    grid.replaceChildren(
      ...data.services.map(svc =>
        el('article', { class: 'service-card' },
          el('div', { class: 'service-icon', html: svc.icon, 'aria-hidden': 'true' }),
          el('h3', {}, svc.title),
          el('p', {}, svc.desc),
          el('ul', { class: 'service-deliverables' },
            ...svc.deliverables.map(item => el('li', {}, item))
          )
        )
      )
    );
  }

  /* ── Render Projects & Filters ── */
  let activeFilter = 'all';

  function renderProjectFilters() {
    const bar = $('#project-filters');
    if (!bar) return;
    bar.replaceChildren(
      ...data.projectFilters.map(f =>
        el('button', {
          type: 'button',
          class: `filter-btn${f.id === activeFilter ? ' active' : ''}`,
          role: 'tab',
          'aria-selected': String(f.id === activeFilter),
          onclick: () => {
            activeFilter = f.id;
            renderProjectFilters();
            renderProjects();
            refreshScrollReveals(true);
          }
        }, f.label)
      )
    );
  }

  function renderProjects() {
    const grid = $('#projects-grid');
    if (!grid) return;
    const filtered = activeFilter === 'all'
      ? data.projects
      : data.projects.filter(p => p.categories.includes(activeFilter));

    grid.replaceChildren(
      ...filtered.map(proj =>
        el('article', { class: 'project-card' },
          proj.image ? el('div', { class: 'project-thumb' },
            makeImg(proj.image, proj.name)
          ) : null,
          el('div', { class: 'project-body' },
            el('div', { class: 'project-top' },
              el('span', { class: 'project-domain' }, proj.domain),
              el('span', { class: 'project-platform' }, proj.platform)
            ),
            el('h3', {}, proj.name),
            el('p', {}, proj.summary),
            el('div', { class: 'tag-row' },
              ...proj.tags.map(t => el('span', { class: 'tag' }, t))
            ),
            el('div', { class: 'project-actions' },
              el('button', {
                type: 'button',
                class: 'link-btn',
                onclick: () => openProjectModal(proj)
              }, 'Architecture & Details →'),
              proj.repo ? el('a', {
                class: 'repo-ext',
                href: proj.repo,
                target: '_blank',
                rel: 'noopener'
              }, proj.stars ? `GitHub · ★ ${proj.stars} ↗` : 'GitHub ↗') : el('span', { class: 'project-platform' }, 'Hardware / Lab Build')
            )
          )
        )
      )
    );
  }

  /* ── Project Modal ── */
  const modalBackdrop = $('#project-modal');
  const modalBody = $('#modal-body');
  const modalClose = $('#modal-close');

  function openProjectModal(proj) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.replaceChildren(
      el('span', { class: 'project-domain' }, proj.domain),
      el('h2', { id: 'modal-title', style: 'margin:0.65rem 0 0.3rem;font-family:var(--font-display)' }, proj.name),
      el('p', { style: 'margin:0 0 0.9rem;color:var(--text-dim);font-family:var(--font-mono);font-size:0.82rem' }, proj.platform),
      proj.image ? makeImg(proj.image, proj.name, DEFAULT_FALLBACK_IMG, { class: 'modal-thumb' }) : null,
      el('p', { style: 'margin:0;color:var(--text-muted)' }, proj.summary),
      el('pre', { class: 'modal-arch' }, proj.architecture),
      el('ul', { class: 'modal-highlights' },
        ...proj.highlights.map(h => el('li', {}, h))
      ),
      el('div', { style: 'display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.25rem' },
        proj.repo ? el('a', { class: 'btn btn-primary', href: proj.repo, target: '_blank', rel: 'noopener' }, 'Open Repository on GitHub ↗') : null,
        el('a', {
          class: proj.repo ? 'btn btn-secondary' : 'btn btn-primary',
          href: '?page=contact',
          'data-page': 'contact',
          onclick: e => {
            e.preventDefault();
            closeModal();
            navigateToPage('contact');
          }
        }, 'Request Similar System')
      )
    );
    modalBackdrop.hidden = false;
    modalBackdrop.setAttribute('aria-hidden', 'false');
    modalClose?.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', e => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) closeModal();
  });

  /* ── Live GitHub Feed (Sorted by Highest Stars First) ── */
  const INITIAL_REPOS = 8;
  let allSortedRepos = [];
  let reposExpanded = false;

  function filterAndSortRepos(list) {
    const excluded = new Set(['hermanumrao', 'hermanumrao.github.io', 'portfolio']);
    const forbidden = ['nxp', 'novelda', '.service'];
    return list
      .filter(r => {
        if (!r || r.fork) return false;
        const nameLower = (r.name || '').toLowerCase();
        if (excluded.has(nameLower)) return false;
        const combined = `${nameLower} ${(r.description || '').toLowerCase()}`;
        return !forbidden.some(term => combined.includes(term));
      })
      .sort((a, b) => {
        const starDiff = (b.stargazers_count ?? 0) - (a.stargazers_count ?? 0);
        if (starDiff !== 0) return starDiff;
        const aHasDesc = Boolean(a.description && a.description.trim() && !a.description.startsWith('Robotics, autonomy & embedded engineering repository'));
        const bHasDesc = Boolean(b.description && b.description.trim() && !b.description.startsWith('Robotics, autonomy & embedded engineering repository'));
        if (aHasDesc !== bHasDesc) return Number(bHasDesc) - Number(aHasDesc);
        const forkDiff = (b.forks_count ?? 0) - (a.forks_count ?? 0);
        if (forkDiff !== 0) return forkDiff;
        return new Date(b.updated_at || 0) - new Date(a.updated_at || 0);
      });
  }

  function renderGitHubRepos() {
    const container = $('#github-repos');
    const footer = $('#github-repos-footer');
    const toggleBtn = $('#toggle-repos-btn');
    if (!container) return;

    const visible = reposExpanded ? allSortedRepos : allSortedRepos.slice(0, INITIAL_REPOS);
    container.replaceChildren(
      ...visible.map(r =>
        el('a', {
          class: 'repo-item',
          href: r.html_url,
          target: '_blank',
          rel: 'noopener'
        },
          el('div', { class: 'repo-name-row' },
            el('span', { class: 'repo-name' }, r.name),
            el('span', { class: 'repo-meta' }, `${r.language || 'Code'} · ★ ${r.stargazers_count ?? 0}`)
          ),
          el('p', { class: 'repo-desc' }, r.description || 'Robotics / embedded engineering repository.')
        )
      )
    );

    if (footer && toggleBtn) {
      const extraCount = allSortedRepos.length - INITIAL_REPOS;
      if (extraCount > 0) {
        footer.hidden = false;
        toggleBtn.textContent = reposExpanded
          ? 'Show Fewer Repositories ▴'
          : `Show More Repositories (+${extraCount}) ▾`;
      } else {
        footer.hidden = true;
      }
    }
  }

  async function loadGitHubRepos() {
    const toggleBtn = $('#toggle-repos-btn');
    if (toggleBtn) {
      toggleBtn.onclick = () => {
        reposExpanded = !reposExpanded;
        renderGitHubRepos();
      };
    }

    // Immediately render scraped star-sorted repos from data.js so there is no delay
    allSortedRepos = filterAndSortRepos(data.fallbackRepos || []);
    if (allSortedRepos.length) {
      renderGitHubRepos();
    }

    try {
      const res = await fetch('https://api.github.com/users/hermanumrao/repos?per_page=100');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const list = await res.json();
      if (!Array.isArray(list) || !list.length) throw new Error('Empty repository list');

      const curated = filterAndSortRepos(list);
      if (curated.length) {
        allSortedRepos = curated;
        renderGitHubRepos();
      }
    } catch {
      if (!allSortedRepos.length) {
        allSortedRepos = filterAndSortRepos(data.fallbackRepos || []);
        renderGitHubRepos();
      }
    }
  }

  /* ── Render Stack Matrix (Labeled Sub-Groups with Individual Tags) ── */
  function renderStackMatrix() {
    const grid = $('#stack-grid');
    if (!grid) return;

    grid.replaceChildren(
      ...data.stackMatrix.map(card => {
        const groups = Array.isArray(card.groups)
          ? card.groups
          : [{ label: null, items: card.items || [] }];

        return el('div', { class: 'stack-card' },
          el('h3', {}, card.category),
          el('div', { class: 'stack-groups' },
            ...groups.map(sub =>
              el('div', { class: 'stack-group' },
                sub.label ? el('span', { class: 'stack-group-label' }, `${sub.label}:`) : null,
                el('div', { class: 'stack-group-items' },
                  ...(sub.items || []).map(item => el('span', { class: 'stack-pill' }, item))
                )
              )
            )
          )
        );
      })
    );
  }

  /* ── Render Experience, Education & Publication ── */
  function renderTimeline(targetId, items) {
    const container = $(targetId);
    if (!container) return;
    container.replaceChildren(
      ...items.map(item =>
        el('article', { class: 'timeline-item' },
          el('div', { class: 'timeline-period' }, item.period),
          el('h4', {}, item.title),
          el('div', { class: 'timeline-org' }, item.org),
          el('ul', { class: 'timeline-bullets' },
            ...(item.bullets || []).map(b => el('li', {}, b))
          )
        )
      )
    );
  }

  function renderPublication() {
    const card = $('#publication-card');
    if (!card || !data.publication) return;
    card.replaceChildren(
      el('span', { class: 'pub-badge' }, data.publication.badge),
      el('h4', {}, data.publication.title),
      el('p', {}, data.publication.desc)
    );
  }

  /* ── Render Articles & Videos (Collapsed by Default, Expand Inline on See More) ── */
  const INITIAL_ARTICLES = 3;
  let articlesExpanded = false;

  function renderArticles() {
    const grid = $('#articles-grid');
    const toggleBtn = $('#toggle-articles-btn');
    if (!grid) return;

    const total = data.articles.length;
    const visible = articlesExpanded ? data.articles : data.articles.slice(0, INITIAL_ARTICLES);

    grid.replaceChildren(
      ...visible.map(art =>
        el('a', {
          class: 'article-card',
          href: art.url,
          target: '_blank',
          rel: 'noopener'
        },
          art.image ? el('div', { class: 'article-thumb' },
            makeImg(art.image, art.title, './assets/images/article-rtabmap.jpg')
          ) : null,
          el('div', { class: 'article-body' },
            el('div', { class: 'article-meta' },
              el('span', { class: 'article-source' }, art.source),
              el('span', { class: 'article-topic' }, art.topic)
            ),
            el('h3', {}, art.title),
            el('p', {}, art.desc),
            el('span', { class: 'article-cta' }, 'Read Full Article ↗')
          )
        )
      )
    );

    if (toggleBtn) {
      const hiddenCount = total - INITIAL_ARTICLES;
      if (hiddenCount > 0) {
        toggleBtn.hidden = false;
        toggleBtn.textContent = articlesExpanded
          ? 'Show Less Articles ▴'
          : `See More Articles (+${hiddenCount}) ▾`;
        toggleBtn.onclick = () => {
          articlesExpanded = !articlesExpanded;
          renderArticles();
          refreshScrollReveals(true);
          if (!articlesExpanded) {
            $('#articles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        };
      } else {
        toggleBtn.hidden = true;
      }
    }
  }

  const INITIAL_VIDEOS = 3;
  let videosExpanded = false;

  function renderVideos() {
    const grid = $('#videos-grid');
    const toggleBtn = $('#toggle-videos-btn');
    if (!grid) return;

    const total = data.videos.length;
    const visible = videosExpanded ? data.videos : data.videos.slice(0, INITIAL_VIDEOS);

    grid.replaceChildren(
      ...visible.map(vid => {
        const embedWrap = el('div', { class: 'video-embed' });
        const remoteFallback = `https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`;
        const posterBtn = el('button', {
          type: 'button',
          class: 'video-poster',
          'aria-label': `Play video: ${vid.title}`,
          onclick: () => {
            embedWrap.replaceChildren(
              el('iframe', {
                src: `https://www.youtube.com/embed/${vid.id}?autoplay=1`,
                title: vid.title,
                allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
                allowfullscreen: true
              })
            );
          }
        },
          makeImg(vid.thumb || remoteFallback, vid.title, remoteFallback),
          el('span', {
            class: 'play-badge',
            'aria-hidden': 'true',
            html: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
          })
        );
        embedWrap.append(posterBtn);

        return el('article', { class: 'video-card' },
          embedWrap,
          el('div', { class: 'video-body' },
            vid.views != null
              ? el('div', { class: 'article-meta', style: 'margin-bottom:0.35rem' },
                  el('span', { class: 'article-source' }, 'YouTube Demo'),
                  el('span', { class: 'article-topic' }, `${Number(vid.views).toLocaleString()} views`)
                )
              : null,
            el('h4', {}, vid.title),
            el('p', {}, vid.desc)
          )
        );
      })
    );

    if (toggleBtn) {
      const hiddenCount = total - INITIAL_VIDEOS;
      if (hiddenCount > 0) {
        toggleBtn.hidden = false;
        toggleBtn.textContent = videosExpanded
          ? 'Show Less Videos ▴'
          : `See More Videos (+${hiddenCount}) ▾`;
        toggleBtn.onclick = () => {
          videosExpanded = !videosExpanded;
          renderVideos();
          refreshScrollReveals(true);
          if (!videosExpanded) {
            $('.videos-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        };
      } else {
        toggleBtn.hidden = true;
      }
    }
  }

  /* ── Scope Chips & Form Handling ── */
  const OTHER_LABEL = 'Others';
  const selectedScopes = new Set();

  function syncScopeHiddenValue() {
    const hiddenInput = $('#scope-input');
    const otherInput = $('#other-scope-input');
    if (!hiddenInput) return;
    const list = [...selectedScopes];
    const customOther = otherInput && selectedScopes.has(OTHER_LABEL) ? otherInput.value.trim() : '';
    hiddenInput.value = customOther
      ? list.map(s => (s === OTHER_LABEL ? `Others (${customOther})` : s)).join(', ')
      : list.join(', ');
  }

  function renderScopeChips() {
    const wrap = $('#scope-chips');
    const otherWrap = $('#other-scope-wrap');
    if (!wrap) return;

    wrap.replaceChildren(
      ...data.scopeOptions.map(label =>
        el('button', {
          type: 'button',
          class: `scope-chip${selectedScopes.has(label) ? ' selected' : ''}`,
          onclick: () => {
            if (selectedScopes.has(label)) selectedScopes.delete(label);
            else selectedScopes.add(label);
            if (otherWrap) {
              const showOther = selectedScopes.has(OTHER_LABEL);
              otherWrap.hidden = !showOther;
              if (showOther) $('#other-scope-input')?.focus();
            }
            syncScopeHiddenValue();
            renderScopeChips();
          }
        }, label)
      )
    );
  }

  function initForm() {
    const form = $('#inquiry-form');
    const status = $('#form-status');
    const submitBtn = $('#submit-btn');
    const platformSelect = $('#platform-select');
    const otherPlatformWrap = $('#other-platform-wrap');
    const otherPlatformInput = $('#other-platform-input');
    const otherScopeInput = $('#other-scope-input');
    if (!form || !status || !submitBtn) return;

    otherScopeInput?.addEventListener('input', syncScopeHiddenValue);

    const syncPlatformOther = () => {
      if (!platformSelect || !otherPlatformWrap || !otherPlatformInput) return;
      const isOther = platformSelect.value === 'Others' || platformSelect.value === 'Other';
      otherPlatformWrap.hidden = !isOther;
      otherPlatformInput.required = isOther;
    };
    platformSelect?.addEventListener('change', syncPlatformOther);
    syncPlatformOther();

    form.addEventListener('submit', async e => {
      e.preventDefault();
      syncScopeHiddenValue();
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      status.className = 'form-status';
      status.textContent = '';

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (!res.ok) throw new Error('Form endpoint error');
        form.reset();
        selectedScopes.clear();
        if ($('#other-scope-wrap')) $('#other-scope-wrap').hidden = true;
        syncPlatformOther();
        syncScopeHiddenValue();
        renderScopeChips();
        status.textContent = 'Project brief sent! I will get back to you within 24 hours.';
      } catch {
        status.className = 'form-status error';
        status.innerHTML = 'Direct form delivery unavailable right now — please email <a href="mailto:hermanumrao@gmail.com" style="text-decoration:underline">hermanumrao@gmail.com</a> or message on WhatsApp.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Project Brief';
      }
    });
  }

  /* ── Section Directory Hub, Standalone Page Router & Smooth Animations ── */
  const BASE_DOC_TITLE = 'Herman Singh Umrao — Robotics, Autonomy & Edge AI Engineer';

  const PAGE_REGISTRY = [
    {
      id: 'services',
      num: '01 // Services',
      shortLabel: 'Services',
      title: 'Freelance Services & Prototyping',
      desc: 'End-to-end ROS 2 autonomy, 3D SLAM, UAV flight systems, Edge AI vision, robotic arms, custom PCB CAD, and 3D-printed hardware.',
      cta: 'Open Services Page',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><circle cx="5" cy="18" r="2.2"/><path d="M9.8 10.2 6.8 7.5M14.2 10.2l3-2.7M14.2 13.8l3 2.7M9.8 13.8l-3 2.7"/></svg>'
    },
    {
      id: 'projects',
      num: '02 // Projects',
      shortLabel: 'Projects & GitHub',
      title: 'Selected Robotics & GitHub Repos',
      desc: `${data.projects.length} featured hardware & ROS 2 builds plus ${(data.fallbackRepos || []).length}+ open-source repositories ordered by stars.`,
      cta: 'Open Projects Page',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3M8 10l2.5 2L8 14M13 14h3"/></svg>'
    },
    {
      id: 'stack',
      num: '03 // Toolchain',
      shortLabel: 'Stack & Sensors',
      title: 'Platforms, Sensors & Toolchain',
      desc: 'Structured breakdown across Rovers, Automotive ADAS/SDV, LiDAR/UWB/CSI sensors, Simulations, Edge AI, IoT, Silicon, and CAD.',
      cta: 'Open Stack Page',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>'
    },
    {
      id: 'experience',
      num: '04 // Experience',
      shortLabel: 'Experience & CV',
      title: 'Industry, Labs & Research',
      desc: 'Silicon Engineer (XWF) supporting Google, ROS ADAS @ IAST, MARS Lab autonomous hardware, teaching roles, and published research.',
      cta: 'Open Experience Page',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>'
    },
    {
      id: 'articles',
      num: '05 // Media',
      shortLabel: 'Articles & Videos',
      title: 'Technical Articles & Video Demos',
      desc: `${data.articles.length} technical deep-dives (Arduino UNO-Q, Wi-Fi CSI, Isaac ROS, RealSense) and ${data.videos.length} lab video demonstrations.`,
      cta: 'Open Articles & Demos',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
    },
    {
      id: 'contact',
      num: '06 // Hire Me',
      shortLabel: 'Hire Me',
      title: 'Propose a Freelance Project',
      desc: 'Scope out robot prototyping, Gazebo/Isaac simulations, IoT builds, custom PCBs, or ROS 2 consulting — response within 24h.',
      cta: 'Open Inquiry Page',
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
    }
  ];

  const VALID_PAGE_IDS = new Set(PAGE_REGISTRY.map(p => p.id));

  let revealObserver = null;

  function setupRevealObserver() {
    if (!('IntersectionObserver' in window)) return;
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -32px 0px' });
  }

  function refreshScrollReveals(immediate = false) {
    const groups = [
      ['.section-head', 1],
      ['.directory-card', 3],
      ['.service-card', 3],
      ['.project-card', 3],
      ['.github-console', 1],
      ['.stack-card', 3],
      ['.timeline-item', 1],
      ['.publication-card, .cv-download-box, .engagement-banner', 1],
      ['.article-card', 3],
      ['.video-card', 3],
      ['.contact-card, .inquiry-form', 2]
    ];

    groups.forEach(([selector, cols]) => {
      $$(selector).forEach((node, idx) => {
        node.style.setProperty('--stagger', String(idx % cols));
        if (immediate || !revealObserver) {
          node.classList.add('reveal-item', 'is-revealed');
        } else if (!node.classList.contains('is-revealed')) {
          node.classList.add('reveal-item');
          revealObserver.observe(node);
        }
      });
    });
  }

  function renderDirectory() {
    const grid = $('#directory-grid');
    if (!grid) return;

    grid.replaceChildren(
      ...PAGE_REGISTRY.map((item, idx) => {
        const card = el('a', {
          class: 'directory-card',
          href: `?page=${item.id}`,
          'data-page': item.id,
          style: `--card-idx:${idx}`
        },
          el('div', { class: 'directory-top' },
            el('div', { class: 'directory-icon', html: item.icon, 'aria-hidden': 'true' }),
            el('span', { class: 'directory-num' }, item.num)
          ),
          el('h3', {}, item.title),
          el('p', {}, item.desc),
          el('div', { class: 'directory-cta' },
            el('span', {}, item.cta),
            el('span', { class: 'directory-cta-arrow', 'aria-hidden': 'true' }, '→')
          )
        );

        // Interactive cursor spotlight & subtle 3D perspective tilt
        card.addEventListener('mousemove', e => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const pctX = x / rect.width - 0.5;
          const pctY = y / rect.height - 0.5;
          card.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
          card.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
          card.style.setProperty('--rx', `${(-pctY * 5.5).toFixed(2)}deg`);
          card.style.setProperty('--ry', `${(pctX * 5.5).toFixed(2)}deg`);
        });

        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });

        return card;
      })
    );
  }

  function setScrollUnlocked(unlocked, { scrollToServices = false } = {}) {
    const label = $('#scroll-gate-label');
    const btnText = $('#continue-btn-text');
    const btnSub = $('#continue-btn-sub');
    const modePill = $('.directory-mode-pill');

    if (unlocked) {
      document.body.dataset.scrollUnlocked = 'true';
      if (label) label.textContent = 'Full portfolio unlocked — all 6 sections are now active below';
      if (btnText) btnText.textContent = 'Continue Scrolling';
      if (btnSub) btnSub.textContent = 'All Sections Unlocked ↓';
      if (modePill) modePill.textContent = '6 Standalone Modules · Continuous Scroll Unlocked';
      refreshScrollReveals(false);
      if (scrollToServices) {
        requestAnimationFrame(() => {
          $('#services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    } else {
      delete document.body.dataset.scrollUnlocked;
      if (label) label.textContent = 'Scroll ends here — click below to unlock all sections on one page';
      if (btnText) btnText.textContent = 'Continue Scrolling';
      if (btnSub) btnSub.textContent = 'Unlock Full Portfolio';
      if (modePill) modePill.textContent = '6 Standalone Modules · Scroll Gate Active';
    }
  }

  function renderSubpageControls(activePageId) {
    const topbar = $('#subpage-topbar');
    const pillsWrap = $('#subpage-pills');
    const bottomNav = $('#subpage-bottomnav');
    const bottomInner = $('#subpage-bottomnav-inner');

    if (!activePageId || !VALID_PAGE_IDS.has(activePageId)) {
      if (topbar) topbar.hidden = true;
      if (bottomNav) bottomNav.hidden = true;
      return;
    }

    if (topbar && pillsWrap) {
      topbar.hidden = false;
      pillsWrap.replaceChildren(
        ...PAGE_REGISTRY.map(p =>
          el('a', {
            class: `subpage-pill${p.id === activePageId ? ' active' : ''}`,
            href: `?page=${p.id}`,
            'data-page': p.id
          }, p.shortLabel)
        )
      );
    }

    if (bottomNav && bottomInner) {
      bottomNav.hidden = false;
      const idx = PAGE_REGISTRY.findIndex(p => p.id === activePageId);
      const prev = PAGE_REGISTRY[(idx - 1 + PAGE_REGISTRY.length) % PAGE_REGISTRY.length];
      const next = PAGE_REGISTRY[(idx + 1) % PAGE_REGISTRY.length];

      bottomInner.replaceChildren(
        el('a', {
          class: 'btn btn-secondary',
          href: `?page=${prev.id}`,
          'data-page': prev.id
        }, `← ${prev.shortLabel}`),
        el('a', {
          class: 'btn btn-ghost',
          href: './',
          'data-page': '',
          'data-unlock-scroll': 'true'
        }, 'Back to Full Scrollable Overview'),
        el('a', {
          class: 'btn btn-primary',
          href: `?page=${next.id}`,
          'data-page': next.id
        }, `${next.shortLabel} →`)
      );
    }
  }

  function syncNavHighlight(activePageId) {
    const nav = $('#primary-nav');
    if (!nav) return;
    $$('a[data-page]', nav).forEach(a => {
      const target = a.getAttribute('data-page') || '';
      if (!a.classList.contains('nav-cta')) {
        a.classList.toggle('active', target === (activePageId || ''));
      }
    });
  }

  function navigateToPage(rawPageId, { pushHistory = true, unlockScroll = false } = {}) {
    const pageId = rawPageId && VALID_PAGE_IDS.has(rawPageId) ? rawPageId : '';

    // Close mobile nav if open
    const nav = $('#primary-nav');
    const toggle = $('#nav-toggle');
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    }

    $$('main > .section').forEach(sec => {
      sec.classList.remove('is-active-page');
    });

    if (pageId) {
      document.body.dataset.view = pageId;
      const targetSec = document.getElementById(pageId);
      if (targetSec) {
        // Force reflow so subpageEnter animation replays cleanly when switching pages
        void targetSec.offsetWidth;
        targetSec.classList.add('is-active-page');
      }
      const meta = PAGE_REGISTRY.find(p => p.id === pageId);
      document.title = meta ? `${meta.shortLabel} — Herman Singh Umrao` : BASE_DOC_TITLE;
      renderSubpageControls(pageId);
      syncNavHighlight(pageId);
      refreshScrollReveals(true);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      delete document.body.dataset.view;
      document.title = BASE_DOC_TITLE;
      setScrollUnlocked(Boolean(unlockScroll));
      renderSubpageControls('');
      syncNavHighlight('');
      refreshScrollReveals(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (pushHistory) {
      const nextUrl = pageId ? `?page=${pageId}` : window.location.pathname;
      if (window.location.search !== (pageId ? `?page=${pageId}` : '')) {
        window.history.pushState({ page: pageId }, '', nextUrl);
      }
    }
  }

  function initNav() {
    const toggle = $('#nav-toggle');
    const nav = $('#primary-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    }

    // "Continue Scrolling" button unlocks all sections below #directory and scrolls to #services
    $('#continue-scroll-btn')?.addEventListener('click', () => {
      setScrollUnlocked(true, { scrollToServices: true });
    });

    // Intercept clicks on any [data-page] link for instant animated standalone page navigation
    document.addEventListener('click', e => {
      const link = e.target.closest('a[data-page]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      const targetPage = link.getAttribute('data-page') || '';
      const unlockScroll = link.getAttribute('data-unlock-scroll') === 'true';
      navigateToPage(targetPage, { pushHistory: true, unlockScroll });
    });

    // Footer "Top ↑" smooth scroll on both continuous and standalone views
    $('#footer-top-link')?.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Browser Back/Forward support
    window.addEventListener('popstate', () => {
      const params = new URLSearchParams(window.location.search);
      navigateToPage(params.get('page') || '', { pushHistory: false });
    });

    // Active section highlight while scrolling in Continuous Overview mode
    const trackedIds = ['hero', 'directory', 'services', 'projects', 'stack', 'experience', 'articles', 'contact'];
    const trackedSecs = trackedIds.map(id => document.getElementById(id)).filter(Boolean);

    if ('IntersectionObserver' in window && nav) {
      const scrollSpy = new IntersectionObserver(entries => {
        if (document.body.dataset.view) return;
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const mapped = id === 'hero' || id === 'directory' ? '' : id;
          syncNavHighlight(mapped);
        });
      }, { rootMargin: '-35% 0px -55% 0px' });

      trackedSecs.forEach(sec => scrollSpy.observe(sec));
    }
  }

  function initSimControls() {
    const badge = $('#sim-mode-badge');
    const labels = { slam: 'SLAM_SCAN', nav: 'NAV2_PATH', uwb: 'UWB_RADAR' };
    $$('.sim-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.sim;
        $$('.sim-btn').forEach(b => b.classList.toggle('active', b === btn));
        if (badge) badge.textContent = labels[mode] || 'SIM_ACTIVE';
        if (typeof window.setHeroSimMode === 'function') window.setHeroSimMode(mode);
      });
    });
  }

  /* ── Boot ── */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setupRevealObserver();
  renderDirectory();
  renderServices();
  renderProjectFilters();
  renderProjects();
  renderStackMatrix();
  renderTimeline('#experience-timeline', data.experience);
  renderTimeline('#education-timeline', data.education);
  renderPublication();
  renderArticles();
  renderVideos();
  renderScopeChips();
  initForm();
  initNav();
  initSimControls();
  loadGitHubRepos();

  const initialPage = new URLSearchParams(window.location.search).get('page') || '';
  if (initialPage && VALID_PAGE_IDS.has(initialPage)) {
    navigateToPage(initialPage, { pushHistory: false });
  } else {
    refreshScrollReveals(false);
  }
})();

