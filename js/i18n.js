/* =========================================================
   i18n FR / EN — JavaScript natif, sans dépendance
   ---------------------------------------------------------
   - Le FRANÇAIS reste écrit dans le HTML (source de vérité).
   - Élément traduisible : data-i18n="cle"
   - Attributs traduisibles : data-i18n-attr="aria-label:cle;alt:autre.cle"
   - En anglais : si la clé existe dans I18N.en, elle est appliquée,
     sinon le texte français d'origine reste affiché.
   => Pour traduire un texte : repérer sa clé data-i18n dans le HTML
      et ajouter "cle": "texte EN" dans I18N.en ci-dessous.
   ========================================================= */

const I18N = {
  fr: {},

  en: {
    /* --- Titres d'onglet --- */
    'meta.title': 'Luderic Brosse Portfolio',
    'meta.title.cyber': 'Cybersecurity projects | Luderic Brosse',
    'meta.title.dev': 'Development projects | Luderic Brosse',
    'meta.title.reseaux': 'Networking projects | Luderic Brosse',
    'meta.title.telecom': 'Telecommunications projects | Luderic Brosse',
    'meta.title.nontech': 'Communication projects | Luderic Brosse',
    'meta.title.certif': 'Certifications | Luderic Brosse',

    /* --- Contrôles --- */
    'ui.skip': 'Skip to content',
    'ui.menu': 'Open or close the menu',
    'ui.theme': 'Toggle light / dark theme',
    'ui.lang': 'Choose language',
    'ui.toTop': 'Back to top',
    'ui.logoAlt': 'Luderic Brosse logo',
    'ui.home': 'Home page',

    /* --- Navigation accueil --- */
    'nav.label': 'Main navigation',
    'nav.home': 'Home',
    'nav.about': 'About me',
    'nav.cyber': 'Cyber specialisation',
    'nav.skills': 'Skills',
    'nav.portfolio': 'Portfolio',
    'nav.journey': 'Background',
    'nav.contact': 'Contact me',

    /* --- Navigation pages projets --- */
    'pnav.home': 'Home',
    'pnav.cyber': 'Cybersecurity',
    'pnav.dev': 'Development',
    'pnav.reseaux': 'Networking',
    'pnav.telecom': 'Telecommunications',
    'pnav.nontech': 'Communication',
    'pnav.certif': 'Certifications',

    /* --- Accueil --- */
    'home.kicker': 'Welcome to my portfolio!',
    'home.cv': 'Download my CV',

    /* --- Titres de sections --- */
    'about.title': 'About me',
    'about.pro.title': 'My professional profile',
    'about.card1.title': 'About me',
    'about.card2.title': 'My daily life',
    'cyber.title': 'Cyber specialisation',
    'skills.title': 'My skills',
    'portfolio.title': 'My portfolio',
    'journey.title': 'My background',
    'contact.title': 'Contact me',
    'contact.info': 'Contact information',

    /* --- Filtres compétences --- */
    'filter.label': 'Filter skills',
    'filter.all': 'All',
    'filter.cyber': 'Cybersecurity',
    'filter.reseaux': 'Networking',
    'filter.telecom': 'Telecommunications',
    'filter.dev': 'Development &amp; Sys.',

    /* --- Cartes compétences --- */
    'skill.flux.t': 'Traffic analysis',      'skill.flux.d': 'Diagnostics with Wireshark.',
    'skill.audit.t': 'Audit &amp; Scan',     'skill.audit.d': 'Nmap and Nessus tools.',
    'skill.pentest.t': 'Pentesting',         'skill.pentest.d': 'Penetration testing and vulnerabilities.',
    'skill.secnet.t': 'Network security',    'skill.secnet.d': 'ACLs, VPN and protocols.',
    'skill.ccna.t': 'CCNA',                  'skill.ccna.d': 'Cisco certification and protocols.',
    'skill.switch.t': 'Switching',           'skill.switch.d': 'VLANs, trunking and STP.',
    'skill.routing.t': 'Cisco routing',      'skill.routing.d': 'RIP, OSPF and static.',
    'skill.radio.t': 'Antennas &amp; Radio', 'skill.radio.d': 'Propagation studies and RF measurements.',
    'skill.fiber.t': 'Fibre optics',         'skill.fiber.d': 'Splicing and optical link budgets.',
    'skill.iot.t': 'IoT &amp; LoRaWAN',      'skill.iot.d': 'Connected objects and long-range networks.',
    'skill.voip.t': 'IP telephony',          'skill.voip.d': 'SIP/RTP protocols and IP-PBX.',
    'skill.ad.t': 'Active Directory',        'skill.ad.d': 'Directory and policy management.',
    'skill.linux.t': 'Linux admin',          'skill.linux.d': 'Bash and DHCP/DNS services.',
    'skill.web.t': 'Web dev',                'skill.web.d': 'HTML, CSS, JS and Bootstrap.',
    'skill.docker.t': 'Docker &amp; K8s',    'skill.docker.d': 'Containerisation and orchestration.',
    'skill.cpp.t': 'C++',                    'skill.cpp.d': 'Systems programming.',
    'skill.ps.t': 'PowerShell',              'skill.ps.d': 'Scripting and automation.',
    'skill.py.t': 'Python',                  'skill.py.d': 'Scripting and automation.',

    /* --- Cartes portfolio (titres) --- */
    'pf.cyber.t': 'Cybersecurity',
    'pf.dev.t': 'Development',
    'pf.reseaux.t': 'Networking',
    'pf.telecom.t': 'Telecommunications',
    'pf.nontech.t': 'Communication',
    'pf.certif.t': 'Certifications',

    /* --- Pages projets : titres et libellés récurrents --- */
    'page.cyber.title': 'My Cybersecurity Projects',
    'page.dev.title': 'My Development Projects',
    'page.reseaux.title': 'My Networking Projects',
    'page.telecom.title': 'My Telecommunications Projects',
    'page.nontech.title': 'My Communication Projects',
    'page.certif.title': 'My Certifications',
    'lbl.context': 'Context',
    'lbl.action': 'Action',
    'lbl.result': 'Result',
    'lbl.skills': 'Skills used:',
    'lbl.skillsFull': 'Full-stack skills used:',
    'lbl.skillsTech': 'Technical skills used:',
    'btn.report': 'Download my report',
    'btn.certificate': 'Download my certificate',
    'btn.soon': 'Coming soon',
    'btn.pkt': 'Download my Packet Tracer file',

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
