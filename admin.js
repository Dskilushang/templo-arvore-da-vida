// admin.js — espace d'administration du Templo Árvore da Vida.
// Authentification : Supabase Auth (email + mot de passe) quand Supabase est
// configuré. Sinon, mode démonstration local (sessionStorage + localStorage)
// pour visualiser et tester l'admin avec les données de repli de data.js.

(function () {
  'use strict';

  var cfg = window.APP_CONFIG || {};
  var esc = Utils.escapeHtml;
  var DEMO_SESSION_KEY = 'templo_demo_session';
  var DEMO_EMAIL = 'admin@temploarvoredavida.ao';
  var DEMO_PASSWORD = 'demo1234';
  var AUTHORIZED_ADMIN_UIDS = [
    '5e911b42-94ae-4146-98dc-19e34a1fe6be', // Leadership visionnaire
    '54012610-365c-4693-9fc0-598c6f809e9e'  // Administrateur technique
  ];

  function isAuthorizedAdmin(user) {
    return !!(user && user.id && AUTHORIZED_ADMIN_UIDS.indexOf(user.id) !== -1);
  }

  var state = {
    user: null,
    page: 'dashboard',
    editing: null // { collection, id } | null
  };

  /* ---------- Vues ---------- */
  var VIEW_IDS = ['#view-loading', '#view-login', '#view-app'];
  function showView(name) {
    var map = { loading: '#view-loading', login: '#view-login', app: '#view-app' };
    VIEW_IDS.forEach(function (sel) {
      var el = Utils.$(sel);
      if (el) el.hidden = sel !== map[name];
    });
  }

  /* ---------- Langue ---------- */
  function initialLang() {
    var allowed = (cfg.church && cfg.church.languages) || null;
    var search = (typeof window !== 'undefined' && window.location) ? window.location.search : '';
    return resolveInitialLang(search, getSavedLang(), allowed, cfg.defaultLanguage || 'pt');
  }

  function applyTranslations() {
    currentLang = currentLang || initialLang();
    document.documentElement.lang = currentLang;

    Utils.$$('[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    });

    Utils.$$('.lang-btn').forEach(function (btn) {
      var active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var titleEl = Utils.$('#page-title');
    if (titleEl && state.user) titleEl.textContent = pageTitle(state.page);
  }

  function pageTitle(page) {
    if (page === 'bcmp') return 'BCMP — Structure et nominations';
    if (page === 'personnes') return 'Registre central des personnes';
    if (page === 'nominations') return 'Nominations institutionnelles';
    var keys = {
      dashboard: 'admin.dashboardTitle',
      contenu: 'nav.content',
      activites: 'nav.activities',
      membres: 'admin.membersTitle',
      rapports: 'admin.reportsTitle',
      annonces: 'admin.announcementsTitle',
      evenements: 'nav.events',
      groupes: 'nav.groups',
      inscriptions: 'admin.subscriptionsTitle',
      'palavra-passe': 'admin.passwordTitle'
    };
    return t(keys[page] || 'admin.dashboardTitle');
  }

  /* ---------- Authentification ---------- */
  async function getSession() {
    if (DataService.isConfigured()) {
      try {
        var res = await window.supabaseClient.auth.getSession();
        if (res && res.data && res.data.session && res.data.session.user) {
          if (!isAuthorizedAdmin(res.data.session.user)) {
            await window.supabaseClient.auth.signOut();
            return null;
          }
          return { user: res.data.session.user, demo: false };
        }
      } catch (e) { /* ignore */ }
      return null;
    }
    try {
      var raw = sessionStorage.getItem(DEMO_SESSION_KEY);
      if (raw) return { user: JSON.parse(raw), demo: true };
    } catch (e) { /* ignore */ }
    return null;
  }

  async function signIn(email, password) {
    if (DataService.isConfigured()) {
      var res = await window.supabaseClient.auth.signInWithPassword({ email: email, password: password });
      if (res.error) throw res.error;
      if (!isAuthorizedAdmin(res.data.user)) {
        await window.supabaseClient.auth.signOut();
        throw new Error('unauthorized-admin-account');
      }
      return { user: res.data.user, demo: false };
    }
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      var user = { email: DEMO_EMAIL, id: 'demo' };
      try { sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user)); } catch (e) { /* ignore */ }
      return { user: user, demo: true };
    }
    throw new Error('invalid-credentials');
  }

  async function signOut() {
    if (DataService.isConfigured()) {
      try { await window.supabaseClient.auth.signOut(); } catch (e) { /* ignore */ }
    }
    try { sessionStorage.removeItem(DEMO_SESSION_KEY); } catch (e) { /* ignore */ }
    state.user = null;
    state.editing = null;
    showView('login');
  }

  function updateDemoHint() {
    ['#demo-hint', '#demo-banner'].forEach(function (sel) {
      var el = Utils.$(sel);
      if (el) el.hidden = DataService.isConfigured();
    });
    if (!DataService.isConfigured()) {
      var emailInput = Utils.$('#login-email');
      var passInput = Utils.$('#login-password');
      if (emailInput && !emailInput.value) emailInput.value = DEMO_EMAIL;
      if (passInput && !passInput.value) passInput.value = DEMO_PASSWORD;
    }
  }

  function isRecoveryRedirect() {
    return /(?:^|[?&])mode=recovery(?:&|$)/.test(window.location.search || '') ||
      /(?:^|[&#])type=recovery(?:&|$)/.test(window.location.hash || '');
  }

  function showRecoveryForm() {
    var loginForm = Utils.$('#loginForm');
    var forgotForm = Utils.$('#forgot-password-form');
    var recoveryForm = Utils.$('#recovery-password-form');
    var title = Utils.$('.login-title');
    var subtitle = Utils.$('.login-subtitle');
    if (loginForm) loginForm.hidden = true;
    if (forgotForm) forgotForm.hidden = true;
    if (recoveryForm) recoveryForm.hidden = false;
    if (title) title.textContent = t('admin.resetPasswordTitle');
    if (subtitle) subtitle.textContent = t('admin.resetPasswordIntro');
    showView('login');
  }

  function showLoginForm() {
    var loginForm = Utils.$('#loginForm');
    var forgotForm = Utils.$('#forgot-password-form');
    var recoveryForm = Utils.$('#recovery-password-form');
    var title = Utils.$('.login-title');
    var subtitle = Utils.$('.login-subtitle');
    if (loginForm) loginForm.hidden = false;
    if (forgotForm) forgotForm.hidden = true;
    if (recoveryForm) recoveryForm.hidden = true;
    if (title) title.textContent = t('admin.loginTitle');
    if (subtitle) subtitle.textContent = t('admin.loginSubtitle');
  }

  function bindPasswordVisibility(button, input) {
    if (!button || !input) return;
    button.setAttribute('aria-label', t('admin.showPassword'));
    button.setAttribute('title', t('admin.showPassword'));
    button.addEventListener('click', function () {
      var visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      button.setAttribute('aria-pressed', visible ? 'true' : 'false');
      button.setAttribute('aria-label', visible ? t('admin.hidePassword') : t('admin.showPassword'));
      button.setAttribute('title', visible ? t('admin.hidePassword') : t('admin.showPassword'));
      var icon = button.querySelector('i');
      if (icon) icon.className = visible ? 'bi bi-eye-slash' : 'bi bi-eye';
    });
  }

  /* ---------- Définitions des collections (CRUD) ---------- */
  var JOUR_OPTIONS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  var COLLECTIONS = {
    activites: {
      titleKey: 'nav.activities',
      orderBy: 'jour',
      fields: [
        { name: 'jour', label: { pt: 'Dia', fr: 'Jour', kg: 'Lumbu', ln: 'Mokolo' }, type: 'select', options: JOUR_OPTIONS, required: true },
        { name: 'heure', label: { pt: 'Hora', fr: 'Heure', kg: 'Ngonga', ln: 'Ngonga' }, required: true },
        { name: 'titre', label: { pt: 'Título', fr: 'Titre', kg: 'Ntu ya kisalu', ln: 'Ntu ya mosala' }, required: true }
      ],
      columns: ['jour', 'heure', 'titre']
    },
    membres: {
      titleKey: 'admin.membersTitle',
      fields: [
        { name: 'nom', label: { pt: 'Nome', fr: 'Nom', kg: 'Nkumbu', ln: 'Nkombo' }, required: true },
        { name: 'departement', label: { pt: 'Departamento', fr: 'Département', kg: 'Kibundu', ln: 'Mosala' } }
      ],
      columns: ['nom', 'departement']
    },
    rapports: {
      titleKey: 'admin.reportsTitle',
      fields: [
        { name: 'nom', label: { pt: 'Nome do relatório', fr: 'Nom du rapport', kg: 'Nkumbu ya mukanda', ln: 'Nkombo ya mukanda' }, required: true },
        { name: 'departement', label: { pt: 'Departamento', fr: 'Département', kg: 'Kibundu', ln: 'Mosala' } }
      ],
      columns: ['nom', 'departement']
    },
    annonces: {
      titleKey: 'admin.announcementsTitle',
      allowNew: true,
      fields: [
        { name: 'titre', label: { pt: 'Título', fr: 'Titre', kg: 'Ntu ya nsangu', ln: 'Ntu ya nsango' }, required: true },
        { name: 'contenu', label: { pt: 'Conteúdo', fr: 'Contenu', kg: 'Nsangu', ln: 'Nsango' }, type: 'textarea' }
      ],
      columns: ['titre']
    },
    evenements: {
      titleKey: 'nav.events',
      allowNew: true,
      orderBy: 'date_event',
      fields: [
        { name: 'titre', label: { pt: 'Título', fr: 'Titre', kg: 'Ntu ya kisalu', ln: 'Ntu ya mosala' }, required: true },
        { name: 'date_event', label: { pt: 'Data', fr: 'Date', kg: 'Lumbu', ln: 'Mokolo' }, type: 'date' },
        { name: 'heure', label: { pt: 'Hora', fr: 'Heure', kg: 'Ngonga', ln: 'Ngonga' } },
        { name: 'lieu', label: { pt: 'Local', fr: 'Lieu', kg: 'Kisika', ln: 'Esika' } },
        { name: 'description', label: { pt: 'Descrição', fr: 'Description', kg: 'Mambu', ln: 'Makambo' }, type: 'textarea' }
      ],
      columns: ['titre', 'date_event', 'heure', 'lieu', 'description']
    },
    groupes: {
      titleKey: 'nav.groups',
      allowNew: true,
      fields: [
        { name: 'nom', label: { pt: 'Nome do grupo', fr: 'Nom du groupe', kg: 'Nkumbu ya kibundu', ln: 'Nkombo ya lingómbá' }, required: true },
        { name: 'horaire', label: { pt: 'Encontro', fr: 'Rencontre', kg: 'Lukutakanu', ln: 'Likita' } },
        { name: 'lieu', label: { pt: 'Local', fr: 'Lieu', kg: 'Kisika', ln: 'Esika' } },
        { name: 'responsable', label: { pt: 'Responsável', fr: 'Responsable', kg: 'Ntwadisi', ln: 'Mokambi' } },
        { name: 'description', label: { pt: 'Descrição', fr: 'Description', kg: 'Mambu', ln: 'Makambo' }, type: 'textarea' }
      ],
      columns: ['nom', 'horaire', 'lieu', 'responsable', 'description']
    }
  };

  // Demandes d'inscription : lecture seule pour l'instant (déposées par les visiteurs).
  var SUBSCRIPTIONS = 'inscriptions';

  /* ---------- Rendu ---------- */
  async function renderPage(page) {
    var content = Utils.$('#content-area');
    var titleEl = Utils.$('#page-title');
    if (!content) return;

    state.page = page;

    Utils.$$('.admin-nav-item').forEach(function (btn) {
      var active = btn.dataset.page === page;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    if (titleEl) titleEl.textContent = pageTitle(page);
    content.innerHTML = '<p class="empty">' + esc(t('admin.loading')) + '</p>';

    var html;
    try {
      if (page === 'dashboard') html = await renderDashboard();
      else if (page === 'contenu' && window.AdminContent) html = await window.AdminContent.render();
      else if (page === 'palavra-passe') html = renderPasswordPage();
      else if (page === 'bcmp' && window.BcmpAdmin) html = await window.BcmpAdmin.render();
      else if (page === 'personnes' && window.PeopleAdmin) html = await window.PeopleAdmin.render();
      else if (page === 'nominations' && window.NominationsAdmin) html = await window.NominationsAdmin.render();
      else if (page === 'inscriptions') html = await renderSubscriptions();
      else if (COLLECTIONS[page]) html = await renderCollection(page);
      else html = '<p class="empty">' + esc(t('admin.empty')) + '</p>';
    } catch (error) {
      console.error(error);
      html = '<div class="alert alert-error" role="alert">' + esc(t('admin.error')) + '</div>';
    }
    content.innerHTML = html;
    if (page === 'contenu' && window.AdminContent) window.AdminContent.bind();
    else if (page === 'palavra-passe') bindPasswordEvents();
    else if (page === 'bcmp' && window.BcmpAdmin) window.BcmpAdmin.bind();
    else if (page === 'personnes' && window.PeopleAdmin) window.PeopleAdmin.bind();
    else if (page === 'nominations' && window.NominationsAdmin) window.NominationsAdmin.bind();
    else if (page === 'inscriptions') bindSubscriptionsEvents();
    else if (COLLECTIONS[page]) bindCollectionEvents(page);
  }

  /* ---------- Mot de passe (compte Supabase Auth) ---------- */
  function renderPasswordPage() {
    if (!DataService.isConfigured()) {
      return '<section class="panel">' +
        '<h2 class="panel-title">' + esc(t('admin.passwordTitle')) + '</h2>' +
        '<p class="empty">' + esc(t('admin.passwordNotAvailable')) + '</p>' +
        '</section>';
    }
    return '<section class="panel">' +
      '<h2 class="panel-title">' + esc(t('admin.passwordTitle')) + '</h2>' +
      '<p>' + esc(t('admin.passwordIntro')) + '</p>' +
      '<form class="crud-form card" id="password-form" novalidate>' +
        '<div class="field">' +
          '<label for="pw-current">' + esc(t('admin.currentPassword')) + '</label>' +
          '<input id="pw-current" name="current" type="password" autocomplete="current-password" required>' +
        '</div>' +
        '<div class="field">' +
          '<label for="pw-new">' + esc(t('admin.newPassword')) + '</label>' +
          '<input id="pw-new" name="new" type="password" autocomplete="new-password" minlength="8" required>' +
        '</div>' +
        '<div class="field">' +
          '<label for="pw-confirm">' + esc(t('admin.confirmPassword')) + '</label>' +
          '<input id="pw-confirm" name="confirm" type="password" autocomplete="new-password" minlength="8" required>' +
        '</div>' +
        '<div class="crud-actions">' +
          '<button type="submit" class="btn btn-primary btn-sm" id="pw-submit">' + esc(t('admin.passwordSave')) + '</button>' +
        '</div>' +
        '<p class="form-message" id="password-message" hidden></p>' +
      '</form>' +
      '</section>';
  }

  function bindPasswordEvents() {
    var form = Utils.$('#password-form');
    if (!form) return;

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      var messageEl = Utils.$('#password-message');
      var submitBtn = Utils.$('#pw-submit');
      var current = Utils.$('#pw-current').value;
      var next = Utils.$('#pw-new').value;
      var confirm = Utils.$('#pw-confirm').value;

      Utils.hideMessage(messageEl);

      if (next.length < 8) {
        Utils.showMessage(messageEl, t('admin.passwordTooShort'), 'error');
        return;
      }
      if (next !== confirm) {
        Utils.showMessage(messageEl, t('admin.passwordMismatch'), 'error');
        return;
      }
      if (next === current) {
        Utils.showMessage(messageEl, t('admin.passwordSame'), 'error');
        return;
      }
      if (!window.supabaseClient) {
        Utils.showMessage(messageEl, t('admin.error'), 'error');
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      try {
        // Re-vérifie le mot de passe actuel avant de le remplacer.
        var email = (state.user && state.user.email) || '';
        var check = await window.supabaseClient.auth.signInWithPassword({ email: email, password: current });
        if (check.error) {
          Utils.showMessage(messageEl, t('admin.passwordWrong'), 'error');
          return;
        }
        var updated = await window.supabaseClient.auth.updateUser({ password: next });
        if (updated.error) throw updated.error;
        form.reset();
        Utils.showMessage(messageEl, t('admin.passwordUpdated'), 'success');
      } catch (error) {
        console.error(error);
        Utils.showMessage(messageEl, t('admin.error'), 'error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  async function renderDashboard() {
    var results = await Promise.all([
      DataService.count('membres'),
      DataService.count('activites'),
      DataService.count('rapports'),
      DataService.count('annonces'),
      DataService.select('activites'),
      DataService.select('rapports')
    ]);

    var counts = [results[0].count, results[1].count, results[2].count, results[3].count];
    var hadError = results.some(function (r) { return r.error; });
    var activites = results[4].data || [];
    var rapports = results[5].data || [];

    var institutionalSummary = window.PeopleAdmin ? await window.PeopleAdmin.dashboardSummary() : '';

    var statsHtml = [
      t('admin.stats.members'),
      t('admin.stats.activities'),
      t('admin.stats.reports'),
      t('admin.stats.announcements')
    ].map(function (label, index) {
      return '<div class="stat-card">' +
        '<span class="stat-value">' + esc(counts[index]) + '</span>' +
        '<span class="stat-label">' + esc(label) + '</span>' +
        '</div>';
    }).join('');

    var activitiesHtml = activites.length
      ? activites.map(function (a) {
          return '<li class="row">' +
            '<span class="row-main"><strong>' + esc(Utils.dayLabel(a.jour)) + '</strong> · ' + esc(Utils.safe(a.heure)) + '</span>' +
            '<span class="row-side">' + esc(Utils.safe(a.titre)) + '</span>' +
            '</li>';
        }).join('')
      : '<li class="empty">' + esc(t('admin.empty')) + '</li>';

    var reportsHtml = rapports.length
      ? rapports.map(function (r) {
          return '<li class="row"><span class="row-main">' + esc(Utils.safe(r.nom)) + '</span></li>';
        }).join('')
      : '<li class="empty">' + esc(t('admin.empty')) + '</li>';

    return '' +
      (hadError ? '<div class="alert alert-error" role="alert">' + esc(t('admin.error')) + '</div>' : '') +
      '<section class="stats-grid">' + statsHtml + '</section>' +
      institutionalSummary +
      '<section class="panel">' +
        '<h2 class="panel-title">' + esc(t('admin.nextActivities')) + '</h2>' +
        '<ul class="rows">' + activitiesHtml + '</ul>' +
      '</section>' +
      '<section class="panel">' +
        '<h2 class="panel-title">' + esc(t('admin.recentReports')) + '</h2>' +
        '<ul class="rows">' + reportsHtml + '</ul>' +
      '</section>';
  }

  function fieldLabel(field) {
    return field.label[currentLang] || field.label.pt || field.name;
  }

  function renderForm(collection, item) {
    var def = COLLECTIONS[collection];
    item = item || {};
    var fieldsHtml = def.fields.map(function (field) {
      var id = 'f-' + field.name;
      var value = Utils.safe(item[field.name]);
      var input;
      if (field.type === 'textarea') {
        input = '<textarea id="' + id + '" name="' + field.name + '" rows="3">' + esc(value) + '</textarea>';
      } else if (field.type === 'date') {
        var dateVal = item[field.name] ? String(item[field.name]).slice(0, 10) : '';
        input = '<input id="' + id + '" name="' + field.name + '" type="date" value="' + esc(dateVal) + '">';
      } else if (field.type === 'select') {
        input = '<select id="' + id + '" name="' + field.name + '"' + (field.required ? ' required' : '') + '>' +
          field.options.map(function (opt) {
            var selected = opt === (item[field.name] || field.options[0]) ? ' selected' : '';
            return '<option value="' + esc(opt) + '"' + selected + '>' + esc(Utils.dayLabel(opt)) + '</option>';
          }).join('') + '</select>';
      } else {
        input = '<input id="' + id + '" name="' + field.name + '" type="text" value="' + esc(value) + '"' +
          (field.required ? ' required' : '') + '>';
      }
      return '<div class="field">' +
        '<label for="' + id + '">' + esc(fieldLabel(field)) + (field.required ? ' *' : '') + '</label>' +
        input + '</div>';
    }).join('');

    return '<form class="crud-form card" id="crud-form" data-collection="' + esc(collection) + '">' +
      fieldsHtml +
      '<div class="crud-actions">' +
        '<button type="submit" class="btn btn-primary btn-sm">' + esc(t('admin.saveLabel')) + '</button>' +
        '<button type="button" class="btn btn-ghost-dark btn-sm" id="crud-cancel">' + esc(t('admin.cancelLabel')) + '</button>' +
      '</div>' +
      '<p class="form-message" id="crud-message" hidden></p>' +
      '</form>';
  }

  async function renderCollection(collection) {
    var def = COLLECTIONS[collection];
    var opts = { orderBy: def.orderBy || 'nom' };
    if (collection === 'annonces') { opts = { orderBy: 'created_at', ascending: false }; }
    if (collection === 'evenements') { opts = { orderBy: 'date_event' }; }
    var res = await DataService.select(collection, opts);
    if (res.error) throw res.error;
    var rows = res.data || [];
    if (collection === 'activites') {
      var dayOrder = JOUR_OPTIONS;
      rows = rows.slice().sort(function (a, b) {
        return dayOrder.indexOf(String(a.jour).toUpperCase()) - dayOrder.indexOf(String(b.jour).toUpperCase());
      });
    }

    var editingItem = null;
    if (state.editing && state.editing.collection === collection && state.editing.id !== 'new') {
      editingItem = rows.find(function (r) { return String(r.id) === String(state.editing.id); }) || null;
    }
    var showForm = !!(state.editing && state.editing.collection === collection);
    var isNew = showForm && state.editing.id === 'new';

    var rowsHtml = rows.length
      ? rows.map(function (item) {
          var cells = def.fields.map(function (field) {
            var raw = Utils.safe(item[field.name]);
            var display = field.name === 'jour' ? Utils.dayLabel(raw) : raw;
            if (field.type === 'date' && raw) display = Utils.formatDate(raw, currentLang) || raw;
            return '<span class="cell-' + field.name + '">' + esc(display) + '</span>';
          }).join(' ');
          return '<li class="row crud-row">' +
            '<span class="row-main">' + cells + '</span>' +
            '<span class="row-actions">' +
              '<button type="button" class="btn-mini" data-action="edit" data-id="' + esc(item.id) + '">' +
                esc(t('admin.editLabel')) + '</button>' +
              '<button type="button" class="btn-mini btn-mini-danger" data-action="delete" data-id="' + esc(item.id) + '">' +
                esc(t('admin.deleteLabel')) + '</button>' +
            '</span>' +
            '</li>';
        }).join('')
      : '<li class="empty">' + esc(t('admin.empty')) + '</li>';

    return '' +
      (res.fallback ? '<p class="demo-banner">' + esc(t('admin.demoMode')) + '</p>' : '') +
      '<div class="panel-head">' +
        '<button type="button" class="btn btn-primary btn-sm" id="crud-new">+ ' + esc(t('admin.newLabel')) + '</button>' +
      '</div>' +
      (showForm ? renderForm(collection, isNew ? {} : editingItem || {}) : '') +
      '<section class="panel ' + (showForm ? 'panel-dim' : '') + '">' +
        '<ul class="rows" id="crud-rows" data-collection="' + esc(collection) + '">' + rowsHtml + '</ul>' +
      '</section>';
  }

  /* ---------- Événements CRUD ---------- */
  function bindCollectionEvents(collection) {
    if (!COLLECTIONS[collection]) return;

    var newBtn = Utils.$('#crud-new');
    if (newBtn) {
      newBtn.addEventListener('click', function () {
        state.editing = { collection: collection, id: 'new' };
        renderPage(collection);
      });
    }

    var cancelBtn = Utils.$('#crud-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', function () {
        state.editing = null;
        renderPage(collection);
      });
    }

    var form = Utils.$('#crud-form');
    if (form) {
      form.addEventListener('submit', async function (event) {
        event.preventDefault();
        var messageEl = Utils.$('#crud-message');
        var payload = {};
        var def = COLLECTIONS[collection];
        def.fields.forEach(function (field) {
          var input = form.querySelector('[name="' + field.name + '"]');
          if (!input) return;
          var val = input.value.trim();
          if (field.type === 'date' && val === '') payload[field.name] = null;
          else payload[field.name] = val;
        });
        var id = state.editing && state.editing.id;
        var result;
        try {
          if (id === 'new') result = await DataService.insert(collection, payload);
          else result = await DataService.update(collection, id, payload);
          if (result.error) throw result.error;
          state.editing = null;
          await renderPage(collection);
          var notif = Utils.$('#page-title');
          if (notif) { /* feedback discret via message global */ }
        } catch (error) {
          console.error(error);
          Utils.showMessage(messageEl, t('admin.error'), 'error');
        }
      });
    }

    var rowsEl = Utils.$('#crud-rows');
    if (rowsEl) {
      rowsEl.addEventListener('click', async function (event) {
        var btn = event.target.closest('button[data-action]');
        if (!btn) return;
        var action = btn.getAttribute('data-action');
        var id = btn.getAttribute('data-id');

        if (action === 'edit') {
          state.editing = { collection: collection, id: id };
          renderPage(collection);
        } else if (action === 'delete') {
          if (!window.confirm(t('admin.confirmDelete'))) return;
          try {
            var res = await DataService.remove(collection, id);
            if (res.error) throw res.error;
            await renderPage(collection);
          } catch (error) {
            console.error(error);
            var content = Utils.$('#content-area');
            if (content) content.insertAdjacentHTML('afterbegin',
              '<div class="alert alert-error" role="alert">' + esc(t('admin.error')) + '</div>');
          }
        }
      });
    }
  }

  /* ---------- Demandes / inscriptions (statuts + export CSV, ADM-04) ---------- */
  var subscriptionFilter = 'all';

  function statusLabel(status) {
    if (status === 'en_cours') return t('admin.statusProgress');
    if (status === 'traite') return t('admin.statusDone');
    if (status === 'archive') return t('admin.statusArchived');
    return t('admin.statusNew');
  }

  function csvCell(value) {
    var v = String(value === null || value === undefined ? '' : value).replace(/"/g, '""');
    return '"' + v + '"';
  }

  function exportSubscriptionsCsv(rows) {
    var header = ['type', 'sujet', 'nom', 'email', 'telephone', 'message', 'statut', 'date'];
    var lines = [header.join(',')];
    rows.forEach(function (item) {
      lines.push([
        csvCell(item.type), csvCell(item.cible_nom), csvCell(item.nom),
        csvCell(item.email), csvCell(item.telephone), csvCell(item.message),
        csvCell(item.statut), csvCell(item.created_at)
      ].join(','));
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'demandes-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  async function renderSubscriptions() {
    var res = await DataService.select(SUBSCRIPTIONS, { orderBy: 'created_at', ascending: false });
    if (res.error) throw res.error;
    var allRows = res.data || [];
    var rows = subscriptionFilter === 'all'
      ? allRows
      : allRows.filter(function (r) { return (r.statut || 'nouveau') === subscriptionFilter; });

    var statuses = [
      { value: 'nouveau', label: statusLabel('nouveau') },
      { value: 'en_cours', label: statusLabel('en_cours') },
      { value: 'traite', label: statusLabel('traite') },
      { value: 'archive', label: statusLabel('archive') }
    ];

    var filterHtml = '<div class="filters-row">' +
      '<label for="subs-filter">' + esc(t('admin.filterByStatus')) + '</label>' +
      '<select id="subs-filter">' +
        '<option value="all"' + (subscriptionFilter === 'all' ? ' selected' : '') + '>' + esc(t('admin.filterAll')) + '</option>' +
        statuses.map(function (st) {
          return '<option value="' + st.value + '"' + (subscriptionFilter === st.value ? ' selected' : '') + '>' + esc(st.label) + '</option>';
        }).join('') +
      '</select>' +
      '<button type="button" class="btn btn-ghost-dark btn-sm" id="subs-export">' + esc(t('admin.exportCsv')) + '</button>' +
      '</div>';

    var rowsHtml = rows.length
      ? rows.map(function (item) {
          var when = Utils.formatDate(item.created_at, currentLang);
          var typeLabel = item.type === 'evenement' ? t('admin.typeEvent')
            : item.type === 'demande' ? t('admin.typeRequest')
            : t('admin.typeGroup');
          var statut = item.statut || 'nouveau';
          return '<li class="row crud-row" data-id="' + esc(item.id) + '">' +
            '<span class="row-main">' +
              '<span class="badge-soft">' + esc(typeLabel) + '</span> ' +
              '<strong>' + esc(Utils.safe(item.nom)) + '</strong>' +
              (item.cible_nom ? ' — ' + esc(Utils.safe(item.cible_nom)) : '') +
              '<br><span class="cell-departement">' +
                (item.email ? esc(item.email) : '') +
                (item.telephone ? ' · ' + esc(item.telephone) : '') +
                (when ? ' · ' + esc(when) : '') +
              '</span>' +
              (item.message ? '<br><span class="cell-departement">' + esc(item.message) + '</span>' : '') +
            '</span>' +
            '<span class="row-actions">' +
              '<select class="status-select" data-id="' + esc(item.id) + '" aria-label="' + esc(t('admin.statusLabel')) + '">' +
                statuses.map(function (st) {
                  return '<option value="' + st.value + '"' + (statut === st.value ? ' selected' : '') + '>' + esc(st.label) + '</option>';
                }).join('') +
              '</select>' +
              '<button type="button" class="btn-mini btn-mini-danger" data-action="delete-sub" data-id="' + esc(item.id) + '">' +
                esc(t('admin.deleteLabel')) + '</button>' +
            '</span>' +
            '</li>';
        }).join('')
      : '<li class="empty">' + esc(t('admin.empty')) + '</li>';

    return '' +
      (res.fallback ? '<p class="demo-banner">' + esc(t('admin.demoMode')) + '</p>' : '') +
      '<p class="inscriptions-note">' + esc(t('admin.subscriptionsNote')) + '</p>' +
      '<section class="panel">' +
        '<h2 class="panel-title">' + esc(t('admin.subscriptionsTitle')) + '</h2>' +
        filterHtml +
        '<ul class="rows" id="subscriptions-rows">' + rowsHtml + '</ul>' +
      '</section>';
  }

  function bindSubscriptionsEvents() {
    var filter = Utils.$('#subs-filter');
    if (filter) {
      filter.addEventListener('change', function () {
        subscriptionFilter = filter.value;
        renderPage('inscriptions');
      });
    }
    var exportBtn = Utils.$('#subs-export');
    if (exportBtn) {
      exportBtn.addEventListener('click', async function () {
        var res = await DataService.select(SUBSCRIPTIONS, { orderBy: 'created_at', ascending: false });
        var rows = res.data || [];
        if (subscriptionFilter !== 'all') {
          rows = rows.filter(function (r) { return (r.statut || 'nouveau') === subscriptionFilter; });
        }
        exportSubscriptionsCsv(rows);
      });
    }
    Utils.$$('.status-select').forEach(function (sel) {
      sel.addEventListener('change', async function () {
        var id = sel.getAttribute('data-id');
        try {
          var r = await DataService.update(SUBSCRIPTIONS, id, { statut: sel.value });
          if (r.error) throw r.error;
        } catch (err) {
          console.error(err);
        }
      });
    });
    Utils.$$('[data-action="delete-sub"]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        if (!window.confirm(t('admin.confirmDelete'))) return;
        try {
          var res = await DataService.remove(SUBSCRIPTIONS, btn.getAttribute('data-id'));
          if (res.error) throw res.error;
          renderPage('inscriptions');
        } catch (err) { console.error(err); }
      });
    });
  }

  /* ---------- Événements généraux ---------- */
  function bindEvents() {
    Utils.$$('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.dataset.lang);
      });
    });

    var loginForm = Utils.$('#loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        var email = Utils.$('#login-email').value;
        var password = Utils.$('#login-password').value;
        var messageEl = Utils.$('#login-message');
        var submitBtn = Utils.$('#login-submit');

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t('admin.loggingIn');
        }
        Utils.hideMessage(messageEl);

        try {
          var session = await signIn(email, password);
          state.user = session.user;
          enterApp();
        } catch (error) {
          Utils.showMessage(messageEl, t('admin.invalid'), 'error');
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t('admin.login');
          }
        }
      });
    }

    bindPasswordVisibility(Utils.$('#login-password-toggle'), Utils.$('#login-password'));
    Utils.$$('.password-toggle[data-toggle-password]').forEach(function (button) {
      bindPasswordVisibility(button, Utils.$('#' + button.getAttribute('data-toggle-password')));
    });

    var forgotButton = Utils.$('#forgot-password-btn');
    var forgotForm = Utils.$('#forgot-password-form');
    var backButton = Utils.$('#back-to-login-btn');
    if (forgotButton && forgotForm) {
      forgotButton.addEventListener('click', function () {
        var emailInput = Utils.$('#login-email');
        var resetEmail = Utils.$('#reset-email');
        if (emailInput && resetEmail && emailInput.value) resetEmail.value = emailInput.value;
        if (loginForm) loginForm.hidden = true;
        forgotForm.hidden = false;
        if (resetEmail) resetEmail.focus();
      });
    }
    if (backButton) backButton.addEventListener('click', showLoginForm);

    if (forgotForm) {
      forgotForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        var email = (Utils.$('#reset-email').value || '').trim();
        var message = Utils.$('#reset-email-message');
        var button = Utils.$('#reset-email-submit');
        Utils.hideMessage(message);
        if (!DataService.isConfigured() || !window.supabaseClient) {
          Utils.showMessage(message, t('admin.resetUnavailable'), 'error');
          return;
        }
        if (button) button.disabled = true;
        try {
          var redirect = new URL(window.location.href);
          redirect.search = '?mode=recovery';
          redirect.hash = '';
          var result = await window.supabaseClient.auth.resetPasswordForEmail(email, {
            redirectTo: redirect.toString()
          });
          if (result.error) throw result.error;
          Utils.showMessage(message, t('admin.resetEmailSent'), 'success');
        } catch (error) {
          console.error('Supabase password recovery:', error);
          Utils.showMessage(message, t('admin.resetError'), 'error');
        } finally {
          if (button) button.disabled = false;
        }
      });
    }

    var recoveryForm = Utils.$('#recovery-password-form');
    if (recoveryForm) {
      recoveryForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        var password = Utils.$('#recovery-password').value;
        var confirm = Utils.$('#recovery-password-confirm').value;
        var message = Utils.$('#recovery-password-message');
        var button = Utils.$('#recovery-password-submit');
        Utils.hideMessage(message);
        if (password.length < 8) {
          Utils.showMessage(message, t('admin.passwordTooShort'), 'error');
          return;
        }
        if (password !== confirm) {
          Utils.showMessage(message, t('admin.passwordMismatch'), 'error');
          return;
        }
        if (!window.supabaseClient) {
          Utils.showMessage(message, t('admin.resetUnavailable'), 'error');
          return;
        }
        if (button) button.disabled = true;
        try {
          var updated = await window.supabaseClient.auth.updateUser({ password: password });
          if (updated.error) throw updated.error;
          await window.supabaseClient.auth.signOut({ scope: 'local' });
          state.user = null;
          showLoginForm();
          var loginMessage = Utils.$('#login-message');
          Utils.showMessage(loginMessage, t('admin.resetSuccess'), 'success');
          var cleanUrl = window.location.pathname;
          window.history.replaceState({}, document.title, cleanUrl);
          recoveryMode = false;
        } catch (error) {
          console.error('Supabase password update:', error);
          Utils.showMessage(message, t('admin.resetError'), 'error');
        } finally {
          if (button) button.disabled = false;
        }
      });
    }

    Utils.$$('.admin-nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.editing = null;
        renderPage(btn.dataset.page);
        var sidebar = Utils.$('#admin-sidebar');
        if (sidebar) sidebar.classList.remove('open');
      });
    });

    var logoutBtn = Utils.$('#logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async function () {
        if (window.confirm(t('admin.logoutConfirm'))) {
          await signOut();
        }
      });
    }

    var navToggle = Utils.$('#admin-nav-toggle');
    var sidebar = Utils.$('#admin-sidebar');
    if (navToggle && sidebar) {
      navToggle.addEventListener('click', function () {
        var open = sidebar.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }

  function enterApp() {
    if (DataService.isConfigured() && !isAuthorizedAdmin(state.user)) {
      state.user = null;
      showView('login');
      window.supabaseClient.auth.signOut();
      return;
    }
    var nominationsNav = Utils.$('#nav-nominations');
    if (nominationsNav) nominationsNav.hidden = !state.user || state.user.id !== '5e911b42-94ae-4146-98dc-19e34a1fe6be';
    var emailEl = Utils.$('#admin-user-email');
    if (emailEl) emailEl.textContent = (state.user && state.user.email) || '—';
    showView('app');
    applyTranslations();
    renderPage('dashboard');
  }

  var recoveryMode = false;

  async function init() {
    // Ne jamais laisser l'écran de chargement visible si une étape secondaire
    // d'initialisation (langue, traduction ou liaison d'événements) échoue.
    showView('login');
    try {
      currentLang = initialLang();
      applyTranslations();
      bindEvents();
      updateDemoHint();
      recoveryMode = isRecoveryRedirect();
    } catch (initError) {
      console.error('T.A.V. admin initialization:', initError);
      showView('login');
      var loginMessage = Utils.$('#login-message');
      Utils.showMessage(loginMessage, 'Não foi possível inicializar o painel. Atualize a página e tente novamente.', 'error');
      return;
    }

    // L'écran de connexion est affiché avant tout appel réseau à Supabase.

    if (DataService.isConfigured() && window.supabaseClient) {
      // Ne pas déconnecter l'utilisateur au chargement : Supabase restaure
      // la session persistée et INITIAL_SESSION décide de la vue à afficher.
      try {
        window.supabaseClient.auth.onAuthStateChange(function (event, sess) {
          if (event === 'PASSWORD_RECOVERY') {
            window.setTimeout(showRecoveryForm, 0);
            return;
          }
          if (recoveryMode && event === 'INITIAL_SESSION') {
            window.setTimeout(function () {
              if (sess && sess.user) showRecoveryForm();
              else {
                showLoginForm();
                Utils.showMessage(Utils.$('#login-message'), t('admin.resetInvalidLink'), 'error');
              }
            }, 0);
            return;
          }
          // Différer le rendu hors du callback Auth évite les appels Supabase
          // imbriqués pendant que le verrou interne d'authentification est détenu.
          if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
            window.setTimeout(function () {
              if (sess && sess.user && isAuthorizedAdmin(sess.user)) {
                state.user = sess.user;
                enterApp();
              } else if (sess && sess.user && !isAuthorizedAdmin(sess.user)) {
                state.user = null;
                showView('login');
                window.supabaseClient.auth.signOut();
              } else if (event === 'INITIAL_SESSION') {
                state.user = null;
                showView('login');
              }
            }, 0);
          } else if (event === 'SIGNED_OUT') {
            state.user = null;
            showView('login');
          }
        });
      } catch (error) {
        console.error('Supabase Auth: écoute de session impossible', error);
        showView('login');
      }
      return;
    }

    // Mode démo uniquement : il ne bloque pas sur Supabase.
    var session = await getSession();
    if (session) {
      state.user = session.user;
      enterApp();
    } else {
      showView('login');
    }
  }

  window.onLanguageChange = function () {
    applyTranslations();
    if (state.user) renderPage(state.page);
  };
  window.refreshContent = function () {
    applyTranslations();
    if (state.user) renderPage(state.page);
  };

  document.addEventListener('DOMContentLoaded', init);
})();
