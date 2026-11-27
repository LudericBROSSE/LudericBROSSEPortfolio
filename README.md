# Portfolio — Luderic BROSSE

Site statique **HTML / CSS / JavaScript natif**, publié sur GitHub Pages : https://ludericbrosse.github.io/LudericBROSSEPortfolio/

## Structure

```
index.html            Accueil (une seule page avec ancres)
cyber.html, dev.html, reseaux.html, telecom.html, nontech.html, certification.html
                      Pages projets
css/style.css         Styles (thèmes clair/sombre via variables CSS)
js/theme.js           Bascule de thème + localStorage + prefers-color-scheme
js/i18n.js            Traductions FR / EN (dictionnaire + moteur)
js/main.js            Menu mobile, nav active, progression, animations, filtre compétences
vendor/boxicons/      Icônes Boxicons 2.1.4 hébergées localement (licence MIT)
*_files/              Médias de chaque page (images WebP optimisées, PDF, vidéos)
Grec.html, Nordique.html, Site passion2025.html   Ancien site passion (non modifié)
```

## Traductions FR / EN

- Le **français** est écrit directement dans le HTML.
- Chaque texte traduisible porte `data-i18n="cle"` ; les attributs utilisent
  `data-i18n-attr="alt:cle;aria-label:cle"`.
- Pour l'anglais, ajouter `"cle": "texte EN"` dans `I18N.en` de `js/i18n.js`.
  Sans clé EN, le texte français reste affiché.
- Les projets ont des clés du type `reseaux.2.title`, `reseaux.2.p1`, `reseaux.2.li3`
  (page, numéro du projet, élément).

## Tester en local

Ouvrir `index.html`, ou lancer `python3 -m http.server` dans le dossier puis aller sur http://localhost:8000.
