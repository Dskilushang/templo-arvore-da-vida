# Templo Árvore da Vida

**Templo Árvore da Vida — 4ª Geração (T.A.V.)**
**Comunidade kimbanguista — Calemba 2, junto à PEP · Kilamba Kiaxi · Luanda · Angola**
*Lema : Bolingo · Mibéko · Misala · Versículo : Apocalipse 22:14*

**Contactos :** 931 089 204 · 921 227 093 · 948 226 809 · 945 125 149 · temploarvoredavida@gmail.com

Site officiel (vitrine publique) et espace d'administration du Templo Árvore da Vida,
communauté kimbanguiste en Angola, sous la direction spirituelle du
Papa Simão Kimbangu Kiangani.

Site en ligne : <https://templo-arvore-da-vida.vercel.app> *(domaine recommandé, sans accent)*

---

## Vision du projet

Donner à la communauté une **identité numérique claire, digne et professionnelle**, et
un outil de gestion simple au service de la vie de l'église :

1. **Vitrine publique multilingue** — présenter l'église, ses valeurs, son histoire, ses
   horaires de cultes, ses départements, ses annonces, ses dons et ses moyens de contact,
   avec une expérience soignée sur mobile comme sur ordinateur.
2. **Espace d'administration protégé (CRUD complet)** — créer, modifier et supprimer les
   membres, les activités, les rapports et les annonces stockés dans Supabase, via une
   authentification Supabase Auth.
3. **Dons et offrandes** — section dédiée (les moyens de paiement — IBAN, Multicaixa —
   seront renseignés manuellement dans `config.js` après la finalisation du site).
4. **Médias** — galerie évolutive (emplacements illustrés, prêts pour Supabase Storage).

**Langues :** le **portugais** est la langue de référence du site (web, APK, etc.). À la première
visite, un bandeau invite le visiteur à **choisir sa langue** (PT par défaut, FR, Kikongo, Lingala) ;
son choix est mémorisé, et un lien `?lang=fr` (ou `kg`, `ln`) permet de partager une version
précise. Les traductions kikongo et lingala sont des premières versions à valider par la communauté.
Pendant la construction du site, la version française sert de langue de travail.

---

## Langue de travail

