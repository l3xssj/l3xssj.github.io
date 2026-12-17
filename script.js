(() => {
  const root = document.documentElement;
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Toast feedback ---------- */
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.append(toast);
  let toastTimer = 0;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  };

  /* ---------- Scroll progress, header & chapter rail ---------- */
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  const hero = document.querySelector('.hero, .page-hero');
  const rail = document.querySelector('.chapter-rail');
  const railLinks = rail ? $$('a[href^="#"]', rail) : [];
  const chapters = railLinks
    .map(a => ({ link: a, target: document.querySelector(a.getAttribute('href')) }))
    .filter(item => item.target);

  let scrollTick = false;
  const onScroll = () => {
    scrollTick = false;
    const y = window.scrollY;
    const scrollable = root.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progress) progress.style.transform = `scaleX(${scrollable > 0 ? Math.min(1, y / scrollable) : 0})`;
    if (hero && !reducedMotion && y < window.innerHeight * 1.4) {
      hero.style.setProperty('--sy', String(y));
    }
    if (rail) {
      rail.classList.toggle('is-visible', y > 220);
      let current = chapters[0];
      const probe = y + window.innerHeight * 0.38;
      for (const ch of chapters) {
        if (ch.target.offsetTop <= probe) current = ch;
      }
      chapters.forEach(ch => ch.link.classList.toggle('is-active', ch === current));
    }
  };
  onScroll();
  window.addEventListener('scroll', () => {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('main-menu');
  if (navToggle && menu) {
    $$('li', menu).forEach((li, i) => li.style.setProperty('--i', i));
    const setMenu = (open) => {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      menu.classList.toggle('is-open', open);
      root.classList.toggle('menu-open', open);
    };
    navToggle.addEventListener('click', () => setMenu(navToggle.getAttribute('aria-expanded') !== 'true'));
    $$('a', menu).forEach(link => link.addEventListener('click', () => setMenu(false)));
    $$('.sub-toggle', menu).forEach(btn => btn.addEventListener('click', e => {
      e.preventDefault();
      const li = btn.parentElement, open = !li.classList.contains('is-open');
      $$('.has-sub', menu).forEach(x => { x.classList.remove('is-open'); x.querySelector('.sub-toggle')?.setAttribute('aria-expanded', 'false'); });
      li.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open));
    }));
    document.addEventListener('click', e => { if (!e.target.closest('.has-sub')) $$('.has-sub.is-open', menu).forEach(x => { x.classList.remove('is-open'); x.querySelector('.sub-toggle')?.setAttribute('aria-expanded', 'false'); }); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { const sub = $$('.has-sub.is-open', menu); if (sub.length) { sub.forEach(x => { x.classList.remove('is-open'); x.querySelector('.sub-toggle')?.setAttribute('aria-expanded', 'false'); }); return; } if (menu.classList.contains('is-open')) setMenu(false); }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1180 && menu.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- Theme toggle ---------- */
  const themeToggle = document.querySelector('.theme-toggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const applyTheme = (mode) => {
    root.dataset.theme = mode;
    if (metaTheme) metaTheme.content = mode === 'light' ? '#f5f3f9' : '#080808';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', mode === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    }
  };
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try { localStorage.setItem('l3x-theme', next); } catch (err) {}
    });
  }

  /* ---------- Pointer glow & gentle studio tilt ---------- */
  if (finePointer && !reducedMotion) {
    if (hero) {
      let heroFrame = 0;
      hero.addEventListener('pointermove', e => {
        if (heroFrame) return;
        heroFrame = requestAnimationFrame(() => {
          heroFrame = 0;
          const r = hero.getBoundingClientRect();
          hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
          hero.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
      });
    }

    const consoleCard = document.querySelector('.hero-console');
    if (consoleCard) {
      consoleCard.addEventListener('pointermove', e => {
        const r = consoleCard.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        consoleCard.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
        consoleCard.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
      });
      consoleCard.addEventListener('pointerleave', () => {
        consoleCard.style.setProperty('--rx', '0deg');
        consoleCard.style.setProperty('--ry', '0deg');
      });
    }

    $$('.area-card, .discord-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--px', `${((e.clientX - r.left) / r.width) * 100}%`);
        card.style.setProperty('--py', `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    });
  }

  /* ---------- Hero Studio Console Tabs ---------- */
  const consoleTabs = $$('.console-tab');
  if (consoleTabs.length) {
    consoleTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('aria-controls');
        consoleTabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
        $$('.console-pane').forEach(pane => {
          pane.hidden = pane.id !== targetId;
        });
      });
    });
  }

  /* ---------- Signal Marquee ---------- */
  const signalTrack = document.querySelector('.signal-track');
  if (signalTrack && !reducedMotion) {
    [...signalTrack.children].forEach(node => {
      const clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      signalTrack.append(clone);
    });
    signalTrack.classList.add('is-loop');
  }

  /* ---------- Copy buttons ---------- */
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    }
  };

  $$('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      const ok = await copyText(value);
      if (ok) {
        const original = btn.textContent;
        btn.classList.add('is-copied');
        btn.textContent = 'Copiado ✓';
        showToast(`Copiado: ${value}`);
        setTimeout(() => {
          btn.classList.remove('is-copied');
          btn.textContent = original;
        }, 1800);
      }
    });
  });

  /* ---------- Discord Communities: Filter, View Switcher & Detail Sheet ---------- */
  const discordGrid = document.querySelector('.discord-grid');
  const discordCards = discordGrid ? $$('.discord-card', discordGrid) : [];
  const filterPills = $$('.filter-pill');
  const viewBtns = $$('.view-btn');

  if (discordCards.length) {
    let activeFilter = 'all';
    const searchInput = document.querySelector('[data-discord-search]');
    const countEl = document.querySelector('[data-discord-count]');
    const norm = (v) => (v || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const emptyEl = document.createElement('p');
    emptyEl.className = 'discord-empty';
    emptyEl.hidden = true;
    emptyEl.textContent = 'Ninguna comunidad coincide con ese filtro y búsqueda. Prueba con otro término.';
    if (discordGrid) discordGrid.append(emptyEl);
    const applyDiscordFilter = () => {
      const q = norm(searchInput ? searchInput.value.trim() : '');
      let visible = 0;
      discordCards.forEach(card => {
        const cat = card.dataset.category || '';
        const catOk = activeFilter === 'all' || cat === activeFilter;
        const hay = norm([card.dataset.name, card.dataset.desc, card.dataset.channel, card.dataset.features, card.dataset.categoryLabel, card.textContent].join(' '));
        const match = catOk && (!q || hay.includes(q));
        card.hidden = !match;
        if (match) visible++;
      });
      emptyEl.hidden = visible !== 0;
      if (countEl) countEl.textContent = visible === discordCards.length ? `${visible} comunidades` : `${visible} de ${discordCards.length} comunidades`;
    };
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        activeFilter = pill.dataset.filter || 'all';
        filterPills.forEach(p => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });
        applyDiscordFilter();
      });
    });
    if (searchInput) searchInput.addEventListener('input', applyDiscordFilter);
    applyDiscordFilter();
  }

  if (viewBtns.length && discordGrid) {
    viewBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.view || 'grid';
        viewBtns.forEach(b => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        discordGrid.classList.toggle('is-list-view', mode === 'list');
      });
    });
  }

  if (discordCards.length) {
    const veil = document.createElement('div');
    veil.className = 'sheet-veil';
    const sheet = document.createElement('aside');
    sheet.className = 'sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-labelledby', 'sheet-title');
    sheet.innerHTML = `
      <div class="sheet-head">
        <span id="sheet-index">DISCORD COMMUNITIES · 01 / 14</span>
        <button type="button" class="sheet-close" aria-label="Cerrar detalle">×</button>
      </div>
      <div class="sheet-body">
        <div class="sheet-hero">
          <div id="sheet-icon-slot"></div>
          <div>
            <h3 class="sheet-title" id="sheet-title"></h3>
            <span class="discord-pill" id="sheet-badge"></span>
          </div>
        </div>
        <p class="sheet-desc" id="sheet-desc"></p>
        <dl class="sheet-specs">
          <div><dt>Estado de invitación</dt><dd id="sheet-status"></dd></div>
          <div><dt>Categoría</dt><dd id="sheet-category"></dd></div>
          <div><dt>Canal de entrada</dt><dd id="sheet-channel"></dd></div>
          <div><dt>Nivel de verificación</dt><dd id="sheet-verif"></dd></div>
          <div><dt>Enlace oficial</dt><dd id="sheet-url"></dd></div>
        </dl>
        <div class="sheet-features" id="sheet-features"></div>
        <div class="button-row">
          <a class="button button-dark" id="sheet-invite-link" href="#" target="_blank" rel="noopener noreferrer">Abrir invitación</a>
          <button type="button" class="button button-light no-arrow" id="sheet-copy-btn">Copiar enlace</button>
        </div>
      </div>
      <div class="sheet-foot">
        <div class="sheet-nav">
          <button type="button" id="sheet-prev">← Anterior</button>
          <button type="button" id="sheet-next">Siguiente →</button>
        </div>
        <span class="discord-index" id="sheet-counter"></span>
      </div>
    `;
    document.body.append(veil, sheet);

    const closeBtn = sheet.querySelector('.sheet-close');
    const prevBtn = sheet.querySelector('#sheet-prev');
    const nextBtn = sheet.querySelector('#sheet-next');
    const copyInviteBtn = sheet.querySelector('#sheet-copy-btn');
    let activeIdx = 0;
    let lastTrigger = null;

    const renderSheet = (index) => {
      activeIdx = (index + discordCards.length) % discordCards.length;
      const card = discordCards[activeIdx];
      const name = card.dataset.name || 'Servidor de Discord';
      const url = card.dataset.url || '#';
      const icon = card.dataset.icon || '';
      const category = card.dataset.categoryLabel || 'Comunidad';
      const desc = card.dataset.desc || '';
      const status = card.dataset.status || 'Verificado';
      const channel = card.dataset.channel || 'No especificado';
      const verif = card.dataset.verif || 'No disponible';
      const features = (card.dataset.features || '').split('|').filter(Boolean);
      const isPending = card.classList.contains('is-expired');

      sheet.querySelector('#sheet-index').textContent = `DISCORD COMMUNITIES · ${String(activeIdx + 1).padStart(2, '0')} / ${discordCards.length}`;
      sheet.querySelector('#sheet-counter').textContent = `${activeIdx + 1} de ${discordCards.length}`;
      sheet.querySelector('#sheet-title').textContent = name;

      const badge = sheet.querySelector('#sheet-badge');
      badge.textContent = isPending ? 'Pendiente de verificación' : category;
      badge.className = isPending ? 'discord-pill is-pending' : 'discord-pill';

      const iconSlot = sheet.querySelector('#sheet-icon-slot');
      iconSlot.innerHTML = '';
      if (icon) {
        const img = document.createElement('img');
        img.src = icon;
        img.alt = `Icono de ${name}`;
        img.className = 'sheet-icon';
        iconSlot.append(img);
      } else {
        const fb = document.createElement('div');
        fb.className = 'sheet-icon-fallback';
        fb.textContent = 'DC';
        iconSlot.append(fb);
      }

      sheet.querySelector('#sheet-desc').textContent = desc;
      sheet.querySelector('#sheet-status').textContent = status;
      sheet.querySelector('#sheet-category').textContent = category;
      sheet.querySelector('#sheet-channel').textContent = channel;
      sheet.querySelector('#sheet-verif').textContent = verif;
      sheet.querySelector('#sheet-url').textContent = url.replace('https://', '');

      const featBox = sheet.querySelector('#sheet-features');
      featBox.innerHTML = '';
      features.forEach(f => {
        const span = document.createElement('span');
        span.textContent = f;
        featBox.append(span);
      });

      const inviteLink = sheet.querySelector('#sheet-invite-link');
      inviteLink.href = url;
      copyInviteBtn.dataset.inviteUrl = url;
    };

    const openSheet = (index, trigger) => {
      lastTrigger = trigger || document.activeElement;
      renderSheet(index);
      veil.classList.add('is-open');
      sheet.classList.add('is-open');
      root.classList.add('sheet-open');
      closeBtn.focus();
    };

    const closeSheet = () => {
      veil.classList.remove('is-open');
      sheet.classList.remove('is-open');
      root.classList.remove('sheet-open');
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    };

    discordCards.forEach((card, idx) => {
      const btn = card.querySelector('.discord-detail-btn');
      if (btn) btn.addEventListener('click', () => openSheet(idx, btn));
      card.addEventListener('click', e => {
        if (e.target.closest('a, button')) return;
        openSheet(idx, card.querySelector('.discord-detail-btn'));
      });
    });

    closeBtn.addEventListener('click', closeSheet);
    veil.addEventListener('click', closeSheet);
    prevBtn.addEventListener('click', () => renderSheet(activeIdx - 1));
    nextBtn.addEventListener('click', () => renderSheet(activeIdx + 1));
    copyInviteBtn.addEventListener('click', async () => {
      const url = copyInviteBtn.dataset.inviteUrl;
      if (url && await copyText(url)) showToast('Invitación copiada al portapapeles');
    });
    document.addEventListener('keydown', e => {
      if (!sheet.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeSheet();
      if (e.key === 'ArrowLeft') renderSheet(activeIdx - 1);
      if (e.key === 'ArrowRight') renderSheet(activeIdx + 1);
    });
  }

  /* ---------- Interactive Checklist (recursos.html) ---------- */
  $$('.check-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const checked = btn.classList.toggle('is-checked');
      btn.setAttribute('aria-pressed', String(checked));
    });
  });

  /* ---------- Scroll Reveal & Stagger ---------- */
  const revealItems = $$('.reveal, [data-stagger]');
  revealItems.forEach(el => {
    if (el.hasAttribute('data-stagger')) {
      [...el.children].forEach((child, idx) => child.style.setProperty('--i', idx));
    }
  });

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach(item => observer.observe(item));
  }

  /* ---------- Footer Year ---------- */
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
