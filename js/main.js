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
            el('img', { src: proj.image, alt: proj.name, loading: 'lazy' })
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
              }, 'GitHub ↗') : el('span', { class: 'project-platform' }, 'Hardware / Lab Build')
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
      proj.image ? el('img', { class: 'modal-thumb', src: proj.image, alt: proj.name }) : null,
      el('p', { style: 'margin:0;color:var(--text-muted)' }, proj.summary),
      el('pre', { class: 'modal-arch' }, proj.architecture),
      el('ul', { class: 'modal-highlights' },
        ...proj.highlights.map(h => el('li', {}, h))
      ),
      el('div', { style: 'display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.25rem' },
        proj.repo ? el('a', { class: 'btn btn-primary', href: proj.repo, target: '_blank', rel: 'noopener' }, 'Open Repository on GitHub ↗') : null,
        el('a', {
          class: proj.repo ? 'btn btn-secondary' : 'btn btn-primary',
          href: '#contact',
          onclick: () => closeModal()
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

  /* ── Live GitHub Feed ── */
  function renderGitHubRepos(repos) {
    const container = $('#github-repos');
    if (!container) return;
    const top = repos.slice(0, 8);
    container.replaceChildren(
      ...top.map(r =>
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
  }

  async function loadGitHubRepos() {
    try {
      const res = await fetch('https://api.github.com/users/hermanumrao/repos?per_page=100&sort=updated');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const list = await res.json();
      if (!Array.isArray(list) || !list.length) throw new Error('Empty repository list');

      // Prioritize non-fork repos with descriptions, sorted by recency & stars
      const curated = list
        .filter(r => !r.fork && r.name !== 'hermanumrao')
        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
      renderGitHubRepos(curated.length ? curated : data.fallbackRepos);
    } catch {
      renderGitHubRepos(data.fallbackRepos);
    }
  }

  /* ── Render Stack Matrix ── */
  function renderStackMatrix() {
    const grid = $('#stack-grid');
    if (!grid) return;
    grid.replaceChildren(
      ...data.stackMatrix.map(group =>
        el('div', { class: 'stack-card' },
          el('h3', {}, group.category),
          el('div', { class: 'stack-pills' },
            ...group.items.map(item => el('span', { class: 'stack-pill' }, item))
          )
        )
      )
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

  /* ── Render Articles & Videos ── */
  function renderArticles() {
    const grid = $('#articles-grid');
    if (!grid) return;
    grid.replaceChildren(
      ...data.articles.map(art =>
        el('a', {
          class: 'article-card',
          href: art.url,
          target: '_blank',
          rel: 'noopener'
        },
          art.image ? el('div', { class: 'article-thumb' },
            el('img', { src: art.image, alt: art.title, loading: 'lazy' })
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
  }

  function renderVideos() {
    const grid = $('#videos-grid');
    if (!grid) return;
    grid.replaceChildren(
      ...data.videos.map(vid => {
        const embedWrap = el('div', { class: 'video-embed' });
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
          el('img', {
            src: vid.thumb || `https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`,
            alt: vid.title,
            loading: 'lazy'
          }),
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
            el('h4', {}, vid.title),
            el('p', {}, vid.desc)
          )
        );
      })
    );
  }

  /* ── Scope Chips & Form Handling ── */
  const selectedScopes = new Set();

  function renderScopeChips() {
    const wrap = $('#scope-chips');
    const hiddenInput = $('#scope-input');
    if (!wrap || !hiddenInput) return;

    wrap.replaceChildren(
      ...data.scopeOptions.map(label =>
        el('button', {
          type: 'button',
          class: `scope-chip${selectedScopes.has(label) ? ' selected' : ''}`,
          onclick: () => {
            if (selectedScopes.has(label)) selectedScopes.delete(label);
            else selectedScopes.add(label);
            hiddenInput.value = [...selectedScopes].join(', ');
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
    if (!form || !status || !submitBtn) return;

    form.addEventListener('submit', async e => {
      e.preventDefault();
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

  /* ── Navigation & Sim Controls ── */
  function initNav() {
    const toggle = $('#nav-toggle');
    const nav = $('#primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    $$('a', nav).forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    const sections = ['services', 'projects', 'stack', 'experience', 'articles', 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        $$('a', nav).forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    sections.forEach(sec => observer.observe(sec));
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
})();

