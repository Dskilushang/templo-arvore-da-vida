// admin-content.js — onglet « Conteúdo do site » de l'administration.
//
// Permet de modifier, sans code, tous les textes du site (par langue), ainsi
// que les coordonnées, l'identité, le programme hebdomadaire et les dons.
// Les valeurs sont enregistrées dans Supabase (tables `contenu_site` et
// `reglages`) et appliquées immédiatement sur le site public.

(function () {
  'use strict';

  var LS = function () { return window.SiteContent; };
  var LANGS = ['pt', 'fr', 'kg', 'ln'];
  var LANG_LABEL = { pt: 'Português', fr: 'Français', kg: 'Kikongo', ln: 'Lingala' };

  // Sections de textes modifiables : clé racine de i18n + libellé lisible.
  var SECTIONS = [
    { key: 'brand', label: 'Identidade (marca)' },
    { key: 'nav', label: 'Menu e navegação' },
    { key: 'picker', label: 'Escolha da língua' },
    { key: 'hero', label: 'Abertura (hero)' },
    { key: 'about', label: 'Sobre nós' },
    { key: 'activities', label: 'Actividades e horários' },
    { key: 'announcements', label: 'Anúncios' },
    { key: 'events', label: 'Eventos' },
    { key: 'groups', label: 'Grupos' },
    { key: 'visit', label: 'Preparar a minha visita' },
    { key: 'protection', label: 'Proteção das crianças' },
    { key: 'requests', label: 'Pedidos' },
    { key: 'departments', label: 'Departamentos' },
    { key: 'gallery', label: 'Galeria' },
    { key: 'donations', label: 'Dons' },
    { key: 'contact', label: 'Contacto' },
    { key: 'footer', label: 'Rodapé' },
    { key: 'consent', label: 'Consentimento' },
    { key: 'inscription', label: 'Inscrições' }
  ];

  var state = { lang: 'pt', section: 'brand', search: '', working: {} };

  function esc(v) {
    if (v === null || v === undefined) return '';
    if (typeof v === 'object') return Utils.escapeHtml(JSON.stringify(v));
    return Utils.escapeHtml(String(v));
  }
  function dict() { return translations[state.lang] || translations.pt; }
  function baseDict() { return translations.pt; }

  /* ---------- Lecture des valeurs par défaut / surcharges ---------- */
  function overrideValue(key) {
    var ov = window.SITE_TEXT_OVERRIDES || {};
    if (ov[state.lang] && ov[state.lang][key] !== undefined) return ov[state.lang][key];
    return undefined;
  }

  function setWorking(key, value) {
    state.working[state.lang + '|' + key] = value;
  }

  function getValue(key) {
    var wk = state.lang + '|' + key;
    if (Object.prototype.hasOwnProperty.call(state.working, wk)) return state.working[wk];
    var ov = overrideValue(key);
    if (ov !== undefined) {
      if (typeof ov === 'string' && (ov.charAt(0) === '[' || ov.charAt(0) === '{')) {
        try { return JSON.parse(ov); } catch (e) { return ov; }
      }
      return ov;
    }
    var parts = key.split('.');
    var node = dict();
    for (var i = 0; i < parts.length && node; i++) node = node[parts[i]];
    return node;
  }

  function flatten(node, prefix, out) {
    out = out || [];
    if (node && typeof node === 'object' && !Array.isArray(node)) {
      Object.keys(node).forEach(function (k) {
        if (k === 'langNames' || k === 'days') return; // non modifiable ici
        flatten(node[k], prefix ? prefix + '.' + k : k, out);
      });
    } else {
      out.push({ key: prefix, value: node });
    }
    return out;
  }

  function entriesFor(sectionKey) {
    var all = flatten(baseDict()[sectionKey], sectionKey);
    return all.filter(function (e) {
      if (!state.search) return true;
      var needle = state.search.toLowerCase();
      return (e.key + ' ' + JSON.stringify(e.value)).toLowerCase().indexOf(needle) !== -1;
    });
  }

  /* ---------- Rendu d'un champ (texte, liste simple, liste de couples) ---------- */
  function fieldHtml(entry) {
    var key = entry.key;
    var val = getValue(key);
    var id = 'cf-' + LS().slugify(key);
    if (Array.isArray(val)) {
      if (val.length && typeof val[0] === 'object') {
        var cols = Object.keys(val[0]);
        return '<div class="cf-field" data-key="' + esc(key) + '" data-type="array-objects">' +
          '<label>' + esc(key) + '</label>' +
          '<div class="cf-list">' + val.map(function (item, idx) {
            return '<div class="cf-item">' + cols.map(function (col) {
              return '<input type="text" data-col="' + esc(col) + '" data-idx="' + idx + '" value="' + esc(item[col]) + '" placeholder="' + esc(col) + '">';
            }).join('') + '<button type="button" class="btn-mini btn-mini-danger cf-remove" data-idx="' + idx + '">×</button></div>';
          }).join('') +
          '<button type="button" class="btn-mini cf-add" data-cols="' + esc(cols.join(',')) + '">+ linha</button></div></div>';
      }
      return '<div class="cf-field" data-key="' + esc(key) + '" data-type="array-strings">' +
        '<label>' + esc(key) + '</label>' +
        '<div class="cf-list">' + val.map(function (item, idx) {
          return '<div class="cf-item"><input type="text" data-idx="' + idx + '" value="' + esc(item) + '"><button type="button" class="btn-mini btn-mini-danger cf-remove" data-idx="' + idx + '">×</button></div>';
        }).join('') +
        '<button type="button" class="btn-mini cf-add" data-cols="">+ linha</button></div></div>';
    }
    var text = val === undefined || val === null ? '' : String(val);
    if (text.length > 90) {
      return '<div class="cf-field" data-key="' + esc(key) + '" data-type="string"><label for="' + esc(id) + '">' + esc(key) + '</label>' +
        '<textarea id="' + esc(id) + '" rows="3">' + esc(text) + '</textarea></div>';
    }
    return '<div class="cf-field" data-key="' + esc(key) + '" data-type="string"><label for="' + esc(id) + '">' + esc(key) + '</label>' +
      '<input id="' + esc(id) + '" type="text" value="' + esc(text) + '"></div>';
  }

  /* ---------- Réglages (coordonnées, identité, programme, dons) ---------- */
  function settingsHtml() {
    var cfg = window.APP_CONFIG || {};
    var ch = cfg.church || {};
    var settings = (LS().state && LS().state.settings) || {};
    var sCh = settings.church || {};
    var chVal = function (k, def) { return sCh[k] !== undefined ? sCh[k] : (ch[k] || def || ''); };
    var phones = chVal('phones', '');
    var phonesText = Array.isArray(phones) ? phones.join(', ') : phones;
    var schedule = (LS().state && LS().state.settings && LS().state.settings.schedule) || cfg.schedule || [];
    var scheduleText = (schedule || []).map(function (a) {
      return [a.jour || '', a.heure || '', a.titre || ''].join(' | ');
    }).join('\n');
    var donations = Object.assign({}, cfg.donations || {}, settings.donations || {});
    var methodsText = (donations.methods || []).map(function (m) {
      return typeof m === 'string' ? m : [m.label || '', m.detail || m.value || '', m.extra || ''].join(' | ');
    }).join('\n');

    return '<section class="panel">' +
      '<h2 class="panel-title">Coordenadas e identidade</h2>' +
      '<p class="inscriptions-note">Estes dados são usados em todas as páginas: endereço, telefones, email, nome do templo, lema…</p>' +
      '<div class="cf-grid">' +
        settingField('siteName', 'Nome do site', (settings.siteName !== undefined ? settings.siteName : (cfg.siteName || ''))) +
        settingField('name', 'Nome da comunidade', chVal('name')) +
        settingField('generation', 'Geração', chVal('generation')) +
        settingField('fullName', 'Nome oficial', chVal('fullName')) +
        settingField('sigle', 'Sigla (curta)', chVal('sigle')) +
        settingField('sigleFull', 'Sigla completa', chVal('sigleFull')) +
        settingField('templeName', 'Nome do templo (pupitre)', chVal('templeName')) +
        settingField('confession', 'Confissão', chVal('confession')) +
        settingField('leader', 'Líder espiritual', chVal('leader')) +
        settingField('slogan', 'Lema', chVal('slogan')) +
        settingField('verse', 'Versículo', chVal('verse')) +
        settingField('address', 'Endereço', chVal('address')) +
        settingField('neighbourhood', 'Bairro', chVal('neighbourhood')) +
        settingField('landmark', 'Ponto de referência', chVal('landmark')) +
        settingField('municipality', 'Município', chVal('municipality')) +
        settingField('city', 'Cidade', chVal('city')) +
        settingField('country', 'País', chVal('country')) +
        settingField('email', 'Email', chVal('email')) +
        settingField('whatsapp', 'WhatsApp oficial', chVal('whatsapp')) +
        '<div class="cf-field"><label for="cf-phones">Telefones (separados por vírgula)</label><input id="cf-phones" type="text" data-setting="phones" value="' + esc(phonesText) + '"></div>' +
      '</div>' +
      '<div class="cf-field"><label for="cf-schedule">Programa semanal (linhas: DIA | hora | título)</label>' +
      '<textarea id="cf-schedule" rows="7" data-setting="schedule">' + esc(scheduleText) + '</textarea></div>' +
      '<div class="cf-field"><label for="cf-donations">Dons (linhas: nome | detalhe | nota)</label>' +
      '<textarea id="cf-donations" rows="4" data-setting="donations">' + esc(methodsText) + '</textarea></div>' +
      '</section>';
  }

  function settingField(key, label, value) {
    return '<div class="cf-field"><label for="cf-set-' + esc(key) + '">' + esc(label) + '</label>' +
      '<input id="cf-set-' + esc(key) + '" type="text" data-setting="' + esc(key) + '" value="' + esc(value) + '"></div>';
  }

  /* ---------- Page ---------- */
  async function render() {
    if (typeof translations === 'undefined') return '<p class="empty">i18n indisponível</p>';
    if (window.SiteContent && !window.SiteContent.state.loaded) {
      await window.SiteContent.load();
    }
    var tabs = SECTIONS.map(function (s) {
      var active = s.key === state.section ? ' active' : '';
      return '<button type="button" class="cf-tab' + active + '" data-section="' + s.key + '">' + esc(s.label) + '</button>';
    }).join('');
    var langTabs = LANGS.map(function (l) {
      var active = l === state.lang ? ' active' : '';
      return '<button type="button" class="cf-lang' + active + '" data-lang="' + l + '">' + esc(LANG_LABEL[l]) + '</button>';
    }).join('');
    var entries = entriesFor(state.section);
    var fields = entries.length
      ? entries.map(fieldHtml).join('')
      : '<p class="empty">Nenhum texto nesta secção.</p>';

    return '<section class="panel">' +
      '<h2 class="panel-title">Conteúdo do site</h2>' +
      '<p class="inscriptions-note">Altere qualquer texto do site sem tocar no código. Escolha a língua, edite e clique em « Guardar ». As alterações aparecem imediatamente no site.</p>' +
      '<div class="cf-toolbar">' +
        '<div class="cf-langs" role="group" aria-label="Língua">' + langTabs + '</div>' +
        '<input class="cf-search" id="cf-search" type="search" placeholder="Procurar texto…" value="' + esc(state.search) + '">' +
        '<button type="button" class="btn btn-primary btn-sm" id="cf-save">Guardar</button>' +
        '<span class="form-message" id="cf-message" hidden></span>' +
      '</div>' +
      '<div class="cf-tabs" role="tablist">' + tabs + '</div>' +
      '<div class="cf-grid" id="cf-fields">' + fields + '</div>' +
      '</section>' +
      settingsHtml() +
      legalHtml() +
      '<section class="panel">' +
        '<h2 class="panel-title">Em falta</h2>' +
        '<p class="inscriptions-note">Conteúdos que ainda dependem da Direção: textos de história, visão e doutrina; lista de responsáveis; lista de ministérios; meios de pagamento dos dons; número WhatsApp oficial.</p>' +
      '</section>';
  }

  /* ---------- Collecte et sauvegarde ---------- */
  function collectValues() {
    var out = [];
    Utils.$$('#cf-fields .cf-field, #cf-legal .cf-field').forEach(function (field) {
      var key = field.getAttribute('data-key');
      var type = field.getAttribute('data-type');
      var value;
      if (type === 'array-objects') {
        var cols = (field.querySelector('.cf-add') || {}).getAttribute ? field.querySelector('.cf-add').getAttribute('data-cols').split(',') : [];
        var items = [];
        Utils.$$('.cf-item', field).forEach(function (item) {
          var obj = {};
          Utils.$$('input', item).forEach(function (input) {
            obj[input.getAttribute('data-col')] = input.value;
          });
          if (Object.keys(obj).length) items.push(obj);
        });
        value = items;
      } else if (type === 'array-strings') {
        value = Utils.$$('.cf-item input', field).map(function (input) { return input.value; });
      } else {
        var input = field.querySelector('input, textarea');
        value = input ? input.value : '';
      }
      out.push({ key: key, value: value });
    });
    return out;
  }

  function collectSettings() {
    var cfg = window.APP_CONFIG || {};
    var churchKeys = ['name', 'generation', 'fullName', 'sigle', 'sigleFull', 'templeName',
      'confession', 'leader', 'slogan', 'verse', 'address', 'neighbourhood', 'landmark',
      'municipality', 'city', 'country', 'email', 'whatsapp'];
    var church = {};
    churchKeys.forEach(function (k) {
      var el = Utils.$('#cf-set-' + k);
      if (el && el.value.trim() !== '') church[k] = el.value.trim();
    });
    var phonesEl = Utils.$('#cf-phones');
    if (phonesEl) {
      church.phones = phonesEl.value.split(',').map(function (p) { return p.trim(); }).filter(Boolean);
    }
    var schedule = Utils.$('#cf-schedule').value.split('\n').map(function (line) {
      var parts = line.split('|').map(function (p) { return p.trim(); });
      if (!parts[0]) return null;
      return { jour: parts[0].toUpperCase(), heure: parts[1] || '', titre: parts[2] || '' };
    }).filter(Boolean);
    var methods = Utils.$('#cf-donations').value.split('\n').map(function (line) {
      var parts = line.split('|').map(function (p) { return p.trim(); });
      if (!parts[0]) return null;
      return { label: parts[0], detail: parts[1] || '', extra: parts[2] || '' };
    }).filter(Boolean);
    var siteNameEl = Utils.$('#cf-set-siteName');

    return [
      { cle: 'church', valeur: church },
      { cle: 'schedule', valeur: schedule },
      { cle: 'donations', valeur: { enabled: true, methods: methods } },
      { cle: 'siteName', valeur: siteNameEl ? siteNameEl.value : (cfg.siteName || '') }
    ];
  }

  async function save() {
    var msg = Utils.$('#cf-message');
    var btn = Utils.$('#cf-save');
    if (msg) Utils.hideMessage(msg);
    if (btn) { btn.disabled = true; btn.textContent = '…'; }
    try {
      var values = collectValues();
      for (var i = 0; i < values.length; i++) {
        var v = values[i].value;
        var text = typeof v === 'string' ? v : JSON.stringify(v);
        var res = await LS().saveText(values[i].key, state.lang, text);
        if (res && res.error) throw res.error;
      }
      var settings = collectSettings();
      for (var j = 0; j < settings.length; j++) {
        var r2 = await LS().saveSetting(settings[j].cle, settings[j].valeur);
        if (r2 && r2.error) throw r2.error;
      }
      if (msg) Utils.showMessage(msg, t('admin.saved'), 'success');
      await LS().load();
    } catch (err) {
      console.error(err);
      if (msg) Utils.showMessage(msg, t('admin.error'), 'error');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Guardar'; }
    }
  }

  /* ---------- Événements ---------- */
  function bind() {
    Utils.$$('.cf-tab').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        state.section = btn.getAttribute('data-section');
        rerender();
      });
    });
    Utils.$$('.cf-lang').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.lang = btn.getAttribute('data-lang');
        rerender();
      });
    });
    var search = Utils.$('#cf-search');
    if (search) {
      search.addEventListener('input', function () {
        state.search = search.value;
        var entries = entriesFor(state.section);
        Utils.$('#cf-fields').innerHTML = entries.length ? entries.map(fieldHtml).join('') : '<p class="empty">Nenhum texto nesta secção.</p>';
        bindFieldButtons();
      });
    }
    bindFieldButtons();
    var saveBtn = Utils.$('#cf-save');
    if (saveBtn) saveBtn.addEventListener('click', save);
  }

  function bindFieldButtons() {
    Utils.$$('#cf-fields input, #cf-fields textarea, #cf-legal textarea').forEach(function (el) {
      if (el._cfBound) return;
      el._cfBound = true;
      el.addEventListener('input', function () {
        var field = el.closest('.cf-field');
        if (!field) return;
        var key = field.getAttribute('data-key');
        if (field.getAttribute('data-type') === 'string') setWorking(key, el.value);
        else syncField(field);
      });
    });
    Utils.$$('.cf-add').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var field = btn.closest('.cf-field');
        var type = field.getAttribute('data-type');
        var list = field.querySelector('.cf-list');
        var cols = (btn.getAttribute('data-cols') || '').split(',').filter(Boolean);
        var item = document.createElement('div');
        item.className = 'cf-item';
        if (type === 'array-objects') {
          item.innerHTML = cols.map(function (c) {
            return '<input type="text" data-col="' + esc(c) + '" placeholder="' + esc(c) + '">';
          }).join('') + '<button type="button" class="btn-mini btn-mini-danger cf-remove">×</button>';
        } else {
          item.innerHTML = '<input type="text"><button type="button" class="btn-mini btn-mini-danger cf-remove">×</button>';
        }
        list.insertBefore(item, btn);
        bindFieldButtons();
        var f = btn.closest('.cf-field');
        if (f) syncField(f);
      });
    });
    Utils.$$('.cf-remove').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.cf-item');
        if (item) {
          var field = item.closest('.cf-field');
          item.parentNode.removeChild(item);
          if (field) syncField(field);
        }
      });
    });
  }

  function syncField(field) {
    var key = field.getAttribute('data-key');
    var type = field.getAttribute('data-type');
    if (!key) return;
    if (type === 'array-objects') {
      var items = Utils.$$('.cf-item', field).map(function (item) {
        var obj = {};
        Utils.$$('input', item).forEach(function (input) { obj[input.getAttribute('data-col')] = input.value; });
        return obj;
      });
      setWorking(key, items);
    } else if (type === 'array-strings') {
      setWorking(key, Utils.$$('.cf-item input', field).map(function (i) { return i.value; }));
    }
  }

  async function rerender() {
    var host = Utils.$('#content-area');
    if (!host) return;
    host.innerHTML = await render();
    bind();
  }

  /* ---------- Política de privacidade (textes longs, par langue) ---------- */
  function flattenLegal(node, prefix, out) {
    out = out || [];
    if (node && typeof node === 'object' && !Array.isArray(node)) {
      Object.keys(node).forEach(function (k) { flattenLegal(node[k], prefix ? prefix + '.' + k : k, out); });
    } else if (Array.isArray(node)) {
      node.forEach(function (item, i) {
        if (item && typeof item === 'object') {
          Object.keys(item).forEach(function (k) { flattenLegal(item[k], prefix + '.' + i + '.' + k, out); });
        } else {
          out.push({ key: prefix + '.' + i, value: item });
        }
      });
    } else {
      out.push({ key: prefix, value: node });
    }
    return out;
  }

  function legalHtml() {
    var legal = (typeof CONTENT === 'undefined') ? {} : CONTENT;
    var base = legal.pt || {};
    var entries = flattenLegal(base, '');
    var rows = entries.map(function (e) {
      var key = 'legal.' + e.key;
      var ov = (window.SITE_TEXT_OVERRIDES || {});
      var val = ov[state.lang] && ov[state.lang][key] !== undefined
        ? (function () { var v = ov[state.lang][key]; if (typeof v === 'string' && (v[0] === '[' || v[0] === '{')) { try { return JSON.parse(v); } catch (er) { return v; } } return v; })()
        : e.value;
      var text = typeof val === 'string' ? val : JSON.stringify(val);
      var label = key.replace('legal.', '');
      return '<div class="cf-field" data-key="' + esc(key) + '" data-type="string"><label for="cf-lg-' + esc(LS().slugify(key)) + '">' + esc(label) + '</label>' +
        '<textarea id="cf-lg-' + esc(LS().slugify(key)) + '" rows="2">' + esc(text) + '</textarea></div>';
    }).join('');
    return '<section class="panel">' +
      '<h2 class="panel-title">Política de privacidade</h2>' +
      '<p class="inscriptions-note">Textos longos da política de privacidade. Cada linha é um parágrafo.</p>' +
      '<div class="cf-grid" id="cf-legal">' + rows + '</div>' +
      '</section>';
  }

  window.AdminContent = { render: render, bind: bind, legalHtml: legalHtml, state: state };
})();
