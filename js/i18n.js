/* =========================================================
   i18n FR / EN — JavaScript natif, sans dépendance
   ---------------------------------------------------------
   Principe :
   - Le FRANÇAIS reste écrit directement dans le HTML (source de vérité).
   - Chaque élément traduisible porte un attribut data-i18n="cle".
   - Les attributs (aria-label, alt, title...) utilisent :
       data-i18n-attr="aria-label:cle;alt:autre.cle"
   - En anglais, si une clé existe dans I18N.en elle est appliquée,
     sinon le texte français d'origine est conservé (pas de trou dans la page).
   => Pour traduire un nouveau texte : ajouter data-i18n="ma.cle"
      dans le HTML puis "ma.cle": "..." dans I18N.en ci-dessous.
   ========================================================= */

const I18N = {
  // Surcharges FR optionnelles (le HTML suffit normalement).
  fr: {},

  en: {
    /* --- Méta / titres d'onglet --- */
    'meta.title.index': 'Luderic Brosse Portfolio',
    'meta.title.reseaux': 'Networking',
    'meta.title.dev': 'Development',
    'meta.title.telecom': 'Telecommunications',
    'meta.title.com': 'Personal projects',

    /* --- Contrôles d'interface --- */
    'ui.skip': 'Skip to content',
    'ui.menu': 'Open or close the menu',
    'ui.theme': 'Toggle light / dark theme',
    'ui.lang': 'Choose language',
    'ui.toTop': 'Back to top',
    'ui.cv': 'My CV',
    'ui.openProject': 'Open the project (new tab)',
    'ui.openCategory': 'See the projects',
    'ui.phone': 'Call',

    /* --- Navigation --- */
    'nav.label': 'Main navigation',
    'nav.home': 'Home',
    'nav.about': 'About me',
    'nav.journey': 'My background',
    'nav.portfolio': 'My portfolio',
    'nav.contact': 'Contact me',
    'nav.back': 'Portfolio',
    'subnav.label': 'Project categories',
    'subnav.reseaux': 'Networking',
    'subnav.dev': 'Development',
    'subnav.telecom': 'Telecoms',
    'subnav.com': 'Communication',

    /* --- Accueil --- */
    'hero.kicker': "Welcome! I'm",
    'hero.role': 'Student in <span>BUT Networks &amp; Telecoms</span>',
    // 'hero.intro': '...',            ← à compléter au prochain prompt

    /* --- Titres de sections --- */
    'about.title': 'About me',
    'about.title2': 'About me',
    'about.goal.title': 'Internship goal',
    'journey.title': 'My background',
    'portfolio.title': 'My portfolio',
    'contact.title': 'Contact me',
    'contact.info': 'Contact information',

    /* --- Cartes portfolio (titres) --- */
    'card.reseaux.title': 'Networking',
    'card.dev.title': 'Development',
    'card.telecom.title': 'Telecommunications',

    /* --- Pages projets (éléments communs) --- */
    'page.heading': 'Latest<span>Projects!</span>',
    'page.contact': 'Contact <span>me</span>',
    'page.reseaux.sub': 'In <span>Networking!</span>',
    'page.dev.sub': 'In <span>Development!</span>',
    'page.telecom.sub': 'In <span>Telecommunications!</span>',
    'page.com.sub': 'In <span>Communication</span>',

    /* --- Textes alternatifs d'images --- */
    'alt.photoPro': 'Luderic Brosse',
    'alt.portrait': 'Portrait of Luderic Brosse',
    'alt.chien': 'Luderic Brosse with his dog',

    /* --- Pied de page --- */
    'footer.copy': 'Copyright &copy; 2024 by Luderic BROSSE'
  }
};

const I18n = (() => {
  const STORAGE_KEY = 'lang';
  const SUPPORTED = ['fr', 'en'];
  const DEFAULT_LANG = 'fr';
  // Passer à true quand tous les textes EN seront prêts (détection navigateur).
  const DETECT_BROWSER_LANG = false;

  // Mémorise le contenu FR d'origine de chaque élément (une seule fois).
  const originals = new WeakMap();

  const safeGet = () => { try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; } };
  const safeSet = (v) => { try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* stockage bloqué : on ignore */ } };

  function initialLang() {
    const saved = safeGet();
    if (SUPPORTED.includes(saved)) return saved;
    if (DETECT_BROWSER_LANG) {
      const nav = (navigator.language || '').slice(0, 2).toLowerCase();
      if (SUPPORTED.includes(nav)) return nav;
    }
    return DEFAULT_LANG;
  }

  function remember(el) {
    if (originals.has(el)) return originals.get(el);
    const snap = { html: el.innerHTML, attrs: {} };
    (el.dataset.i18nAttr || '').split(';').forEach(pair => {
      const [attr] = pair.split(':').map(s => s && s.trim());
      if (attr) snap.attrs[attr] = el.getAttribute(attr);
    });
    originals.set(el, snap);
    return snap;
  }

  // Renvoie la traduction ou null si absente.
  function t(key, lang) {
    const dict = I18N[lang] || {};
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  function apply(lang) {
    if (!SUPPORTED.includes(lang)) lang = DEFAULT_LANG;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const snap = remember(el);
      const value = t(el.dataset.i18n, lang);
      const next = value !== null ? value : snap.html;
      if (el.innerHTML !== next) el.innerHTML = next;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const snap = remember(el);
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':').map(s => s && s.trim());
        if (!attr || !key) return;
        const value = t(key, lang);
        const next = value !== null ? value : snap.attrs[attr];
        if (next !== null && next !== undefined) el.setAttribute(attr, next);
      });
    });

    // Titre de l'onglet
    const titleEl = document.querySelector('title[data-i18n]');
    if (titleEl) document.title = titleEl.textContent;

    document.documentElement.lang = lang;

    // État visuel des boutons FR / EN
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langBtn === lang));
    });

    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function set(lang) {
    safeSet(lang);
    apply(lang);
  }

  function init() {
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => set(btn.dataset.langBtn));
    });
    apply(initialLang());
  }

  return { init, set, t, get current() { return document.documentElement.lang || DEFAULT_LANG; } };
})();

document.addEventListener('DOMContentLoaded', I18n.init);