Le site est construit en **français** (langue de travail de l'équipe), mais **livré en portugais
par défaut**. Les autres langues sont des options activées par le visiteur (voir « Langues »).

## Stack technique

| Élément | Choix |
|---|---|
| Front-end | HTML5, CSS3 moderne (variables, grid, responsive), JavaScript vanilla (aucun build obligatoire) |
| Données | Supabase (PostgreSQL + REST), SDK `@supabase/supabase-js` 2.120.1 **embarqué** dans `assets/vendor/` |
| Authentification admin | Supabase Auth (email + mot de passe) |
| Formulaire de contact | Formspree (endpoint configurable) |
| Hébergement | Vercel (site statique) |
| Tests | `node --test` (tests unitaires + tests de fumée) |
| Polices | Google Fonts : Fraunces (titres) + Inter (texte) |

---

## Structure du dépôt

```
.
├── index.html              # Site vitrine public (4 langues)
├── evenements.html         # Agenda des événements + formulaire d'inscription
├── groupes.html            # Groupes de la communauté + formulaire d'inscription
├── pedidos.html            # Demandes (prière, visite, conseil, action sociale)
├── visiter.html            # Préparer ma visite (horaires, carte, à quoi s'attendre, 1ʳᵉ visite)
├── protection.html         # Protection des enfants et personnes vulnérables
├── admin.html              # Espace d'administration (login + dashboard)
├── privacidade.html        # Politique de confidentialité (4 langues)
├── style.css               # Feuille de styles unique (palette vert / or / ivoire)
├── config.js               # Configuration centrale (église, sigle, dons, Supabase, Formspree)
├── i18n.js                 # Dictionnaire pt / fr / kikongo / lingala + t() + setLanguage()
├── utils.js                # escapeHtml(), dayLabel(), formatDate(), helpers DOM
├── data.js                 # Données de repli/démo (si Supabase indisponible)
├── supabase-client.js      # Client Supabase + DataService (select/count/insert/update/remove, repli local)
├── theme.js                # Bascule thème clair / sombre (choix mémorisé)
├── motion.js               # Animations sobres (révélations, progression, retour en haut)
├── site.js                 # Logique de la vitrine
├── admin.js                # Logique de l'administration (auth, dashboard, CRUD)
├── admin-content.js        # Onglet « Contenu do site » : textes, coordonnées, horaires, dons
├── content.js              # Charge le contenu modifié dans Supabase et l'applique au site
├── assets/
│   ├── img/
│   │   ├── logo-templo-arvore-da-vida.png / .webp   # logotype officiel
│   │   ├── cartaz-oficial.jpg                        # cartaz officiel (programme + contacts)
│   │   └── favicon-128.png
│   └── vendor/
│       ├── supabase-2.120.1.js
│       └── bootstrap-icons/          # icônes Bootstrap Icons v1.13.2 (MIT, en local)
├── supabase/migrations/
│   ├── 001_init.sql        # Schéma des tables + politiques RLS + seed
│   ├── 002_evenements_groupes.sql  # evenements, groupes, inscriptions + RLS
│   └── 003_inscriptions_demandes.sql  # type 'demande' pour les demandes
├── tests/                  # Tests unitaires et de fumée
├── AUDIT-CCTP.md           # Grille de conformité au cahier des charges (statuts + estimations)
├── scripts/check-links.mjs # Vérification des liens locaux
├── .env.example            # Modèle de configuration locale (config.local.js)
└── package.json
```

---

## Démarrage local

```bash
# Prérequis : Node.js ≥ 18
npm run dev      # sert le site sur http://localhost:4173
npm test         # lance les tests (unitaires + fumée)
npm run check    # vérifie que tous les fichiers locaux référencés existent
```

> Un serveur local est nécessaire (ouverture directe via `file://` non supportée à cause
> du chargement des scripts et des appels réseau).

### Mode démonstration (sans Supabase)

Si Supabase n'est pas configuré ou n'est pas joignable, le site bascule automatiquement
sur les **données de repli** de `data.js`. La vitrine reste présentable et l'espace admin
s'ouvre avec un compte de démonstration local :

- **Email :** `temploarvoredavida@gmail.com`
- **Mot de passe :** `demo1234`

Un bandeau « Modo demonstração » indique clairement ce fonctionnement. Ce mode est destiné
au développement/présentation, **pas à la production**.

---

## Configuration

Toute la configuration est centralisée dans `config.js` (`window.APP_CONFIG`). Pour la
surcharger sans modifier le dépôt, créez un fichier **`config.local.js`** (ignoré par Git)
inspiré de `.env.example` :

```js
window.APP_CONFIG = {
  church: {
    phone: '+244 9XX XXX XXX',
    email: 'temploarvoredavida@gmail.com'
  },
  supabase: { url: 'https://VOTRE-PROJET.supabase.co', anonKey: 'sb_publishable_...' },
  contactForm: { endpoint: 'https://formspree.io/f/VOTRE-ID' }
};
```

> ⚠️ La clé Supabase « publishable » n'est **pas** un secret : elle est visible côté client.
> La protection des données repose sur les **politiques RLS** (voir ci-dessous).

---

## Base de données Supabase

**Projet actif :** `templo-arvore-da-vida-prod` — réf. `zotmixjydzgksmnaxoet`, région `eu-west-1`
(`https://zotmixjydzgksmnaxoet.supabase.co`). La migration `supabase/migrations/001_init.sql`
(tables, index, politiques RLS, données de départ) **y est déjà appliquée** : 7 départements
et 6 activités sont en place. Le compte administrateur `temploarvoredavida@gmail.com` existe
(inscriptions publiques désactivées) ; son mot de passe temporaire est communiqué séparément et
se change directement dans l'admin, onglet **Palavra-passe**.

> L'ancien projet `fticplakkqyyyahnbqng` est en pause (inactif) et n'est plus utilisé.

| Table | Colonnes | Lecture publique | Écriture |
|---|---|---|---|
| `departements` | `nom`, `description`, `created_at` | ✅ | authentifiés |
| `activites` | `jour` (`MON..SUN`), `heure`, `titre`, `lieu` | ✅ | authentifiés |
| `annonces` | `titre`, `contenu`, `publie`, `created_at` | ✅ (`publie = true`) | authentifiés |
| `membres` | `nom`, `departement`, `email`, `telephone`, `actif` | 🔒 authentifiés | authentifiés |
| `rapports` | `nom`, `departement`, `fichier_url`, `statut` | 🔒 authentifiés | authentifiés |

### Compte administrateur

- **Email :** `temploarvoredavida@gmail.com` (utilisateur créé dans Supabase Auth ; aucune
  inscription publique — `disable_signup = true`).
- **Mot de passe :** temporaire, communiqué hors du dépôt. Pour le changer : se connecter à
  `admin.html` puis **Palavra-passe** (le mot de passe actuel est redemandé).
- Pour créer un autre compte : Supabase (projet `zotmixjydzgksmnaxoet`) →
  **Authentication → Users → Add user** (cochez « Auto Confirm User »).

---

## Tests

```bash
npm test
```

- `tests/i18n.test.mjs` : résolution des clés pt/fr/kg/ln, changement de langue, échappement
  HTML, traduction des jours.
- `tests/content.test.mjs` : identité correcte (« Árvore », pas « rvore »), sigle T.A.V. — Q.G.,
  adresse Calemba 2 / PEP, 4 langues proposées, section Dons, existence des fichiers
  référencés, ordre de chargement des scripts, absence de mot de passe en dur, nom du
  leader « Papa Simon Kimbangu Kiangani », slogan Bolingo/Mibéko/Misala.
- `tests/dataservice.test.mjs` : mode démo (sans Supabase), CRUD insert/update/remove, compteurs, tri.

---

## Déploiement (Vercel)

1. Importer le dépôt dans Vercel (framework : *Other*, aucune commande de build requise).
2. Vérifier que `config.js` pointe vers le bon projet Supabase (ou ajouter `config.local.js`
   si vous préférez surcharger — dans ce cas, veillez à l'inclure dans le déploiement).
3. Utiliser un domaine **sans accent** : `templo-arvore-da-vida.vercel.app`.
4. Vérifier que la migration SQL a bien été appliquée et que RLS est actif.

---

## Sécurité — points importants

- **Aucun mot de passe en dur** : l'authentification passe par Supabase Auth.
- **RLS activée** sur toutes les tables ; les membres et rapports ne sont lisibles que par
  les utilisateurs connectés.
- **Échappement systématique** des données dynamiques (`Utils.escapeHtml`) avant toute
  interpolation HTML — protection contre les injections XSS.
- **Honeypot** anti-spam sur le formulaire de contact.
- Le SDK Supabase est **embarqué** (pas de CDN non maîtrisé), version épinglée.

---

## Feuille de route

- [x] Identité corrigée (« Árvore »), sigle T.A.V. — 4ª Geração, adresse Calemba 2 / PEP
- [x] Logo officiel, cartaz officiel, coordonnées et programme des cultes réels intégrés
- [x] Langues : PT par défaut + FR / Kikongo / Lingala en option
- [x] Vitrine publique responsive et accessible + espace admin protégé
- [x] CRUD admin complet (membres, activités, rapports, annonces) avec mode démo persistant
- [x] Section Dons et offrandes configurable
- [x] Sécurité : Supabase Auth, RLS, échappement XSS, honeypot
- [x] Tests unitaires et de fumée, script de vérification des liens
- [ ] Faire valider les traductions kikongo et lingala par la communauté
- [ ] Renseigner les moyens de dons (IBAN, Multicaixa…) dans `config.js` → `donations.methods` (actuellement vide, à faire manuellement après finitions)
- [ ] Ajouter une vraie galerie photos (Supabase Storage)
- [ ] Ajouter des tests E2E (Playwright) et une CI GitHub Actions
- [ ] Ajouter une licence (MIT ou autre)

---

## Licence

À définir par la communauté. En attendant, tous droits réservés au Templo Árvore da Vida.
