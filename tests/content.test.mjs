// Tests de fumée : cohérence du dépôt, identité, liens locaux.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(resolve(root, f), 'utf8');

test('l\'identité est correcte : Árvore (pas rvore)', () => {
  const index = read('index.html');
  assert.match(index, /Árvore/);
  assert.doesNotMatch(index, /Templo[\s-]rvore/i);
  assert.match(read('config.js'), /Templo Árvore da Vida/);
});

test('le nom et le sigle officiels sont présents (4ª Geração)', () => {
  const cfg = read('config.js');
  assert.match(cfg, /sigle: 'T\.A\.V\.'/);
  assert.match(cfg, /generation: '4ª Geração'/);
  assert.match(cfg, /fullName: 'Templo Árvore da Vida — 4ª Geração \(T\.A\.V\.\)'/);
  assert.match(read('index.html'), /T\.A\.V\. — 4ª Geração/);
  assert.match(read('i18n.js'), /T\.A\.V\. — 4ª Geração/);
});

test('le verset Apocalipse 22:14 et le logo officiel sont intégrés', () => {
  assert.match(read('config.js'), /verse: 'Apocalipse 22:14'/);
  assert.match(read('index.html'), /logo-templo-arvore-da-vida/);
  assert.match(read('index.html'), /cartaz-oficial/);
  for (const asset of ['assets/img/logo-templo-arvore-da-vida.png', 'assets/img/logo-templo-arvore-da-vida.webp',
    'assets/img/cartaz-oficial.jpg', 'assets/img/favicon-128.png']) {
    assert.ok(existsSync(resolve(root, asset)), `asset manquant: ${asset}`);
  }
});

test('les coordonnées officielles sont renseignées', () => {
  const cfg = read('config.js');
  assert.match(cfg, /temploarvoredavida@gmail\.com/);
  assert.match(cfg, /931 089 204/);
  assert.match(cfg, /921 227 093/);
  assert.match(cfg, /948 226 809/);
  assert.match(cfg, /945 125 149/);
  // plus de placeholders
  assert.doesNotMatch(cfg, /999 999 999/);
  assert.doesNotMatch(cfg, /contacto@temploarvoredavida\.ao/);
  assert.doesNotMatch(read('index.html'), /999 999 999/);
});

test('le programme officiel des cultes est configuré', () => {
  const cfg = read('config.js');
  assert.match(cfg, /Noite da Intercessão/);
  assert.match(cfg, /Dia das Mamã Muilu/);
  assert.match(cfg, /Consulta Profética/);
  assert.match(cfg, /Culto de Combate Espiritual/);
  assert.match(cfg, /Culto de Louvor e Adoração/);
});

test('les moyens de dons sont vides (à renseigner manuellement plus tard)', () => {
  const cfg = read('config.js');
  assert.match(cfg, /methods: \[\]/);
});

test('l\'adresse indique Calemba 2 et la PEP', () => {
  const cfg = read('config.js');
  assert.match(cfg, /Calemba 2/);
  assert.match(cfg, /PEP/);
});

test('les 4 langues (PT, FR, KG, LN) sont proposées dans les pages', () => {
  for (const page of ['index.html', 'admin.html']) {
    const html = read(page);
    for (const lang of ['pt', 'fr', 'kg', 'ln']) {
      assert.match(html, new RegExp(`data-lang="${lang}"`), `${page}: bouton ${lang} manquant`);
    }
  }
});

test('la section Dons existe avec les méthodes configurables', () => {
  const html = read('index.html');
  assert.match(html, /id="donations"/);
  assert.match(html, /id="donations-list"/);
  const cfg = read('config.js');
  assert.match(cfg, /donations:/);
  assert.match(cfg, /methods:/);
});

test('tous les fichiers locaux référencés par les pages existent', () => {
  for (const page of ['index.html', 'admin.html']) {
    const html = read(page);
    const refs = [...html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)].map((m) => m[1]);
    for (const ref of refs) {
      if (/^(https?:|mailto:|tel:)/.test(ref)) continue;
      assert.ok(existsSync(resolve(root, ref)), `${page}: fichier introuvable -> ${ref}`);
    }
  }
});

