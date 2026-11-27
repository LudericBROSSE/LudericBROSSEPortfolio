/* =========================================================
   Interactions du portfolio (remplace l'ancien Java_ma_page.js)
   Chaque bloc vérifie que ses éléments existent :
   aucune erreur console si une page ne les contient pas.
   ========================================================= */

(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    const toggle = $('#menu-icon');
    const nav = $('#navbar');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    // Fermeture : clic sur un lien, touche Échap, clic à l'extérieur
    $$('a', nav).forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', e => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    // Repasse en desktop : on referme
    window.addEventListener('resize', () => { if (window.innerWidth > 960) setOpen(false); }, { passive: true });
  }

  /* ---------- Header compact, barre de progression, bouton haut ---------- */
  function initScrollUI() {
    const header = $('.header');
    const bar = $('.progress');
    const toTop = $('.to-top');
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', y > 20);
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      if (toTop) toTop.classList.toggle('is-visible', y > 600);
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    if (toTop) {
      toTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }
  }

  /* ---------- Lien de navigation actif selon la section visible ---------- */
  function initActiveLink() {
    const links = $$('#navbar a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    const map = new Map();
    links.forEach(link => {
      const section = document.getElementById(link.getAttribute('href').slice(1));
      if (section) map.set(section, link);
    });
    if (!map.size) return;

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

  /* ---------- Apparition au scroll (remplace ScrollReveal) ---------- */
  function initReveal() {
    const items = $$('[data-reveal]');
    if (!items.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // une seule fois : plus léger
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(el => observer.observe(el));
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

  /* ---------- Vidéo : pas d'autoplay si mouvement réduit ---------- */
  function initVideos() {
    if (!reduceMotion) return;
    $$('video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); try { v.pause(); } catch (e) { /* ignoré */ } });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    initScrollUI();
    initActiveLink();
    initReveal();
    initImageFallback();
    initVideos();
  });
})();
