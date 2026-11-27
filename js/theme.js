/* =========================================================
   Thème clair / sombre
   - Le thème initial est posé AVANT l'affichage par le petit script
     inline du <head> (évite le flash blanc/noir).
   - Ici : bouton de bascule, sauvegarde localStorage,
     suivi du thème système tant que l'utilisateur n'a rien choisi.
   ========================================================= */

(() => {
  const STORAGE_KEY = 'theme';
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getSaved = () => { try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* ignoré */ } };

  function apply(theme, animate) {
    if (animate && !reduceMotion) {
      root.classList.add('theme-transition');
      window.setTimeout(() => root.classList.remove('theme-transition'), 400);
    }
    root.dataset.theme = theme;
    // Couleur de la barre du navigateur mobile
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f6fa' : '#1f242d');
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(theme === 'light'));
    });
  }

  function init() {
    apply(root.dataset.theme === 'light' ? 'light' : 'dark', false);

    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        save(next);
        apply(next, true);
      });
    });

    // Changement du thème système : suivi seulement sans choix manuel
    if (media && media.addEventListener) {
      media.addEventListener('change', e => {
        if (!getSaved()) apply(e.matches ? 'light' : 'dark', true);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