test('les pages chargent les scripts dans le bon ordre', () => {
  const html = read('index.html');
  const order = ['config.js', 'i18n.js', 'utils.js', 'data.js', 'supabase-client.js', 'site.js', 'motion.js'];
  let last = -1;
  for (const script of order) {
    const pos = html.indexOf(script);
    assert.ok(pos > last, `script ${script} présent et ordonné`);
    last = pos;
  }
});

test('les pages définissent lang + meta description', () => {
  for (const page of ['index.html', 'admin.html']) {
    const html = read(page);
    assert.match(html, /<html lang="pt" data-lang="pt">/);
    assert.match(html, /name="description"/);
  }
});

test('aucun mot de passe en dur ne reste dans les pages', () => {
  for (const file of readdirSync(root).filter((f) => f.endsWith('.html') || f.endsWith('.js'))) {
    const content = read(file);
    assert.doesNotMatch(content, /ADMIN_PASSWORD|admin123/, `${file} ne doit pas contenir de mot de passe en dur`);
  }
});

test('le nom du leader est bien « Papa Simão Kimbangu Kiangani » (jamais « Pape »)', () => {
  for (const file of ['config.js', 'i18n.js', 'README.md', 'index.html', 'admin.html']) {
    const content = read(file);
    assert.doesNotMatch(content, /\bPape\s/, `${file} ne doit pas utiliser « Pape »`);
  }
  assert.match(read('config.js'), /Papa Simão Kimbangu Kiangani/);
});

test('le site démarre en portugais et propose un choix de langue explicite', () => {
  const html = read('index.html');
  assert.match(html, /id="lang-picker"/);
  assert.match(html, /data-pick="pt"/);
  assert.match(html, /data-pick="fr"/);
  assert.match(html, /data-pick="kg"/);
  assert.match(html, /data-pick="ln"/);
  assert.match(read('config.js'), /defaultLanguage: 'pt'/);
  assert.match(read('i18n.js'), /function resolveInitialLang/);
});

test('« Bolingo » n\'est jamais présenté comme un lieu : c\'est le slogan kimbanguiste', () => {
  for (const file of ['config.js', 'i18n.js', 'index.html', 'admin.html']) {
    assert.doesNotMatch(read(file), /Angola, Bolingo/i, `${file}`);
  }
  const i18n = read('i18n.js');
  assert.match(i18n, /Bolingo — Amor/);
  assert.match(i18n, /Mibéko — Mandamentos/);
  assert.match(i18n, /Misala — Obras/);
});

test('robots.txt et sitemap.xml sont présents et cohérents', () => {
  const robots = read('robots.txt');
  assert.match(robots, /Disallow: \/admin\.html/);
  assert.match(robots, /Sitemap: https:\/\/templo-arvore-da-vida\.vercel\.app\/sitemap\.xml/);
  const sitemap = read('sitemap.xml');
  assert.match(sitemap, /<loc>https:\/\/templo-arvore-da-vida\.vercel\.app\/<\/loc>/);
  assert.doesNotMatch(sitemap, /admin\.html/, 'le sitemap ne doit pas inclure la zone privée');
});

test('balises de partage Open Graph et Twitter absolues', () => {
  const html = read('index.html');
  assert.match(html, /property="og:image" content="https:\/\/templo-arvore-da-vida\.vercel\.app\/assets\/img\/cartaz-oficial\.jpg"/);
  assert.match(html, /property="og:url" content="https:\/\/templo-arvore-da-vida\.vercel\.app\/"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /rel="canonical"/);
});

test('page 404 personnalisée présente et liée au design', () => {
  const html = read('404.html');
  assert.match(html, /Página não encontrada/);
  assert.match(html, /name="robots" content="noindex, follow"/);
  assert.match(html, /href="\/"|href="\/#contact"/);
  assert.match(html, /style\.css/);
});

