# Audit & refonte — Templo Árvore da Vida

**Date :** 18/12/2026 · **Branche :** `arena/f25b8cae-templo-rvore-da-vida`

## 1. Vision du projet

Site officiel de la communauté **Templo Árvore da Vida — 4ª Geração (T.A.V.)**,
communauté kimbanguiste, située à **Calemba 2, junto à PEP, Kilamba Kiaxi, Luanda (Angola)**,
sous la direction spirituelle du **Papa Simão Kimbangu Kiangani**. Verset : Apocalipse 22:14.
Contacts officiels : 931 089 204 · 921 227 093 · 948 226 809 · 945 125 149 · temploarvoredavida@gmail.com.
Lema : **Bolingo · Mibéko · Misala** (amour, commandements, œuvres).

Quatre axes :

1. **Vitrine publique multilingue** — identité, histoire, valeurs, horaires des cultes,
   annonces, départements, galerie, dons, contact. **Portugais par défaut** ; français,
   kikongo et lingala en option.
2. **Espace d'administration protégé (CRUD complet)** — membres, activités, rapports,
   annonces et statistiques via Supabase, avec authentification Supabase Auth.
3. **Dons et offrandes** — moyens de contribuer configurables (`config.js`).
4. **Médias** — galerie évolutive, prête pour Supabase Storage.

## 2. Corrections apportées lors de la refonte

### Identité et contenus
- Nom corrigé : **« Templo Árvore da Vida »** (et non « Templo-rvore-da-vida- »).
- Adresse réelle : **Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola**.
- Suppression des mentions erronées (« Angola, Bolingo » : slogan kimbanguiste *Bolingo, Mibéko, Misala* — amour, commandements, œuvres — et non un lieu ; ajout du slogan dans les valeurs).
- Nom du leader : **Papa Simão Kimbangu Kiangani** (orthographe du cartaz officiel).
- Nom et sigle officiels : **Templo Árvore da Vida — 4ª Geração (T.A.V.)**.
- Slogan kimbanguiste **Bolingo · Mibéko · Misala** intégré aux valeurs (jamais comme lieu).
- Langues : **PT par défaut + FR / Kikongo / Lingala** en option, avec bandeau de choix à la
  première visite (choix mémorisé, lien `?lang=xx`, portugais confirmé par défaut).
- Section **Dons** ajoutée, moyens de paiement à renseigner manuellement plus tard.
- **Logo officiel** (Apocalipse 22:14), **cartaz officiel** (programme + contacts) et
  coordonnées réelles intégrés.
- Programme des cultes officiel : mar. Noite da Intercessão (toute la nuit), mer. 9h–12h
  Dia das Mamã Muilu, jeu. 9h–15h Consulta Profética, ven. 16h–18h Culto de Combate
  Espiritual, sam. ensaios/reunião/preparativos, dim. 9h–14h Culto de Louvor e Adoração.
- Admin : **CRUD complet** (membres, activités, rapports, annonces) + magasin démo local persistant.
- Contenus réécrits en portugais naturel (langue du public) et traduits en français.
- SEO : `<title>`, meta description, Open Graph, `lang` dynamique, favicon SVG.
- Bandeaux et messages d'état bilingues.

### Architecture
- Ancien `index.html` = page de test Supabase publique → remplacé par la vraie vitrine.
- `login.html` → fusionné dans `admin.html` (vue connexion + tableau de bord).
- Anciens `scripts.js` / `translations.js` orphelins → remplacés par :
  `config.js`, `i18n.js`, `utils.js`, `data.js` (repli), `supabase-client.js`,
  `site.js`, `admin.js`.
- `style.css` : refonte complète (palette vert/or/ivoire, Fraunces + Inter, responsive,
  accessibilité, reduced-motion) ; `login.html` ne pointe plus vers `Style.css` (404).
- SDK Supabase **embarqué** (`assets/vendor/supabase-2.120.1.js`), version épinglée.

### Sécurité
- Mot de passe `admin123` en dur supprimé → **Supabase Auth** (email + mot de passe).
- Session vérifiée à l'entrée de l'admin (plus de simple `sessionStorage.isLoggedIn`).
- **Échappement HTML systématique** (`Utils.escapeHtml`) de toutes les données dynamiques.
- Migration SQL **`supabase/migrations/001_init.sql`** : schéma + **RLS** (membres et rapports
  réservés aux authentifiés, annonces filtrées sur `publie = true`).
