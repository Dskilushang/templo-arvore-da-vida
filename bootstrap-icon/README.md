# Dossier `bootstrap-icon`

Ce dossier sert à **déposer les fichiers Bootstrap Icons** que vous voulez me montrer
(version, police, feuille de style, icônes…).

## Bonne nouvelle : vous n'avez PAS besoin de tout envoyer

Le pack Bootstrap Icons complet contient environ **2 000 petits fichiers** (un fichier
`.svg` par icône). GitHub n'accepte pas un envoi si lourd en une seule fois.

**Vous avez seulement besoin de 5 fichiers** (ils sont dans le dossier `font/` de votre pack) :

1. `bootstrap-icons.min.css` (ou `bootstrap-icons.css`)
2. `fonts/bootstrap-icons.woff2`
3. `fonts/bootstrap-icons.woff`
4. `bootstrap-icons.json` (facultatif — la liste des noms d'icônes)
5. `LICENSE` (facultatif)

Le reste (le dossier `icons/` avec les 999 `.svg`) **n'est pas utile** : le site n'utilise
que la police d'icônes, pas les fichiers `.svg` un par un.

---

## Comment faire (simple, sur ordinateur)

1. Ouvrir le dépôt sur GitHub : <https://github.com/Dskilushang/templo-arvore-da-vida>
2. Entrer dans ce dossier **`bootstrap-icon`**.
3. Cliquer sur **Add file → Upload files**.
4. Sélectionner seulement les **5 fichiers** listés plus haut (pas le dossier `icons/`).
5. Cliquer sur le bouton vert **Commit changes**.

Ensuite dites-le-moi : je lis les fichiers et je compare avec ce qui est déjà en place.

---

## Comment faire depuis un téléphone (Android ou iPhone)

Sur téléphone, l'envoi de plusieurs fichiers est plus difficile. Deux solutions :

- **Solution A (la plus simple)** : depuis le navigateur du téléphone, ouvrez le dépôt,
  entrez dans `bootstrap-icon`, puis **Add file → Upload files**. Choisissez les fichiers
  dans le dossier « Téléchargements ».
- **Solution B** : si votre pack est une archive `.zip`, envoyez-la simplement dans un
  message de la conversation (comme pour les autres fichiers). Je l'ouvre et je regarde.

---

## Ce qui est déjà en place dans le site

Le site utilise déjà Bootstrap Icons **v1.13.2** (licence MIT), copié **à l'intérieur** du site
(aucun lien vers un site extérieur) :

- `assets/vendor/bootstrap-icons/bootstrap-icons.min.css`
- `assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff2`
- `assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff`
- `assets/vendor/bootstrap-icons/LICENSE`

## Si vous ne savez pas quelle version vous avez

Ouvrez le fichier `bootstrap-icons.min.css` (ou `bootstrap-icons.css`) avec un éditeur de
texte : la **première ligne** contient la version, par exemple :
`Bootstrap Icons v1.13.2 (https://icons.getbootstrap.com/)`.

## Rappel
Ce dépôt est **public** : ne déposez aucun mot de passe, aucune clé secrète ni aucun
document confidentiel.