test('contraste : les couleurs de texte respectent AA', () => {
  // --muted (texte secondaire) doit rester >= 4.5:1 sur ivoire, sable et blanc.
  const hex = (h) => { h = h.replace('#',''); return [0,2,4].map(i => parseInt(h.slice(i,i+2),16)/255); };
  const lum = (h) => hex(h).map(c => c <= 0.03928 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4))
    .reduce((s,c,i) => s + [0.2126,0.7152,0.0722][i]*c, 0);
  const ratio = (a,b) => { const [hi,lo] = [lum(a),lum(b)].sort((x,y)=>y-x); return (hi+0.05)/(lo+0.05); };
  const css = read('style.css');
  const muted = /--muted:\s*(#[0-9a-fA-F]{6})/.exec(css)[1];
  const inkSoft = /--ink-soft:\s*(#[0-9a-fA-F]{6})/.exec(css)[1];
  for (const bg of ['#faf7f0', '#f1ece0', '#ffffff']) {
    assert.ok(ratio(muted, bg) >= 4.5, `--muted ${muted} sur ${bg} : contraste insuffisant`);
    assert.ok(ratio(inkSoft, bg) >= 4.5, `--ink-soft ${inkSoft} sur ${bg} : contraste insuffisant`);
  }
});

test('page Politique de Privacidade présente, bilingue, liée depuis le site', () => {
  const html = read('privacidade.html');
  assert.match(html, /id="legal-title"/);
  assert.match(html, /data-legal-lang="pt"/);
  assert.match(html, /data-legal-lang="fr"/);
  assert.match(html, /data-legal-lang="kg"/);
  assert.match(html, /data-legal-lang="ln"/);
  assert.match(html, /src="i18n.js"/);
  assert.doesNotMatch(html, /admin123/);
  const idx = read('index.html');
  assert.match(idx, /href="privacidade\.html"/, 'lien vers la politique de confidentialité attendu');
});

test('nom du temple (pupitre) présent dans l\'identité, 4 langues', () => {
  const i18n = read('i18n.js');
  assert.match(i18n, /Templo Papa Simão Kimbangu Kiangani — Deus Espírito Santo de Angola/);
  assert.equal((i18n.match(/Templo Papa Simão Kimbangu Kiangani — Deus Espírito Santo de Angola/g) || []).length, 4,
    'le nom du temple doit figurer dans les 4 langues');
});

test('description officielle : communauté kimbanguiste (sans « Igreja Kimbanguista » ni « afiliada »)', () => {
  assert.match(read('config.js'), /confession: 'Comunidade kimbanguista'/);
  assert.doesNotMatch(read('config.js'), /Igreja Kimbanguista/);
  assert.doesNotMatch(read('config.js'), /afiliada/);
  assert.match(read('index.html'), /Comunidade Kimbanguista/);
  const i18n = read('i18n.js');
  assert.match(i18n, /Comunidade kimbanguista/);
  assert.match(i18n, /Communauté kimbanguiste/);
  assert.doesNotMatch(i18n, /afiliada/);
  // le nom de la communauté reste inchangé
  assert.match(read('config.js'), /name: 'Templo Árvore da Vida'/);
  assert.match(read('config.js'), /fullName: 'Templo Árvore da Vida — 4ª Geração \(T\.A\.V\.\)'/);
});

test('thème clair / sombre : bascule mémorisée, bouton accessible, sans flash', () => {
  assert.ok(existsSync(resolve(root, 'theme.js')), 'theme.js présent');
  const js = read('theme.js');
  assert.match(js, /localStorage/);
  assert.match(js, /data-theme/);
  assert.match(js, /aria-pressed/);
  for (const page of ['index.html', 'admin.html', 'privacidade.html', '404.html']) {
    const html = read(page);
    assert.match(html, /<script src="theme\.js"><\/script>/, `${page} charge theme.js`);
    // chargé dans le head, avant la feuille de styles → pas de flash
    assert.ok(html.indexOf('theme.js') < html.indexOf('style.css'), `${page} : theme.js avant style.css`);
  }
  assert.match(read('index.html'), /data-theme-mount/);
  const css = read('style.css');
  assert.match(css, /html\[data-theme="dark"\] \{/);
  assert.match(css, /\.theme-toggle \{/);
});

test('annonces : texte affiché, replié à 3 avec bouton « voir plus »', () => {
  const js = read('site.js');
  assert.match(js, /ANNOUNCEMENT_LIMIT = 3/);
  assert.match(js, /announcements-more/);
  assert.match(js, /a\.contenu/);
  const i18n = read('i18n.js');
  assert.match(i18n, /showMore:/);
  assert.match(i18n, /showLess:/);
  assert.match(read('style.css'), /\.announcement-text \{/);
});

test('pages Événements et Groupes : 4 langues, scripts, liens, inscription', () => {
  for (const page of ['evenements.html', 'groupes.html']) {
    const html = read(page);
    assert.match(html, /<html lang="pt" data-lang="pt">/);
    assert.match(html, /name="description"/);
    assert.match(html, /<script src="theme\.js"><\/script>/);
    for (const lang of ['pt', 'fr', 'kg', 'ln']) {
      assert.match(html, new RegExp(`data-lang="${lang}"`), `${page}: bouton ${lang} manquant`);
    }
    for (const script of ['config.js', 'i18n.js', 'utils.js', 'data.js', 'supabase-client.js', 'site.js', 'motion.js']) {
      assert.match(html, new RegExp(`<script src="${script.replace('.', '\\.')}"><\/script>`), `${page}: ${script}`);
    }
    assert.match(html, /id="inscription-overlay"/);
    assert.match(html, /id="inscriptionForm"/);
    assert.match(html, /name="_gotcha"/, 'honeypot anti-spam');
  }
  assert.match(read('evenements.html'), /id="events-list"/);
  assert.match(read('groupes.html'), /id="groups-list"/);
  // liens depuis l'accueil et le sitemap
  const idx = read('index.html');
  assert.match(idx, /href="evenements\.html"/);
  assert.match(idx, /href="groupes\.html"/);
  assert.match(read('sitemap.xml'), /evenements\.html/);
  assert.match(read('sitemap.xml'), /groupes\.html/);
});

test('navigation et i18n : événements, groupes, inscriptions dans les 4 langues', () => {
  const i18n = read('i18n.js');
  for (const key of ['events: {', 'groups: {', 'inscription: {', 'subscriptionsTitle:']) {
    assert.ok(i18n.includes(key), `clé manquante: ${key}`);
  }
  assert.ok((i18n.match(/formTitleEvent:/g) || []).length === 4, 'formTitleEvent dans 4 langues');
  // le 4 langues ont chacune leur bloc events/groups/inscription
  for (const lang of ['pt', 'fr', 'kg', 'ln']) {
    assert.ok(i18n.includes(lang + ': {'), `bloc langue ${lang}`);
  }
});

test('admin : rubriques événements, groupes et inscriptions', () => {
  const adminHtml = read('admin.html');
  for (const page of ['evenements', 'groupes', 'inscriptions']) {
    assert.match(adminHtml, new RegExp(`data-page="${page}"`), `onglet ${page}`);
  }
  const adminJs = read('admin.js');
  assert.match(adminJs, /evenements: \{/);
  assert.match(adminJs, /groupes: \{/);
  assert.match(adminJs, /renderSubscriptions/);
  assert.match(read('supabase-client.js'), /insertPublic/);
  assert.match(read('site.js'), /insertPublic/);
  assert.match(adminJs, /SUBSCRIPTIONS/);
});

test('backend : migration 002 (evenements, groupes, inscriptions + RLS)', () => {
  const sql = read('supabase/migrations/002_evenements_groupes.sql');
  for (const t of ['evenements', 'groupes', 'inscriptions']) {
    assert.match(sql, new RegExp(`create table if not exists public\\.${t}`), `table ${t}`);
    assert.match(sql, new RegExp(`alter table public\\.${t} enable row level security`), `rls ${t}`);
  }
  assert.match(sql, /insertion_publique_inscriptions/);
  assert.match(sql, /lecture_admin_inscriptions/);
});

test('icônes : Bootstrap Icons copié en local (woff2 + licence) et utilisé sans CDN', () => {
  assert.ok(existsSync(resolve(root, 'assets/vendor/bootstrap-icons/bootstrap-icons.min.css')), 'CSS Bootstrap Icons');
  assert.ok(existsSync(resolve(root, 'assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff2')), 'woff2');
  assert.ok(existsSync(resolve(root, 'assets/vendor/bootstrap-icons/LICENSE')), 'licence MIT');
  const css = read('assets/vendor/bootstrap-icons/bootstrap-icons.min.css');
  assert.match(css, /font-family:bootstrap-icons/);
  assert.match(css, /icons\.getbootstrap\.com/);
  for (const page of ['index.html', 'admin.html', 'privacidade.html', '404.html', 'evenements.html', 'groupes.html', 'pedidos.html']) {
    assert.match(read(page), /assets\/vendor\/bootstrap-icons\/bootstrap-icons\.min\.css/, `${page} charge les icônes`);
  }
  // aucun lien CDN vers les icônes
  for (const page of ['index.html', 'admin.html', 'evenements.html', 'groupes.html', 'pedidos.html']) {
    assert.doesNotMatch(read(page), /cdn\.jsdelivr\.net|unpkg\.com/, `${page} ne doit pas dépendre d'un CDN`);
  }
  assert.match(read('admin.html'), /class="bi bi-speedometer2"/);
  assert.match(read('theme.js'), /bi-sun/);
});

test('page Pedidos : formulaire de demande (4 langues), reliée au site et à l\'administration', () => {
  const html = read('pedidos.html');
  assert.match(html, /id="requestForm"/);
  assert.match(html, /id="request-type"/);
  assert.match(html, /name="_gotcha"/);
  assert.match(html, /data-i18n="requests.title"/);
  assert.match(read('index.html'), /href="pedidos\.html"/);
  assert.match(read('evenements.html'), /href="pedidos\.html"/);
  assert.match(read('groupes.html'), /href="pedidos\.html"/);
  assert.match(read('sitemap.xml'), /pedidos\.html/);
  const i18n = read('i18n.js');
  assert.equal((i18n.match(/seePage:/g) || []).length, 4, 'seePage dans les 4 langues');
  const js = read('site.js');
  assert.match(js, /renderRequestsPage/);
  assert.match(js, /type: 'demande'/);
  const adminJs = read('admin.js');
  assert.match(adminJs, /admin\.typeRequest/);
  assert.match(read('supabase/migrations/002_evenements_groupes.sql'), /'demande'/);
  assert.ok(existsSync(resolve(root, 'supabase/migrations/003_inscriptions_demandes.sql')));
});

test('design de mouvement : motion.js + styles, respect de prefers-reduced-motion', () => {
  assert.ok(existsSync(resolve(root, 'motion.js')), 'motion.js présent');
  for (const page of ['index.html', 'admin.html', 'privacidade.html']) {
    assert.match(read(page), /<script src="motion\.js"><\/script>/, `${page} charge motion.js`);
  }
  const js = read('motion.js');
  assert.match(js, /IntersectionObserver/);
  const css = read('style.css');
  assert.match(css, /html\.js-motion \.reveal/);
  assert.match(css, /@keyframes rise-in/);
  assert.match(css, /@keyframes float-soft/);
  assert.match(css, /prefers-reduced-motion/);
  // l'état caché n'est appliqué que sous html.js-motion (dégradation sans JS)
  assert.doesNotMatch(css, /^\.reveal\s*\{/m);
});

test('CCTP v22 : pages Visitar et Proteção (4 langues), accueil et consentement', () => {
  const visit = read('visiter.html');
  const prot = read('protection.html');
  const idx = read('index.html');
  const i18n = read('i18n.js');

  // Pages présentes et reliées
  assert.match(visit, /id="visit-schedule"/);
  assert.match(visit, /id="visitForm"/);
  assert.match(visit, /id="visit-expect"/);
  assert.match(visit, /name="consent"/);
  assert.match(prot, /id="protection-list"/);
  assert.match(prot, /data-i18n="protection\.title"/);
  assert.match(visit, /href="protection\.html"/);

  // Accueil : menu court (7 entrées), bouton visite, événements, pied complet
  const nav = idx.slice(idx.indexOf('<ul>'), idx.indexOf('</ul>'));
  const links = nav.match(/<li><a /g) || [];
  assert.ok(links.length <= 7, 'menu principal : 7 entrées maximum, trouvé ' + links.length);
  assert.match(idx, /href="visiter\.html" data-i18n="visit\.cta"/);
  assert.match(idx, /id="home-events"/);
  assert.match(idx, /id="footer-phones"/);
  assert.match(idx, /type="application\/ld\+json"/);
  assert.match(idx, /"@type": "Church"/);

  // 4 langues pour les nouveaux blocs
  for (const lang of ['pt', 'fr', 'kg', 'ln']) {
    assert.ok(i18n.includes(lang + ": {"), 'bloc langue manquant : ' + lang);
  }
  assert.match(i18n, /protection:\s*\{/);
  assert.match(i18n, /consent:\s*\{/);
  assert.ok((i18n.match(/formSend:/g) || []).length === 4, 'visit.* dans les 4 langues');

  // Consentement obligatoire dans les formulaires
  assert.match(read('pedidos.html'), /name="consent"/);
  assert.match(read('evenements.html'), /name="consent"/);
  assert.match(read('groupes.html'), /name="consent"/);
  assert.match(read('site.js'), /consent\.required/);

  // Admin : statuts + export CSV
  const admin = read('admin.js');
  assert.match(admin, /status-select/);
  assert.match(admin, /exportSubscriptionsCsv/);
  assert.match(admin, /'en_cours'/);
  assert.match(admin, /'traite'/);
  assert.match(admin, /'archive'/);

  // Sitemap + audit
  assert.match(read('sitemap.xml'), /visiter\.html/);
  assert.match(read('sitemap.xml'), /protection\.html/);
  assert.match(read('AUDIT-CCTP.md'), /Grille de conformité/);
});

test('contenu du site modifiable depuis l\'administration (sans code)', () => {
  const content = read('content.js');
  const adminContent = read('admin-content.js');
  const adminHtml = read('admin.html');
  const adminJs = read('admin.js');
  const i18n = read('i18n.js');
  const site = read('site.js');

  // Module de contenu : lecture Supabase + application par-dessus les valeurs par défaut
  assert.match(content, /SiteContent/);
  assert.match(content, /contenu_site/);
  assert.match(content, /reglages/);
  assert.match(content, /SITE_TEXT_OVERRIDES/);

  // t() utilise les textes modifiés
  assert.match(i18n, /SITE_TEXT_OVERRIDES/);

  // Onglet d'administration
  assert.match(adminHtml, /data-page="contenu"/);
  assert.match(adminHtml, /admin-content\.js/);
  assert.match(adminJs, /page === 'contenu'/);
  assert.match(adminContent, /Conteúdo do site/);
  assert.match(adminContent, /cf-save/);
  assert.match(adminContent, /saveText/);
  assert.match(adminContent, /settingField\('fullName'/);

  // Identité et coordonnées modifiables (plus seulement dans config.js)
  assert.match(adminContent, /settingField\('whatsapp'/);
  assert.match(adminContent, /cf-schedule/);
  assert.match(adminContent, /cf-donations/);
  assert.match(adminContent, /cf-phones/);

  // WhatsApp réel quand renseigné
  assert.match(site, /wa\.me/);
  assert.match(read('visiter.html'), /id="visit-whatsapp"/);

  // Chaque page publique charge content.js et rafraîchit
  for (const page of ['index.html', 'evenements.html', 'groupes.html', 'pedidos.html', 'visiter.html', 'protection.html', 'privacidade.html']) {
    const html = read(page);
    assert.match(html, /src="content\.js"/, 'content.js attendu sur ' + page);
  }

  // Migration 004 présente + tables créées
  assert.match(read('supabase/migrations/004_contenu_site.sql'), /contenu_site/);
  assert.match(read('supabase/migrations/004_contenu_site.sql'), /reglages/);
});
