// content.js — « contenu du site » modifiable depuis l'administration.
//
// Principe : les textes par défaut restent dans i18n.js / config.js (le site
// doit s'afficher même sans base de données). Toute modification faite dans
// l'administration est enregistrée dans Supabase (tables `contenu_site` et
// `reglages`) puis appliquée par-dessus au chargement du site.
//
//   window.SiteContent.load()        -> charge et applique (async, une fois)
//   window.SiteContent.apply()       -> applique immédiatement (déjà chargé)
//   window.SiteContent.keyFor(attr)  -> convertit data-i18n="about.title" en clé
//   window.SiteContent.textKey(lang, value) -> clé stable d'une phrase de config
//
// Aucune donnée personnelle n'est stockée ici : uniquement des textes publics.

(function () {
  'use strict';

  var EDITABLE_ATTRS = ['data-i18n', 'data-insc', 'data-i18n-placeholder', 'data-i18n-title', 'data-i18n-aria-label'];
  var CACHE_KEY = 'templo_site_content';
  var state = { loaded: false, rows: [], settings: {} };

  function cfg() { return window.APP_CONFIG || {}; }
  function church() { return cfg().church || {}; }

  /* ---------- Clés ---------- */
  function normalizeKey(key) { return String(key || '').trim(); }

  // data-i18n="about.title" -> "about.title" (les clés de l'interface)
  // un texte écrit dans config.js (horaires, adresse…) -> "val.<slug>"
  function slugify(value) {
    return String(value || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60);
  }

  function textKey(lang, value) {
    return lang + '.val.' + slugify(value);
  }

  function keyFor(attrValue) {
    return normalizeKey(attrValue);
  }

  /* ---------- Lecture Supabase / démo ---------- */
  async function fetchAll() {
    var DS = window.DataService;
    if (!DS) return { texts: [], settings: [], fallback: true };
    var tRes = await DS.select('contenu_site');
    var sRes = await DS.select('reglages');
    return {
      texts: tRes.error ? [] : (tRes.data || []),
      settings: sRes.error ? [] : (sRes.data || []),
      fallback: !!(tRes.fallback || sRes.fallback)
    };
  }

  async function load() {
    var data = await fetchAll();
    state.rows = data.texts;
    state.settings = {};
    data.settings.forEach(function (row) {
      if (row && row.cle) state.settings[row.cle] = row.valeur;
    });
    state.loaded = true;
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ rows: state.rows, settings: state.settings })); } catch (e) {}
    apply();
    return state;
  }

  function hydrateFromCache() {
    if (state.loaded) return;
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      state.rows = parsed.rows || [];
      state.settings = parsed.settings || {};
      state.loaded = true;
    } catch (e) { /* pas de cache : on reste sur les textes par défaut */ }
  }

  /* ---------- Dictionnaire des textes surchargés (langue -> clé -> valeur) ---------- */
  function overrides() {
    var map = {};
    (state.rows || []).forEach(function (row) {
      if (!row || !row.cle) return;
      var lang = row.langue || 'pt';
      map[lang] = map[lang] || {};
      map[lang][row.cle] = row.valeur;
    });
    return map;
  }

  function apply() {
    hydrateFromCache();
    var map = overrides();
    window.SITE_TEXT_OVERRIDES = map;
    // appliquer au dictionnaire courant : les tableaux (valeurs, galerie…) en profitent aussi
    if (typeof translations !== 'undefined') {
      Object.keys(map).forEach(function (lang) {
        if (translations[lang]) translations[lang] = Object.assign({}, translations[lang], map[lang]);
      });
    }

    // 1) Textes data-i18n (toute l'interface et les contenus statiques)
    EDITABLE_ATTRS.forEach(function (attr) {
      document.querySelectorAll('[' + attr + ']').forEach(function (el) {
        var key = keyFor(el.getAttribute(attr));
        if (!key) return;
        var val = map[currentLang] && map[currentLang][key];
        if (val === undefined && map.pt) val = map.pt[key];
        if (typeof val !== 'string' || val === '') return;
        if (attr === 'data-i18n') el.textContent = val;
        else if (attr === 'data-insc') el.textContent = val;
        else if (attr === 'data-i18n-placeholder') el.setAttribute('placeholder', val);
        else if (attr === 'data-i18n-title') el.setAttribute('title', val);
        else if (attr === 'data-i18n-aria-label') el.setAttribute('aria-label', val);
      });
    });

    // 1 bis) Politique de confidentialité : les clés « legal.* » surchargent CONTENT
    if (typeof CONTENT !== 'undefined' && window.LEGAL_REFRESH) window.LEGAL_REFRESH();

    // 2) Coordonnées et identité (réglages) — écrasent config.js s'ils existent
    var prayers = state.settings || {};
    if (prayers.church && typeof prayers.church === 'object') {
      Object.keys(prayers.church).forEach(function (k) {
        if (prayers.church[k] !== undefined && prayers.church[k] !== null && prayers.church[k] !== '') {
          church()[k] = prayers.church[k];
        }
      });
    }
    if (prayers.siteName && typeof prayers.siteName === 'string') {
      cfg().siteName = prayers.siteName;
    }
    if (Array.isArray(prayers.schedule) && prayers.schedule.length) {
      cfg().schedule = prayers.schedule;
    }
    if (prayers.donations && typeof prayers.donations === 'object') {
      cfg().donations = Object.assign({}, cfg().donations || {}, prayers.donations);
    }
  }

  /* ---------- Écriture (administration) ---------- */
  async function saveText(cle, langue, valeur) {
    var DS = window.DataService;
    var existing = (state.rows || []).filter(function (r) { return r.cle === cle && r.langue === langue; })[0];
    if (existing && existing.id) {
      var up = await DS.update('contenu_site', existing.id, { valeur: valeur, updated_at: new Date().toISOString() });
      if (up.error) return up;
      existing.valeur = valeur;
      return { data: existing, error: null };
    }
    var ins = await DS.insert('contenu_site', { cle: cle, langue: langue, valeur: valeur, updated_at: new Date().toISOString() });
    if (ins.error) return ins;
    if (ins.data) state.rows.push(ins.data);
    return ins;
  }

  async function saveSetting(cle, valeur) {
    var DS = window.DataService;
    if (!state.settingsList) {
      var all = await DS.select('reglages');
      state.settingsList = all.error ? [] : (all.data || []);
    }
    var existing = (state.settingsList || []).filter(function (r) { return r.cle === cle; })[0];
    if (existing && existing.id) {
      var up = await DS.update('reglages', existing.id, { valeur: valeur, updated_at: new Date().toISOString() });
      if (up.error) return up;
      return { data: up.data, error: null };
    }
    var ins = await DS.insert('reglages', { cle: cle, valeur: valeur, updated_at: new Date().toISOString() });
    if (ins.error) return ins;
    if (ins.data) (state.settingsList = state.settingsList || []).push(ins.data);
    return ins;
  }

  window.SiteContent = {
    state: state,
    load: load,
    apply: apply,
    keyFor: keyFor,
    textKey: textKey,
    slugify: slugify,
    saveText: saveText,
    saveSetting: saveSetting,
    overrides: overrides
  };
})();
