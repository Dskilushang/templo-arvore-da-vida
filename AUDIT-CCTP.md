# Audit du site « Templo Árvore da Vida » au regard du CCTP (cahier des charges)

> Date : 18 décembre 2026 · Périmètre : site public + administration + espace privé
> Méthode : chaque exigence du CCTP (§14, grille de conformité) est comparée à ce qui existe réellement dans le dépôt.
> Statuts utilisés : **Fait** · **Partiel** · **À corriger** · **À faire**. Estimation en jours ouvrés (1 j = ~6 h).

---

## 1. Résumé pour la Direction

Le site actuel (**https://templo-arvore-da-vida.vercel.app**) couvre déjà une bonne partie du CCTP :
il existe, il est en ligne, il est en 4 langues (PT / FR / KG / LN), il a un formulaire de demandes,
un espace d'administration et une politique de confidentialité.

Ce qui manque relève de trois familles :

1. **Des pages et parcours à créer** : « Préparer ma visite », « Protection des enfants »,
   fiche Direction, pages par ministère, enseignements.
2. **Un espace privé par rôles** (le gros chantier) : connexion avec 2FA, 7 rôles,
   bibliothèque de formation, plannings.
3. **Des décisions et informations qui viennent de la Direction** (§15 du CCTP) :
   WhatsApp officiel, horaires confirmés, responsables, ministères, dons, validation juridique.

Total estimé pour atteindre la conformité P1 : **≈ 22 jours** (hors contenus à fournir par la Direction).
Total P2 : **≈ 10 jours**. P3 (domaine `.ao`, dons, mode sombre) : **≈ 3 jours** + frais.

---

## 2. Grille de conformité remplie (section 14 du CCTP)

### Accueil

| ID | Exigence | Prio | Statut | Commentaire / estimation |
|---|---|---|---|---|
| ACC-01 | En-tête, menu court, sélecteur de langue | P1 | **Fait** | Menu ramené à 7 entrées, sélecteur visible en haut. 0 j |
| ACC-02 | Bienvenue + bouton « Préparer ma visite » | P1 | **Fait** | Bouton principal du héros vers `visiter.html`. 0 j |
| ACC-03 | Horaires, adresse, carte, WhatsApp visibles | P1 | **Partiel** | Horaires + adresse + carte + téléphones en texte : faits. **WhatsApp : en attente du numéro officiel** (non inventé). 0,25 j après réception |
| ACC-04 | Bloc « À quoi s'attendre » | P1 | **Fait** | Bloc 4 points (durée, langues, enfants, tenue) sur `visiter.html`. 0 j |
| ACC-05 | Événements à venir automatiques | P1 | **Fait** | Section « Próximos eventos » sur l'accueil, 3 prochains depuis la base. 0 j |
| ACC-06 | Bloc « Prochaines étapes » | P2 | **À faire** | Bloc 3 étapes (venir → écrire → servir). 0,5 j |
| ACC-07 | Pied de page complet | P1 | **Fait** | Adresse, e-mail, 4 téléphones, pages, protection, confidentialité, année. 0 j |

### Pages publiques

| ID | Exigence | Prio | Statut | Commentaire / estimation |
|---|---|---|---|---|
| PUB-01 | Page À propos / Foi et vision | P1 | **Partiel** | Section « Sobre nós » sur l'accueil ; pas de page dédiée « Foi e visão ». 1 j |
| PUB-02 | Page Direction | P2 | **À faire** | Page avec noms et rôles ; **liste à fournir par la Direction**. 1 j + contenus |
| PUB-03 | Page Préparer ma visite | P1 | **Fait** | `visiter.html` : adresse, carte, horaires, à quoi s'attendre, formulaire de 1ʳᵉ visite. 0 j |
| PUB-04 | Pages Ministères (liste + détail) | P1 | **Partiel** | Liste par départements sur l'accueil ; pas de page par ministère (Protocole, Interprétation, Intercession). 2 j |
| PUB-05 | Événements : liste, fiche, archives | P1 | **Partiel** | Liste + filtres + inscription (P1 fait) ; fiche individuelle et archives à ajouter. 1,5 j |
| PUB-06 | Groupes : liste, fiche, inscription | P1 | **Partiel** | Liste + inscription (P1 fait) ; fiche groupe à ajouter. 1 j |
| PUB-07 | Enseignements audio/vidéo | P2 | **À faire** | Section + lecteurs ; contenu à fournir par la Direction. 2,5 j |
| PUB-08 | Page Protection des enfants | P1 | **Fait** | `protection.html` créée (principes + signalement) ; texte **à valider par la Direction**. 0 j |

### Formulaires

| ID | Exigence | Prio | Statut | Commentaire / estimation |
|---|---|---|---|---|
| FOR-01 | Formulaire prière (consentement, privé) | P1 | **Partiel** | Formulaire de demandes (`pedidos.html`) avec case de consentement non pré-cochée. **Champ « privée / partageable » et alerte « urgence » à ajouter** (colonne base + libellé). 1 j |
| FOR-02 | Formulaire visite | P1 | **Fait** | Formulaire de première visite sur `visiter.html` (nom, contact, date, message, consentement, anti-spam). 0 j |
| FOR-03 | Formulaire « Je veux servir » | P2 | **À faire** | Variante du formulaire existant (type = « servir »). 0,5 j |
| FOR-04 | Contact avec anti-spam | P1 | **Fait** | Formulaire de contact + honeypot + Formspree. 0 j |

### Espace privé

| ID | Exigence | Prio | Statut | Commentaire / estimation |
|---|---|---|---|---|
| PRI-01 | Connexion, rôles, double vérification | P1 | **Partiel** | Connexion e-mail + mot de passe OK ; **pas de 2FA, ni rôles fins, ni journal d'actions, ni déconnexion auto, ni limitation des tentatives**. 4 j |
| PRI-02 | Bibliothèque de formation (3 manuels PDF) | P1 | **À faire** | Stockage privé + accès par département ; PDF à fournir (Protocole 12 ch., Interprétation 10 ch., Intercession 3 thèmes). 1,5 j |
| PRI-03 | Plannings et confirmations | P2 | **À faire** | Table `plannings` + confirmation des serviteurs. 2 j |
| PRI-04 | Fiches d'évaluation et d'engagement | P2 | **À faire** | Modèles à créer + accès responsable. 1,5 j |
| PRI-05 | Accès restreint à l'équipe Intercession | P1 | **À faire** | Dépend de PRI-01 (rôles) : les prières privées visibles seulement par le rôle autorisé. 1 j |

### Administration

| ID | Exigence | Prio | Statut | Commentaire / estimation |
|---|---|---|---|---|
| ADM-01 | Édition des contenus sans code | P1 | **Fait** | Onglets Activités, Annonces, Événements, Groupes, Membres, Rapports. 0 j |
| ADM-02 | Gestion des événements et groupes | P1 | **Fait** | CRUD complet + publication. 0 j |
| ADM-04 | Gestion des demandes (statuts, assignation) | P1 | **Partiel** | **Statuts (nouveau / en cours / traité / archivé), filtre et export CSV : faits.** Assignation à une personne en charge à ajouter (colonne + sélecteur). 0,5 j |
| ADM-05 | Gestion des utilisateurs | P1 | **À faire** | Créer les comptes et attribuer les rôles depuis l'administration. 2 j |
| ADM-10 | Sauvegarde et restauration testées | P1 | **À faire** | Export SQL / sauvegarde Supabase + procédure écrite + test de restauration. 1 j |

### Langues

| ID | Exigence | Prio | Statut | Commentaire / estimation |
|---|---|---|---|---|
| LAN-01 | Portugais complet | P1 | **Fait** | Langue par défaut du site. 0 j |
| LAN-02 | Français complet | P1 | **Fait** | `?lang=fr`, choix mémorisé. 0 j |
| LAN-03 | Lingala pages essentielles | P2 | **Partiel** | 4 langues présentes (PT/FR/KG/LN) ; **textes kg/ln à faire relire par des locuteurs** (à ne pas publier sans relecture). 1 j |

### Sécurité et légal

| ID | Exigence | Prio | Statut | Commentaire / estimation |
|---|---|---|---|---|
| SEC-01 | HTTPS, journaux, limitation des tentatives | P1 | **Partiel** | HTTPS fourni par Vercel ; **limitation des tentatives et journal d'actions à faire (dans PRI-01)**. 1 j |
| SEC-02 | Politique de confidentialité PT/FR/LN | P1 | **Partiel** | `privacidade.html` existe en 4 langues ; **référence à la loi angolaise Lei n.º 22/11 et procédure de violation à confirmer juridiquement**. 0,5 j |
| SEC-03 | Mentions légales et cookies | P1 | **À faire** | Page « Mentions légales » + bandeau cookies (si mesure d'audience) ; aucun cookie publicitaire aujourd'hui. 1 j |

### Design et performance

| ID | Exigence | Prio | Statut | Commentaire / estimation |
|---|---|---|---|---|
| DES-01 | Mobile d'abord, contrastes, accessibilité | P1 | **Fait** | Mise en page mobile, contrastes vert/or, textes ≥ 16 px, boutons ≥ 44 px. **À vérifier avec un audit d'accessibilité outillé.** 0,5 j |
| DES-02 | Performance 4G, images optimisées | P1 | **Partiel** | Images en WebP/lazy-load à généraliser ; mesure Lighthouse mobile à faire (objectif ≥ 85). 1 j |
| SEO-01 | Titres, descriptions, sitemap, Google Business | P2 | **Partiel** | Titles/descriptions, sitemap et données structurées « Church » faits ; **fiche Google Business à créer (compte Direction)**. 0,5 j + contenus |
| TEC-01 | Redirection des anciennes adresses | P1 | **Fait** | Les adresses `.html` actuelles restent valides (aucune rupture de lien). 0 j |
| TEC-02 | Domaine propre (.ao) | P3 | **À faire** | Achat + configuration DNS + certificat. 1 j + frais d'enregistrement |

---

## 3. Ce qui a été livré dans cette passe (v22)

- `visiter.html` : page « Préparer ma visite » (4 langues) — adresse, carte, horaires depuis la base,
  bloc « à quoi s'attendre », formulaire de première visite avec consentement et anti-spam.
- `protection.html` : page « Protection des enfants et personnes vulnérables » (4 langues).
- Accueil : menu à 7 entrées, bouton « Préparer ma visite », section « Próximos eventos » automatique,
  pied de page complet (adresse, e-mail, téléphones, protection, confidentialité), **données structurées « Church »**.
- Formulaires : **case de consentement obligatoire, non pré-cochée** sur `pedidos.html`, `visiter.html`
  et les inscriptions événements/groupes.
- Administration : **statuts des demandes** (nouveau / en cours / traité / archivé), **filtre par statut**
  et **export CSV** ; suppression d'une demande.
- `sitemap.xml`, tests de liens et suite de tests mis à jour.

---

## 4. Ce que la Direction doit fournir (§15 du CCTP)

Rien de ce qui suit n'est inventé par le site ; sans ces éléments, les lignes correspondantes restent « Partiel » :

1. Numéro WhatsApp officiel de la communauté.
2. Horaires définitifs de tous les cultes et réunions (semaine et samedi).
3. Adresse précise et plan d'accès (point de repère autour de Calemba 2 / PEP).
4. Liste des ministères et groupes, avec responsables et contacts.
5. Liste et rôles des responsables (Direction, pasteurs, responsables de département).
6. Textes : présentation, histoire, vision, doctrine.
7. Logo officiel, photos autorisées, couleurs validées.
8. Désignation du **responsable de protection**, de l'**équipe de lecture des prières**
   et de l'**administrateur du site**.
9. Décisions : dons (moyens de paiement), enseignements en ligne (audio/vidéo), lingala.
10. Validation juridique de la politique de confidentialité (loi Lei n.º 22/11) et des mentions légales.
11. Les 3 manuels de formation au format PDF (Protocole, Interprétation, Intercession).

---

## 5. Risques et réserves

| Risque | Impact | Parade |
|---|---|---|
| WhatsApp non fourni | ACC-03 reste Partiel | Emplacement prêt ; 15 min pour l'activer dès réception du numéro |
| Textes kg/ln non relus | Qualité linguistique | Ne pas publier avant relecture par des locuteurs |
| 2FA et rôles non faits | PRI-01 / PRI-05 / SEC-01 | Priorité n° 1 après validation du chiffrage (≈ 5 j) |
| Données personnelles (prières, rapports) | Confidentialité | Rôles + accès restreint + journal d'actions ; jamais de données réelles dans le dépôt public GitHub |
| Pas de navigateur réel en test | Bugs visuels possibles | Vérification manuelle sur téléphone + Lighthouse |
| Contenus manquants | Pages vides | Ne jamais publier de contenu inventé ; afficher « à confirmer » |

---

## 6. Pyramide de lecture

- **P1 pour le lancement public** : pages « Préparer ma visite » et « Protection » (faites),
  consentement (fait), statuts et export des demandes (faits), puis espace privé avec rôles et 2FA (≈ 5 j),
  bibliothèque de formation (≈ 1,5 j), gestion des utilisateurs (≈ 2 j), sauvegarde (≈ 1 j),
  mentions légales (≈ 1 j), page ministères (≈ 2 j).
- **P2** : « Prochaines étapes », page Direction, fiche événement/groupe, enseignements,
  plannings, fiches d'évaluation, « Je veux servir », Google Business, relecture lingala.
- **P3** : domaine `.ao`, dons, mode sombre (déjà livré).

**Total estimé** : P1 ≈ 22 j · P2 ≈ 10 j · P3 ≈ 3 j + frais.
