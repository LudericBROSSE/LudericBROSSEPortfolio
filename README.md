# Portfolio — Luderic BROSSE

Site statique **HTML / CSS / JavaScript natif**, compatible GitHub Pages (aucun PHP, aucun framework).

## Structure

```
index.html                    Accueil (une seule page à ancres)
projets-reseaux.html          Projets Réseaux
projets-developpement.html    Projets Développement
projets-telecom.html          Projets Télécoms
projets-communication.html    Projets perso / communication
css/style.css                 Styles (thèmes clair/sombre via variables CSS)
js/theme.js                   Bascule thème + localStorage + prefers-color-scheme
js/i18n.js                    Traductions FR / EN (dictionnaire + moteur)
js/main.js                    Menu mobile, nav active, progression, animations, images manquantes
assets/img | video | docs     Médias (images en WebP)
```

## Traductions (FR / EN)

- Le **français** est écrit directement dans le HTML.
- Chaque texte traduisible porte `data-i18n="cle"` (attributs : `data-i18n-attr="alt:cle;aria-label:cle"`).
- Pour l'anglais, ajouter `"cle": "texte EN"` dans `I18N.en` de `js/i18n.js`.
  Sans clé EN, le texte français reste affiché.

## Test en local

Ouvrir `index.html` dans le navigateur, ou `python3 -m http.server` puis http://localhost:8000.

## Fichiers attendus (à ajouter)

- `assets/docs/SAE12-compte-rendu-luderic-brosse.pdf`
- `assets/docs/R103-SAE-cable-coaxial-luderic-brosse.pdf`
- `assets/img/youtube.webp`, `assets/img/twitch.webp`
