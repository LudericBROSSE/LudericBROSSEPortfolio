/* =========================================================
   Interactions du portfolio (remplace Java_ma_page.js)
   Chaque bloc vérifie que ses éléments existent :
   aucune erreur console sur une page qui ne les contient pas.
   ========================================================= */

(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MOBILE_BP = 1200; // doit correspondre au @media du menu dans style.css

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    const toggle = $('#menu-icon');
    const nav = $('#navbar');
    if (!toggle || !nav) return;

    const setOpen = open => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('active', open);
    };

    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    $$('a', nav).forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('active')) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', e => {
      if (nav.classList.contains('active') && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    window.addEventListener('resize', () => { if (window.innerWidth > MOBILE_BP) setOpen(false); }, { passive: true });
  }

  /* ---------- Header, barre de progression, bouton haut ---------- */
  function initScrollUI() {
    const header = $('.header');
    const bar = $('.progress');
    const toTop = $('#back-to-top');
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', y > 20);
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      if (toTop) toTop.classList.toggle('show', y > 400);
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    if (toTop) {
      toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
    }
  }

  /* ---------- Lien actif selon la section visible (page d'accueil) ---------- */
  function initActiveLink() {
    const links = $$('#navbar a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    const map = new Map();
    links.forEach(link => {
      const id = decodeURIComponent(link.getAttribute('href').slice(1));
      const section = document.getElementById(id);
      if (section) map.set(section, link);
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(l => { l.classList.remove('active'); l.removeAttribute('aria-current'); });
        const link = map.get(entry.target);
        if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    map.forEach((_, section) => observer.observe(section));
  }

  /* ---------- Apparition au défilement ---------- */
  function initReveal() {
    const items = $$('.section-animate');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => observer.observe(el));
  }

  /* ---------- Filtre des compétences ---------- */
  function initSkillsFilter() {
    const buttons = $$('.filter-btn');
    const items = $$('.filterable-item');
    if (!buttons.length || !items.length) return;

    const apply = filter => {
      buttons.forEach(b => {
        const on = b.dataset.filter === filter;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      items.forEach(item => {
        // « Toutes » : on masque les compétences secondaires (comportement d'origine)
        const show = filter === 'all'
          ? !item.classList.contains('secondary-item')
          : item.dataset.category === filter;
        const wasHidden = item.hidden;
        item.hidden = !show;
        if (show && wasHidden && !reduceMotion) {
          item.classList.remove('is-entering');
          void item.offsetWidth; // relance l'animation
          item.classList.add('is-entering');
        }
      });
    };

    buttons.forEach(btn => btn.addEventListener('click', () => apply(btn.dataset.filter)));
    apply((buttons.find(b => b.classList.contains('active')) || buttons[0]).dataset.filter);
  }

  /* ---------- Frise du parcours : année scolaire en cours ----------
     L'année scolaire démarre en septembre : de sept. 2026 à août 2027 => « 2026-2027 ».
     Chaque étape reçoit is-past / is-current / is-future selon la date du jour,
     donc la frise se met à jour toute seule chaque rentrée. */
  function initTimeline() {
    const steps = $$('.timeline-content');
    if (!steps.length) return;

    const now = new Date();
    const startYear = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1; // getMonth() : 8 = septembre
    const BADGE = { fr: 'En cours', en: 'Current' };
    let badge = null;

    steps.forEach(step => {
      const h3 = $('h3', step);
      const match = h3 && h3.textContent.match(/(\d{4})\s*-\s*(\d{4})/);
      if (!match) return;
      const start = parseInt(match[1], 10);
      const state = start < startYear ? 'is-past' : start === startYear ? 'is-current' : 'is-future';
      step.classList.add(state);

      if (state === 'is-current') {
        step.setAttribute('aria-current', 'step');
        badge = document.createElement('span');
        badge.className = 'timeline__badge';
        $('.content', step).prepend(badge);
      }
    });

    // Texte du badge selon la langue active (FR/EN)
    const setBadge = () => {
      if (!badge) return;
      const lang = document.documentElement.lang === 'en' ? 'en' : 'fr';
      badge.textContent = BADGE[lang];
    };
    setBadge();
    document.addEventListener('langchange', setBadge);
  }

  /* ---------- Images manquantes : remplacement propre ---------- */
  function initImageFallback() {
    const replace = img => {
      if (img.dataset.fallbackDone) return;
      img.dataset.fallbackDone = '1';
      const box = document.createElement('div');
      box.className = 'img-fallback';
      box.setAttribute('role', 'img');
      box.setAttribute('aria-label', img.alt || '');
      box.textContent = img.alt || '';
      img.replaceWith(box);
    };
    $$('img').forEach(img => {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) replace(img);
      else img.addEventListener('error', () => replace(img), { once: true });
    });
  }

  /* ---------- Vidéos : pas de lecture auto si « mouvement réduit » ---------- */
  function initVideos() {
    if (!reduceMotion) return;
    $$('video[autoplay]').forEach(v => {
      v.removeAttribute('autoplay');
      v.setAttribute('controls', '');
      try { v.pause(); } catch (e) { /* ignoré */ }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    initScrollUI();
    initActiveLink();
    initReveal();
    initSkillsFilter();
    initTimeline();
    initImageFallback();
    initVideos();
  });
})();