- Honeypot anti-spam sur le contact, endpoint Formspree configurable.
- Mode démonstration local clairement signalé quand Supabase est absent.

### Qualité / DX
- `package.json` avec `npm run dev`, `npm test`, `npm run check`.
- 11 tests (`node --test`) : i18n, échappement, identité, adresse, liens locaux, ordre des
  scripts, absence de mot de passe en dur.
- `.gitignore`, `.env.example`, `README.md` complet (vision, stack, structure, config,
  schéma DB, déploiement).
- Galerie et illustrations 100 % CSS/SVG (aucune dépendance externe de police ou d'icônes).

## 3. Reste à faire

- Faire valider les traductions kikongo et lingala par la communauté.
- Renseigner les moyens de dons (IBAN, Multicaixa…) dans `config.js` → `donations.methods`.
- Le nouveau projet Supabase actif `templo-arvore-da-vida-prod` (`zotmixjydzgksmnaxoet`)
  a remplacé l'ancien projet en pause : schéma `001_init.sql` + RLS déjà appliqués
  (7 départements, 6 activités). Compte administrateur `temploarvoredavida@gmail.com` créé
  dans Supabase Auth (inscriptions publiques désactivées) ; mot de passe modifiable depuis
  l'admin, onglet « Palavra-passe ».
- Ajouter une vraie galerie photos (Supabase Storage).
- Ajouter des tests E2E (Playwright) et une CI GitHub Actions.
- Choisir une licence.

---

## 4. Audit avant mise en ligne (guide « 20 prompts »)

**Date :** 30/12/2026 · **Site audité :** <https://templo-arvore-da-vida.vercel.app> ·
**Technologie :** site statique HTML/CSS/JS (aucun framework, aucun build) hébergé sur Vercel
(plan Hobby) + Supabase (base PostgreSQL, Auth, RLS) + Formspree (formulaire de contact).

Méthode : ce qui a pu être **vérifié** est indiqué comme tel ; ce qui exige un accès externe
ou une décision juridique est marqué **à confirmer**.

### 4.1 Synthèse des 20 vérifications

| # | Vérification | État | Action |
|---|---|---|---|
| 01 | Politique de confidentialité | ✅ **créée** | `privacidade.html` (bilingue pt/fr), reliée depuis le pied de page et le formulaire de contact. Voir §4.4 |
| 02 | Conditions générales | ⚠️ non requises en l'état | Site vitrine sans vente ni compte public → pas de CGV. Mention d'éditeur à ajouter dans la page légale. |
| 03 | Clés secrètes | ✅ | Seule la clé Supabase **publishable** est côté client (non secrète), RLS active sur les 5 tables. **Aucun secret dans le dépôt.** Un mot de passe provisoire a circulé dans la conversation → **à changer** (onglet Palavra-passe). |
| 04 | HTTPS / TLS | ✅ | Vercel sert tout en HTTPS. Ajout de `Strict-Transport-Security` (max-age 1 an) dans `vercel.json`. |
| 05 | Consentement cookies | ✅ aucun traceur | Aucun cookie ni analytics. Seul `localStorage.preferredLanguage` (préférence de langue, strictement fonctionnel). **Pas de bandeau requis** en l'état ; obligatoire si Google Analytics ou autre traceur est ajouté plus tard. |
| 06 | Titres / méta-descriptions | ✅ | `title` et `description` uniques et descriptifs sur `index.html`, `admin.html`, `404.html`. `canonical` ajouté. |
| 07 | Aperçu réseaux sociaux | ✅ corrigé | `og:image` était **relatif** (inutilisable par Facebook/WhatsApp) → passé en URL absolue + dimensions 1800×450 ; ajout `og:url`, `og:site_name`, `og:image:alt` et Twitter Card `summary_large_image`. |
| 08 | Favicon | ✅ | `assets/img/favicon-128.png` déclaré avec `sizes="128x128"` sur les 3 pages. |
| 09 | Sitemap / robots.txt | ✅ **créés** | `robots.txt` (indexation autorisée, `/admin.html` exclu, lien sitemap) et `sitemap.xml` (accueil + `?lang=fr`). ⚠️ `robots.txt` n'est **pas** une protection : l'admin reste protégé par Supabase Auth. |
| 10 | Textes alternatifs | ✅ | Logo : alt descriptif ; cartaz : alt descriptif ; favicon et marques : `alt=""` (décoratifs). |
| 11 | Images (poids / formats) | ⚠️ améliorable | Logo servi en **WebP** (49 Ko au lieu de 303 Ko) via `<picture>` ; `decoding="async"`, `loading="lazy"` sur le cartaz. **Reste :** `cartaz-oficial.jpg` = 181 Ko (raisonnable) ; le PNG de 303 Ko reste en repli. |
| 12 | Vitesse de chargement | ⚠️ mesure non effectuée | Poids JS total ≈ 290 Ko dont 220 Ko de SDK Supabase (nécessaire aux données). SDK mis en cache un an (`immutable`). Polices Google Fonts (2 familles, `display=swap`). **Non mesuré ici** : lancer Lighthouse / PageSpeed sur l'URL de production. |
| 13 | Contraste et lisibilité | ✅ corrigé | `--muted` (#6d7a73, 4,19:1 sur ivoire — sous le seuil AA) → **#5b6963** (5,38:1 sur ivoire, 4,89:1 sur sable, 5,76:1 sur blanc). Les autres couples sont conformes (voir tableau en 4.2). |
| 14 | Responsive | ✅ (à confirmer visuellement) | `viewport` présent sur les 3 pages ; grilles et menu burger avec media queries ; cibles tactiles 44 px ; pas de débordement horizontal structurel. **À tester sur un vrai téléphone.** |
| 15 | Page 404 | ✅ **créée** | `404.html` aux couleurs du site (design cohérent, liens de retour vers l'accueil et les sections, message bilingue pt/fr). Vercel sert automatiquement `404.html` avec un vrai **code HTTP 404**. |
| 16 | Liens cassés | ✅ | `npm run check` : tous les liens locaux sont valides (y compris `404.html`). Liens externes : uniquement `mailto:`, `tel:` et Google Fonts. |
| 17 | Formulaires / sécurité | ⚠️ partiel | Contact : champs requis, type `email`, honeypot anti-spam, envoi **Formspree** (validation côté serveur par le service). Admin : Supabase Auth, inscriptions publiques **désactivées**, RLS active. **Limite :** pas de limitation de fréquence côté site (Formspree en fournit une). **Limite :** validation `maxlength` absente sur les champs → à ajouter. |
| 18 | Anti-spam | ✅ partiel | Honeypot + filtrage Formspree. Le honeypot est **côté client** (contournable par un bot sophistiqué) mais la protection réelle est côté Formspree (captcha/quotas configurables dans leur tableau de bord). |
| 19 | Mesure d'audience | ✅ | Aucun outil d'analyse installé → aucune donnée collectée, aucun bandeau de consentement nécessaire. |
| 20 | Appel à l'action principal | ✅ | Un CTA principal clair sur la page d'accueil (« Descobrir a igreja ») + secondaire (« Ver actividades »). Contact et dons accessibles depuis la navigation. |

### 4.2 Contrastes mesurés (WCAG 2.1)

| Couple | Ratio | Niveau |
|---|---|---|
| `--ink` sur ivoire | 14,84:1 | AAA |
| `--ink-soft` sur ivoire | 6,80:1 | AA |
| `--muted` (#5b6963) sur ivoire | 5,38:1 | AA |
| `--muted` (#5b6963) sur sable | 4,89:1 | AA |
| Blanc sur `--green-800` | 12,57:1 | AAA |
| `--gold-500` sur `--green-800` | 6,52:1 | AA |
| `--error` sur `--error-bg` | 5,72:1 | AA |
| `--success` sur `--success-bg` | 5,77:1 | AA |

### 4.3 Points à faire valider ou à traiter par le responsable

- **Page légale (politique de confidentialité)** : à créer. Le site collecte le nom, l'email et
  le message du formulaire de contact (traités par Formspree puis transmis à la boîte
  `temploarvoredavida@gmail.com`), et utilise Supabase pour les données de l'église. Durée de
  conservation non fixée → à décider (suggestion : 12 mois pour les messages de contact).
  Aucun cookie, aucun traceur publicitaire.
- **Mentions d'éditeur** : nom de l'association/église, adresse, contact (déjà présents dans le
  pied de page et la section Contacto).
- **Mot de passe admin** : le mot de passe provisoire a été écrit dans la conversation →
  à changer depuis l'admin (« Palavra-passe »).
- **Mesure de performance** : lancer PageSpeed Insights / Lighthouse sur l'URL de production.
- **Test mobile réel** : vérifier l'affichage sur téléphone (Android, opérateurs angolais).
- **Polices** : si la connexion à Google Fonts est coupée, le site bascule sur les polices
  système (dégradation propre).

### 4.4 Politique de confidentialité — contenu retenu (30/12/2026)

Page `privacidade.html` (PT/FR), liée depuis le pied de page et sous le formulaire de contact.

| Élément | Valeur retenue |
|---|---|
| Responsable | Comunidade Templo Árvore da Vida (T.A.V.) — comunidade kimbanguista, Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda (communauté religieuse, pas une association civile → aucun numéro d'enregistrement à faire figurer) |
| Contact droits | temploarvoredavida@gmail.com · 931 089 204 · 921 227 093 · 948 226 809 · 945 125 149 |
| Données formulaire | nom, email, message, langue — **évaluées sous 7 jours** : messages sans valeur durable supprimés, les autres conservés tant qu'ils restent utiles (suppression possible à tout moment à la demande de l'auteur) |
| Membres | nom, département, email, téléphone — non publics, accès admin seulement ; supprimés quand la personne quitte la communauté |
| Journaux techniques | IP, date/heure, navigateur (Vercel) |
| Sous-traitants | Formspree (US), Google Gmail + Fonts (US), Supabase (UE/Irlande), Vercel (US) — transfert hors Angola signalé |
| Cookies / analytics | aucun |
| Droits | accès, rectification, suppression, retrait du consentement |

Statut du responsable : **communauté religieuse kimbanguiste** — il n'y a pas d'association civile
donc pas de numéro d'enregistrement à indiquer. Les durées de conservation sont fixées par la communauté
(7 jours d'évaluation pour les messages, appartenance pour les membres).

### 4.5 Programme des cultes — version officielle confirmée (30/12/2026)

L'affiche « programa semanal de culto » (bandeau bleu) est la **version actuelle et
officielle** ; la feuille blanche antérieure (vendredi 14h–18h « culto de libertação ») est
abandonnée. Le site (`config.js`), la table Supabase `activites` et l'affiche concordent :

| Jour | Horaire | Intitulé |
|---|---|---|
| Terça | Noite toda | Noite da Intercessão |
| Quarta | 09:00 – 12:00 | Dia das Mamã Muilu |
| Quinta | 09:00 – 15:00 | Consulta Profética |
| Sexta | 16:00 – 18:00 | Culto de Combate Espiritual |
| Sábado | A definir | Ensaios, reunião, preparativos |
| Domingo | 09:00 – 14:00 | Culto de Louvor e Adoração |

Téléphones (4) et email `temploarvoredavida@gmail.com` de l'affiche : identiques à `config.js`.

### 4.6 Nom du temple (pupitre) — ajouté à l'identité (30/12/2026)

Le pupitre de l'église et la banderole portent : **« Templo Papa Simão Kimbangu Kiangani —
Deus Espírito Santo de Angola · 4ª Geração »**. Ce nom n'apparaissait nulle part sur le site
(seuls « T.A.V. — 4ª Geração » et le nom du leader étaient présents). Ajouté dans
**Sobre nós → A nossa identidade** sous « Nome do templo / Nom du temple », dans les 4 langues,
sans changer le nom de la communauté (Templo Árvore da Vida — 4ª Geração).

### 4.7 Description officielle : « comunidade kimbanguista » (30/12/2026)

Décision du responsable : le nom reste **Templo Árvore da Vida — 4ª Geração (T.A.V.)** ; la
description retenue : **« comunidade kimbanguista »** (communauté kimbanguiste), formule simple et neutre.
Le T.A.V. partage la foi doctrinale du kimbanguisme, sous la direction spirituelle du Papa
Simão Kimbangu Kiangani. Aucune mention d'affiliation institutionnelle ni de « cellule officielle ».

Remplacé partout (PT/FR/KG/LN) : `config.js` (`confession`), `i18n.js` (meta, tagline, badge,
identité, histoire), `index.html`, `admin.html`, `404.html`, `privacidade.html`, `site.js`,
`README.md`. L'histoire rattache la communauté à la foi kimbanguiste sans revendiquer d'appartenance institutionnelle.

### 4.8 Design de mouvement (30/12/2026)

Le site était fonctionnel mais statique (2 animations seulement : spinner admin, menu mobile).
Ajout d'un module **`motion.js`** + styles dédiés :

- **Révélation au défilement** (`IntersectionObserver`) des cartes, titres de section,
  horaires, annonces, départements, galerie, identité, panneaux admin — cascade par groupes.
- **Héro** : entrée en cascade du texte, flottement doux du logo, halo animé, carte interactive.
- **Navigation** : en-tête qui se compacte et s'omble au défilement, soulignement animé des liens.
- **Interactions** : élévation des cartes au survol, zoom doux des visuels de galerie,
  pulsation du point d'annonce, boutons à retour élastique.
- **Repères de lecture** : barre de progression en haut, bouton « retour en haut ».
- **Transitions de page** : `@view-transition` (navigateurs compatibles, enhancement).
- **Accessibilité** : tout est neutralisé si `prefers-reduced-motion: reduce` ; si JS est
  absent ou `IntersectionObserver` indisponible, aucun état caché n'est appliqué
  (l'état initial n'existe que sous `html.js-motion`).
- Script chargé sur `index.html`, `admin.html` et `privacidade.html` (dernier script, non bloquant).

### 4.9 Ce qui a été repris des annexes « Beata Anuarite » (30/12/2026)

Les 20 fichiers fournis décrivent un site de **paroisse catholique** (Beata Anuarite) avec
boutique en ligne, panier, paiement, compte membre, jeu et prise de rendez-vous. Ce sont
des idées d'interface utiles ; le **contenu catholique, la boutique, le paiement et les jeux
n'ont pas été repris** (ils ne correspondent ni à la communauté ni au cadre du site).

Repris, adapté à la charte vert/or et aux 4 langues :

1. **Thème clair / sombre** mémorisé (`localStorage`) — `theme.js` chargé dans le `<head>` de
   `index.html`, `admin.html`, `privacidade.html`, `404.html` pour éviter tout flash ; bouton
   accessible (`aria-pressed`, libellé 4 langues) monté par `[data-theme-mount]` ; variables
   de couleur surchargées sous `html[data-theme="dark"]`.
2. **Annonces lisibles en entier** : le texte de chaque annonce est affiché (avant : titre
   et date seulement), replié à 3 éléments avec un bouton « Voir plus / Voir moins » en 4 langues.

Écarté volontairement : panier, boutique, encomandes, paiement, espace membre avec mot de
passe, jeux, carrousel automatique, carrousel d'avis, newsletter (le site a déjà un
formulaire de contact et une politique de confidentialité sans cookie).
Pistes possibles plus tard, sur demande : page « événements » (agenda), page « groupes »,
« lecture du jour », recherche dans le site.

### 4.10 Agenda des événements, groupes et inscriptions (30/12/2026)

Deux nouvelles pages publiques, inspirées des annexes « Beata Anuarite » mais adaptées à la
communauté (aucune boutique, aucun paiement, aucun compte membre) :

- **`evenements.html`** — agenda de la communauté : événements à venir et déjà passés,
  cartes avec date, heure et lieu, bouton « Inscrever-me », formulaire d'inscription en fenêtre.
- **`groupes.html`** — présentation des groupes (chorale, jeunesse, mamans, action sociale…),
  bouton « Quero fazer parte », formulaire d'inscription.
- Les deux pages sont en **4 langues** (PT/FR/KG/LN), liées depuis l'accueil
  (sections Activités, Départements et pied de page) et ajoutées au `sitemap.xml`.

Côté données (Supabase, migration `supabase/migrations/002_evenements_groupes.sql`) :
`evenements`, `groupes` (lecture publique si `publie = true`, écriture admin) et `inscriptions`
(le visiteur peut déposer une demande, jamais la relire ; l'administration les consulte).

Administration : deux nouvelles rubriques **Eventos** et **Grupos** (ajout / modification /
suppression) et une rubrique **Inscrições** en lecture seule.

Confidentialité : la politique (`privacidade.html`, 4 langues) mentionne les inscriptions
(données : nom, email, téléphone, message ; finalité : organiser et répondre ; conservation :
le temps de l'activité + 30 jours).

Note : en mode démonstration (sans Supabase), un seul événement et un seul groupe d'exemple
sont affichés, marqués « Exemplo » — rien d'officiel n'est inventé.

### 4.11 Icônes Bootstrap Icons + page « Pedidos » (30/12/2026)

- **Bootstrap Icons v1.13.2** (licence MIT) copié en local dans
  `assets/vendor/bootstrap-icons/` (CSS + woff2 + woff + licence) — aucun CDN.
  Les glyphes Unicode de l'administration (▦ ◷ ☺ ▤ ◉ …) et le bouton thème sont
  remplacés par de vraies icônes (`bi-speedometer2`, `bi-calendar-week`, `bi-people`,
  `bi-megaphone`, `bi-key`, `bi-sun` / `bi-moon-stars`…).
- **`pedidos.html` — page « Pedidos » (Demandes)**, inspirée de la page « Sacramentos »
  des annexes mais transposée à la communauté (aucun sacrement, aucun paiement) :
  demande de prière, visite, conseil spirituel, action sociale / aide, autre sujet.
  Formulaire (nom, email, téléphone, message, honeypot), enregistré dans `inscriptions`
  avec `type = 'demande'` ; visible dans l'administration (rubrique *Inscrições*).
- Traductions 4 langues (PT/FR/KG/LN), liens depuis l'accueil (Contact + pied de page),
  le pied de page des pages Événements/Groupes et le `sitemap.xml`.
- Politique de confidentialité (4 langues) : mention des demandes.
- Base : migration `002` mise à jour (`'demande'`) + `003_inscriptions_demandes.sql`.

Pistes non retenues des annexes : sacrements (propres à l'Église catholique), boutique,
paiement, compte membre, jeux, lecteur de leçons.

## 4.12 — v22 : lecture du CCTP (cahier des charges) et mise en conformité

Le CCTP fourni par la Direction (9 pages, 16 sections, 47 lignes de grille §14) a été lu en
entier et comparé au site. La **grille de conformité remplie** (statut + commentaire + estimation
en jours pour chaque exigence) est dans **`AUDIT-CCTP.md`**.

Livré dans cette passe (P1 du CCTP) :
- **`visiter.html`** (4 langues) — « Préparer ma visite » : adresse, carte, horaires depuis la
  base, bloc « À quoi s'attendre » (durée, langues, enfants, tenue), formulaire de première visite
  avec case de consentement + honeypot. Répond à ACC-02, ACC-04, PUB-03, FOR-02.
- **`protection.html`** (4 langues) — « Protection des enfants et personnes vulnérables » :
  principes + procédure de signalement. Texte **à valider par la Direction**. Répond à PUB-08.
- **Accueil** : menu ramené à 7 entrées (ACC-01), bouton principal « Preparar a minha visita »
  (ACC-02), section « Próximos eventos » alimentée par la base (ACC-05), pied de page complet
  avec adresse, e-mail, 4 téléphones, protection et confidentialité (ACC-07),
  **données structurées `application/ld+json` « Church »** (SEO-01).
- **Consentement explicite** (case non pré-cochée, obligatoire) sur `pedidos.html`, `visiter.html`
  et les fenêtres d'inscription événements/groupes. Répond à FOR-01/SEC-02.
- **Administration des demandes** : statuts `nouveau / en_cours / traite / archive`, filtre par
  statut, **export CSV**, suppression. Répond à ADM-04 (partiel : assignation à venir).
- `sitemap.xml`, `scripts/check-links.mjs`, `README.md`, tests (45 au total) mis à jour.

Points **non inventés** (attente Direction, §15) : numéro WhatsApp officiel (ACC-03),
liste des responsables (PUB-02), contenus des ministères (PUB-04), décisions dons/enseignements/lingala,
validation juridique (loi Lei n.º 22/11).

## 4.13 — v23 : « contenu du site » modifiable depuis l'administration

But : **plus rien n'est bloqué dans le code**. L'administration dispose d'un onglet
**« Conteúdo do site »** qui permet de modifier, ajouter ou corriger sans toucher au
code : tous les textes par langue (accueil, à propos, activités, annonces, événements,
groupes, visite, protection, demandes, dons, contact, pied de page, consentement,
inscriptions, politique de confidentialité), les coordonnées (adresse, 4 téléphones,
email, WhatsApp), l'identité (nom officiel, sigle, nom du temple, confession,leader,
lema, versículo), le programme hebdomadaire, les moyens de dons et les listes
(valeurs, identité, galerie, principes).

- `supabase/migrations/004_contenu_site.sql` + migration appliquée en base :
  `contenu_site (cle, langue, valeur)` et `reglages (cle, valeur jsonb)` avec RLS
  (lecture publique, écriture pour les utilisateurs connectés).
- `content.js` : au chargement, lit la base et applique les valeurs par-dessus celles
  de `i18n.js` / `config.js` (le site s'affiche toujours même sans base).
- `admin-content.js` + bouton `data-page="contenu"` dans `admin.html` : onglets par
  langue (PT / FR / KG / LN), recherche texte, champs texte et listes, « Guardar ».
- Le WhatsApp officiel, une fois renseigné dans l'onglet, s'affiche en lien
  `wa.me` sur `visiter.html` et dans le pied de page.
- Tests : 46 verts.
