// site.js — logique de la page publique du Templo Árvore da Vida.
(function () {
  'use strict';

  var cfg = window.APP_CONFIG || {};
  var church = cfg.church || {};
  var esc = Utils.escapeHtml;

  /* ---------- Langue ---------- */
  function initialLang() {
    var allowed = (cfg.church && cfg.church.languages) || null;
    var search = (typeof window !== 'undefined' && window.location) ? window.location.search : '';
    return resolveInitialLang(search, getSavedLang(), allowed, cfg.defaultLanguage || 'pt');
  }

  function applyStaticTranslations() {
    currentLang = currentLang || initialLang();
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute('data-lang', currentLang);
    document.title = t('meta.description').split(' — ')[0] + ' — ' +
      (currentLang === 'pt' ? 'Comunidade Kimbanguista, Calemba 2, Luanda'
        : currentLang === 'fr' ? 'Communauté kimbanguiste, Calemba 2, Luanda'
        : 'Calemba 2, Luanda');

    Utils.$$('[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    });

    Utils.$$('.lang-btn').forEach(function (btn) {
      var active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var meta = Utils.$('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('meta.description'));

    renderContactInfo();
    renderAbout();
    renderGallery();
    renderDonations();
    renderLangPicker();
    if (typeof window.refreshTheme === 'function') window.refreshTheme();
  }

  /* ---------- Bandeau de choix de langue (première visite) ---------- */
  function hasChosenLanguage() {
    if (getSavedLang()) return true;
    try {
      var search = (window.location && window.location.search) || '';
      var match = /[?&]lang=([^&]+)/i.exec(search);
      if (!match) return false;
      var lang = decodeURIComponent(match[1]).toLowerCase();
      var allowed = (cfg.church && cfg.church.languages) || SUPPORTED_LANGS;
      return allowed.indexOf(lang) !== -1 && !!translations[lang];
    } catch (e) {
      return false;
    }
  }

  function renderLangPicker() {
    var picker = Utils.$('#lang-picker');
    if (!picker) return;
    var title = Utils.$('#lang-picker-title');
    var sub = Utils.$('#lang-picker-sub');
    var dismiss = Utils.$('#lang-picker-dismiss');
    if (title) title.textContent = t('picker.title');
    if (sub) sub.textContent = t('picker.subtitle');
    if (dismiss) {
      dismiss.setAttribute('title', t('picker.confirm'));
      dismiss.setAttribute('aria-label', t('picker.confirm'));
    }
    picker.hidden = hasChosenLanguage();
    Utils.$$('.lang-pill', picker).forEach(function (pill) {
      pill.classList.toggle('active', pill.dataset.pick === currentLang);
    });
  }

  function bindLangPicker() {
    var picker = Utils.$('#lang-picker');
    if (!picker) return;
    Utils.$$('.lang-pill', picker).forEach(function (pill) {
      pill.addEventListener('click', function () {
        setLanguage(pill.dataset.pick);
      });
    });
    var dismiss = Utils.$('#lang-picker-dismiss');
    if (dismiss) {
      dismiss.addEventListener('click', function () {
        // Le visiteur confirme le portugais par défaut : on enregistre son choix.
        setLanguage('pt');
      });
    }
  }

  function refreshContent() {
    applyStaticTranslations();
    renderActivities();
    renderAnnouncements();
    renderDepartments();
  }

  /* ---------- Dons ---------- */
  function renderDonations() {
    var mount = Utils.$('#donations-list');
    if (!mount) return;
    var cfgDon = cfg.donations || {};
    var methods = Array.isArray(cfgDon.methods) ? cfgDon.methods : [];
    var section = Utils.$('#donations');
    if (cfgDon.enabled === false) {
      if (section) section.hidden = true;
      return;
    }
    if (section) section.hidden = false;
    if (!methods.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('donations.empty')) + '</p>';
      return;
    }
    mount.innerHTML = methods.map(function (m) {
      return '<article class="donation-card card card-soft">' +
        '<h3>' + esc(Utils.safe(m.label)) + '</h3>' +
        '<p class="donation-value">' + esc(Utils.safe(m.value)) + '</p>' +
        (m.note ? '<p class="donation-note">' + esc(m.note) + '</p>' : '') +
        '</article>';
    }).join('');
  }

  /* ---------- Coordonnées ---------- */
  function renderContactInfo() {
    var address = church.address || 'Calemba 2, junto à PEP — Kilamba Kiaxi, Luanda, Angola';
    var heroAddress = Utils.$('#hero-address');
    if (heroAddress) heroAddress.textContent = address;
    var contactAddress = Utils.$('#contact-address');
    if (contactAddress) contactAddress.textContent = address;

    var phonesEl = Utils.$('#contact-phones');
    if (phonesEl) {
      var phones = Array.isArray(church.phones) && church.phones.length
        ? church.phones
        : (church.phone ? [church.phone] : []);
      phonesEl.innerHTML = phones.map(function (phone) {
        var digits = String(phone).replace(/\s+/g, '');
        return '<a class="phone-link" href="tel:' + esc(digits) + '">' + esc(phone) + '</a>';
      }).join('<span class="phone-sep" aria-hidden="true"> · </span>');
    }
    var mail = Utils.$('#contact-email-link');
    if (mail && church.email) {
      mail.textContent = church.email;
      mail.setAttribute('href', 'mailto:' + church.email);
    }
  }

  /* ---------- À propos ---------- */
  function renderAbout() {
    var identity = Utils.$('#identity-list');
    if (identity) {
      var rows = (t('about.identity') || []).slice();
      if (church.templeName) {
        rows = rows.map(function (row) {
          var isTemple = /templo|temple|tempelo/i.test(row.label || '');
          return isTemple ? { label: row.label, value: church.templeName } : row;
        });
      }
      identity.innerHTML = rows.map(function (row) {
        return '<div class="identity-row"><dt>' + esc(row.label) + '</dt><dd>' + esc(row.value) + '</dd></div>';
      }).join('');
    }

    var values = Utils.$('#values-grid');
    if (values) {
      var items = t('about.values') || [];
      values.innerHTML = items.map(function (item, index) {
        return '<article class="card value-card">' +
          '<span class="value-index" aria-hidden="true">0' + (index + 1) + '</span>' +
          '<h4>' + esc(item.title) + '</h4>' +
          '<p>' + esc(item.text) + '</p>' +
          '</article>';
      }).join('');
    }
  }

  /* ---------- Activités ---------- */
  async function renderActivities() {
    var mount = Utils.$('#activities-list');
    if (!mount) return;
    mount.innerHTML = '<p class="empty">' + esc(t('admin.loading')) + '</p>';

    var res = await DataService.select('activites');
    var rows = (res.fallback && Array.isArray(cfg.schedule)) ? cfg.schedule : (res.data || []);
    if (!rows.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('activities.empty')) + '</p>';
      return;
    }
    mount.innerHTML = rows.map(function (a) {
      return '<article class="schedule-item">' +
        '<span class="schedule-day">' + esc(Utils.dayLabel(a.jour)) + '</span>' +
        '<span class="schedule-time">' + esc(Utils.safe(a.heure)) + '</span>' +
        '<span class="schedule-title">' + esc(Utils.safe(a.titre)) + '</span>' +
        '</article>';
    }).join('');
  }

  /* ---------- Annonces ---------- */
  var ANNOUNCEMENT_LIMIT = 3;
  var announcementsExpanded = false;

  function announcementCard(a) {
    var date = Utils.formatDate(a.created_at, currentLang);
    var body = (a.contenu || '').toString().trim();
    return '<article class="announcement card">' +
      '<span class="announcement-dot" aria-hidden="true"></span>' +
      '<div class="announcement-body">' +
        '<h4>' + esc(Utils.safe(a.titre)) + '</h4>' +
        (date ? '<time datetime="' + esc(a.created_at) + '">' + esc(date) + '</time>' : '') +
        (body ? '<p class="announcement-text">' + esc(body).replace(/\n/g, '<br>') + '</p>' : '') +
      '</div></article>';
  }

  async function renderAnnouncements() {
    var mount = Utils.$('#announcements-list');
    if (!mount) return;
    var res = await DataService.select('annonces', { orderBy: 'created_at', ascending: false });
    var rows = res.data || [];
    if (!rows.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('announcements.empty')) + '</p>';
      return;
    }
    var visible = announcementsExpanded ? rows : rows.slice(0, ANNOUNCEMENT_LIMIT);
    var html = visible.map(announcementCard).join('');
    if (rows.length > ANNOUNCEMENT_LIMIT) {
      html += '<button type="button" class="btn btn-ghost-dark btn-sm announcements-more" id="announcements-more">' +
        esc(t(announcementsExpanded ? 'announcements.showLess' : 'announcements.showMore')) + '</button>';
    }
    mount.innerHTML = html;
    var more = Utils.$('#announcements-more');
    if (more) {
      more.addEventListener('click', function () {
        announcementsExpanded = !announcementsExpanded;
        renderAnnouncements();
      });
    }
    if (typeof window.Motion === 'object' && window.Motion && window.Motion.enabled) {
      window.Motion.reveal(mount);
    }
  }

  /* ---------- Départements ---------- */
  async function renderDepartments() {
    var mount = Utils.$('#departments-list');
    if (!mount) return;
    var res = await DataService.select('departements', { orderBy: 'nom' });
    var rows = res.data || [];
    if (!rows.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('departments.empty')) + '</p>';
      return;
    }
    mount.innerHTML = rows.map(function (d) {
      return '<span class="chip">' + esc(Utils.safe(d.nom)) + '</span>';
    }).join('');
  }

  /* ---------- Page « Visitar » (préparer ma visite) et « Proteção » ---------- */
  async function renderVisitPage() {
    var scheduleMount = Utils.$('#visit-schedule');
    if (scheduleMount) {
      scheduleMount.innerHTML = '<p class="empty">' + esc(t('admin.loading')) + '</p>';
      var resS = await DataService.select('activites');
      var rowsS = (resS.fallback && Array.isArray(cfg.schedule)) ? cfg.schedule : (resS.data || []);
      scheduleMount.innerHTML = rowsS.length
        ? rowsS.map(function (a) {
            return '<article class="schedule-item">' +
              '<span class="schedule-day">' + esc(Utils.dayLabel(a.jour)) + '</span>' +
              '<span class="schedule-time">' + esc(Utils.safe(a.heure)) + '</span>' +
              '<span class="schedule-title">' + esc(Utils.safe(a.titre)) + '</span>' +
              '</article>';
          }).join('')
        : '<p class="empty">' + esc(t('activities.empty')) + '</p>';
    }

    var expectMount = Utils.$('#visit-expect');
    if (expectMount) {
      var items = t('visit.expect') || [];
      expectMount.innerHTML = (Array.isArray(items) ? items : []).map(function (item, i) {
        return '<article class="card value-card">' +
          '<span class="value-index" aria-hidden="true">0' + (i + 1) + '</span>' +
          '<h3>' + esc(item.title) + '</h3>' +
          '<p>' + esc(item.text) + '</p>' +
          '</article>';
      }).join('');
    }

    var phones = Utils.$('#visit-phones');
    if (phones) phones.innerHTML = phoneLinks();

    var wa = Utils.$('#visit-whatsapp');
    if (wa) {
      var number = church.whatsapp ? String(church.whatsapp).replace(/[^0-9+]/g, '') : '';
      if (number) {
        wa.innerHTML = '<a class="phone-link" href="https://wa.me/' + esc(number.replace(/^\+/, '')) + '" target="_blank" rel="noopener">' + esc(church.whatsapp) + '</a>';
      } else {
        wa.textContent = t('visit.whatsappSoon');
      }
    }
  }

  function phoneLinks() {
    var list = Array.isArray(church.phones) && church.phones.length
      ? church.phones
      : (church.phone ? [church.phone] : []);
    return list.map(function (phone) {
      var digits = String(phone).replace(/\s+/g, '');
      return '<a class="phone-link" href="tel:' + esc(digits) + '">' + esc(phone) + '</a>';
    }).join('<span class="phone-sep" aria-hidden="true"> · </span>');
  }

  function renderProtectionPage() {
    var mount = Utils.$('#protection-list');
    if (mount) {
      var items = t('protection.principles') || [];
      mount.innerHTML = (Array.isArray(items) ? items : []).map(function (text) {
        return '<li>' + esc(text) + '</li>';
      }).join('');
    }
    var phones = Utils.$('#protection-phones');
    if (phones) phones.innerHTML = phoneLinks();
  }

  function bindVisitForm() {
    var form = Utils.$('#visitForm');
    if (!form) return;
    form.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      var messageEl = Utils.$('#visit-message');
      Utils.hideMessage(messageEl);

      var honeypot = form.querySelector('[name="_gotcha"]');
      if (honeypot && honeypot.value.trim() !== '') {
        Utils.showMessage(messageEl, t('visit.formSuccess'), 'success');
        form.reset();
        return;
      }
      var consent = form.querySelector('[name="consent"]');
      if (consent && !consent.checked) {
        Utils.showMessage(messageEl, t('consent.required'), 'error');
        consent.focus();
        return;
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var payload = {
        type: 'demande',
        cible_id: null,
        cible_nom: t('visit.firstTitle'),
        nom: (form.querySelector('[name="nom"]').value || '').trim(),
        email: (form.querySelector('[name="contact"]').value || '').trim(),
        telephone: '',
        message: (function () {
          var parts = [];
          var text = (form.querySelector('[name="message"]').value || '').trim();
          var day = form.querySelector('[name="date"]').value;
          if (text) parts.push(text);
          if (day) parts.push(t('visit.formDate') + ': ' + day);
          return parts.join(' · ');
        })(),
        statut: 'nouveau'
      };
      var submitBtn = Utils.$('#visit-submit');
      var original = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = t('visit.formSending'); }
      try {
        var ins = DataService.insertPublic || DataService.insert;
        var res = await ins('inscriptions', payload);
        if (res.error) throw res.error;
        Utils.showMessage(messageEl, t('visit.formSuccess'), 'success');
        form.reset();
      } catch (err) {
        console.error(err);
        Utils.showMessage(messageEl, t('visit.formError'), 'error');
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = original || t('visit.formSend'); }
      }
    });
  }

  /* ---------- Page « Pedidos » (prière, visite, conseil, action sociale…) ---------- */
  async function renderRequestsPage() {
    var form = Utils.$('#requestForm');
    if (!form) return;
    // liste des sujets (traduits selon la langue)
    var select = Utils.$('#request-type');
    if (select) {
      var types = t('requests.types') || {};
      var keys = ['priere', 'visite', 'conseil', 'action', 'autre'];
      var current = select.value;
      select.innerHTML = '<option value="">' + esc(t('requests.chooseType')) + '</option>' +
        keys.map(function (k) {
          return '<option value="' + esc(k) + '">' + esc(types[k] || k) + '</option>';
        }).join('');
      if (current) select.value = current;
    }
    var note = Utils.$('#request-note');
    if (note) note.textContent = t('requests.privacyNote');
  }

  function bindRequestForm() {
    var form = Utils.$('#requestForm');
    if (!form) return;
    renderRequestsPage();

    form.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      var messageEl = Utils.$('#request-message');
      Utils.hideMessage(messageEl);

      var honeypot = form.querySelector('[name="_gotcha"]');
      if (honeypot && honeypot.value.trim() !== '') {
        Utils.showMessage(messageEl, t('requests.success'), 'success');
        form.reset();
        return;
      }
      var consent = form.querySelector('[name="consent"]');
      if (consent && !consent.checked) {
        Utils.showMessage(messageEl, t('consent.required'), 'error');
        consent.focus();
        return;
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var select = Utils.$('#request-type');
      var typeLabel = select && select.value
        ? ((select.options[select.selectedIndex] || {}).text || select.value)
        : '';
      var payload = {
        type: 'demande',
        cible_id: null,
        cible_nom: typeLabel,
        nom: (form.querySelector('[name="nom"]').value || '').trim(),
        email: (form.querySelector('[name="email"]').value || '').trim(),
        telephone: (form.querySelector('[name="telephone"]').value || '').trim(),
        message: (form.querySelector('[name="message"]').value || '').trim(),
        statut: 'nouveau'
      };
      if (!payload.nom) {
        Utils.showMessage(messageEl, t('requests.error'), 'error');
        return;
      }

      var submitBtn = Utils.$('#request-submit');
      var original = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = t('requests.sending'); }
      try {
        var ins = DataService.insertPublic || DataService.insert;
        var res = await ins('inscriptions', payload);
        if (res.error) throw res.error;
        Utils.showMessage(messageEl, t('requests.success'), 'success');
        form.reset();
        if (select) select.selectedIndex = 0;
      } catch (err) {
        console.error(err);
        Utils.showMessage(messageEl, t('requests.error'), 'error');
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = original || t('requests.send'); }
      }
    });
  }

  /* ---------- Pages Événements et Groupes ---------- */
  var EVENTS_PAGE_LIMIT = 6;

  function parseEventDate(row) {
    if (!row || !row.date_event) return null;
    var d = new Date(row.date_event + 'T00:00:00');
    return isNaN(d.getTime()) ? null : d;
  }

  function todayStart() {
    var n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }

  function monthShort(d) {
    try {
      return d.toLocaleDateString(currentLang === 'fr' ? 'fr-FR' : 'pt-PT', { month: 'short' })
        .replace(/\./g, '').toUpperCase();
    } catch (e) {
      return String(d.getMonth() + 1);
    }
  }

  function eventCard(row, isPast) {
    var d = parseEventDate(row);
    var dateLabel = d ? Utils.formatDate(row.date_event, currentLang) : t('events.dateTbd');
    var desc = (row.description || '').toString().trim();
    var meta = [];
    if (row.heure) meta.push('<li><span class="meta-label">' + esc(t('events.time')) + '</span> ' + esc(row.heure) + '</li>');
    if (row.lieu) meta.push('<li><span class="meta-label">' + esc(t('events.place')) + '</span> ' + esc(row.lieu) + '</li>');
    return '<article class="event-card card' + (isPast ? ' event-past' : '') + '">' +
      '<div class="event-date">' +
        '<span class="event-day">' + esc(d ? String(d.getDate()).padStart(2, '0') : '—') + '</span>' +
        '<span class="event-month">' + esc(d ? monthShort(d) : '') + '</span>' +
        '<span class="event-year">' + esc(d ? d.getFullYear() : dateLabel) + '</span>' +
      '</div>' +
      '<div class="event-body">' +
        '<h3>' + esc(Utils.safe(row.titre)) + '</h3>' +
        (desc ? '<p>' + esc(desc).replace(/\n/g, '<br>') + '</p>' : '') +
        (meta.length ? '<ul class="event-meta">' + meta.join('') + '</ul>' : '') +
        (!isPast && row.id ? '<button type="button" class="btn btn-primary btn-sm event-subscribe" data-event-id="' + esc(row.id) + '" data-event-title="' + esc(Utils.safe(row.titre)) + '">' + esc(t('events.subscribe')) + '</button>' : '') +
      '</div>' +
      '</article>';
  }

  function splitEvents(rows) {
    var today = todayStart();
    var upcoming = [], past = [];
    rows.forEach(function (row) {
      var d = parseEventDate(row);
      if (d && d < today) past.push(row);
      else upcoming.push(row);
    });
    upcoming.sort(function (a, b) {
      var da = parseEventDate(a), db = parseEventDate(b);
      if (!da && !db) return 0;
      if (!da) return 1;
      if (!db) return -1;
      return da - db;
    });
    past.sort(function (a, b) { return parseEventDate(b) - parseEventDate(a); });
    return { upcoming: upcoming, past: past };
  }

  async function renderEventsPage() {
    var mount = Utils.$('#events-list');
    if (!mount) return;
    var res = await DataService.select('evenements', { orderBy: 'date_event' });
    var rows = (res.data || []).filter(function (r) { return r.publie !== false; });
    if (!rows.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('events.empty')) + '</p>';
      return;
    }
    var parts = splitEvents(rows);
    var html = '';
    if (parts.upcoming.length) {
      html += '<h2 class="subhead">' + esc(t('events.upcoming')) + '</h2><div class="events-grid">' +
        parts.upcoming.map(function (r) { return eventCard(r, false); }).join('') + '</div>';
    }
    if (parts.past.length) {
      html += '<h2 class="subhead">' + esc(t('events.past')) + '</h2><div class="events-grid">' +
        parts.past.map(function (r) { return eventCard(r, true); }).join('') + '</div>';
    }
    mount.innerHTML = html;
    bindSubscribeButtons(mount, 'evenement');
    if (window.Motion && window.Motion.enabled) window.Motion.reveal(mount);
  }

  function groupCard(row) {
    var desc = (row.description || '').toString().trim();
    var meta = [];
    if (row.horaire) meta.push('<li><span class="meta-label">' + esc(t('groups.meeting')) + '</span> ' + esc(row.horaire) + '</li>');
    if (row.lieu) meta.push('<li><span class="meta-label">' + esc(t('groups.place')) + '</span> ' + esc(row.lieu) + '</li>');
    if (row.responsable) meta.push('<li><span class="meta-label">' + esc(t('groups.leader')) + '</span> ' + esc(row.responsable) + '</li>');
    return '<article class="group-card card">' +
      '<h3>' + esc(Utils.safe(row.nom)) + '</h3>' +
      (desc ? '<p>' + esc(desc).replace(/\n/g, '<br>') + '</p>' : '') +
      (meta.length ? '<ul class="event-meta">' + meta.join('') + '</ul>' : '') +
      (row.id ? '<button type="button" class="btn btn-primary btn-sm group-subscribe" data-group-id="' + esc(row.id) + '" data-group-name="' + esc(Utils.safe(row.nom)) + '">' + esc(t('groups.subscribe')) + '</button>' : '') +
      '</article>';
  }

  async function renderGroupsPage() {
    var mount = Utils.$('#groups-list');
    if (!mount) return;
    var res = await DataService.select('groupes', { orderBy: 'nom' });
    var rows = (res.data || []).filter(function (r) { return r.publie !== false; });
    if (!rows.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('groups.empty')) + '</p>';
      return;
    }
    mount.innerHTML = '<div class="groups-grid">' + rows.map(groupCard).join('') + '</div>';
    bindSubscribeButtons(mount, 'groupe');
    if (window.Motion && window.Motion.enabled) window.Motion.reveal(mount);
  }

  function bindSubscribeButtons(root, type) {
    var selector = type === 'evenement' ? '.event-subscribe' : '.group-subscribe';
    var titleKey = type === 'evenement' ? 'inscription.formTitleEvent' : 'inscription.formTitleGroup';
    Utils.$$(selector, root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute(type === 'evenement' ? 'data-event-id' : 'data-group-id');
        var label = btn.getAttribute(type === 'evenement' ? 'data-event-title' : 'data-group-name');
        openInscription({ title: t(titleKey), type: type, cibleId: id, cibleNom: label });
      });
    });
  }

  /* Fenêtre d'inscription (événements et groupes) */
  function inscriptionEls() {
    return {
      overlay: Utils.$('#inscription-overlay'),
      panel: Utils.$('#inscription-panel'),
      form: Utils.$('#inscriptionForm'),
      title: Utils.$('#inscription-title'),
      lead: Utils.$('#inscription-lead'),
      message: Utils.$('#inscription-message'),
      cibleId: Utils.$('#inscription-cible-id'),
      cibleNom: Utils.$('#inscription-cible-nom')
    };
  }

  function applyInscriptionLabels() {
    var els = inscriptionEls();
    if (!els.form) return;
    Utils.$$('[data-insc]', els.form).forEach(function (el) {
      var val = t(el.getAttribute('data-insc'));
      if (typeof val === 'string') el.textContent = val;
    });
    var lead = Utils.$('#inscription-lead');
    if (lead) lead.textContent = t('inscription.formLead');
    if (els.form) {
      var sendBtn = Utils.$('#inscription-submit');
      if (sendBtn) sendBtn.textContent = t('inscription.send');
      var closeBtn = Utils.$('#inscription-close');
      if (closeBtn) closeBtn.textContent = t('inscription.close');
    }
  }

  function openInscription(opts) {
    var els = inscriptionEls();
    if (!els.form || !els.overlay) return;
    els.title.textContent = opts.title;
    els.cibleId.value = opts.cibleId || '';
    els.cibleNom.value = opts.cibleNom || '';
    var form = els.form;
    form.querySelector('[name="type"]').value = opts.type;
    // remplit la liste déroulante si présente (page agenda / groupes)
    var select = Utils.$('#inscription-target');
    if (select) {
      var current = select.querySelector('option[value="' + String(opts.cibleId) + '"]');
      if (current) select.value = opts.cibleId;
      var label = Utils.$('#inscription-target-label');
      if (label) label.textContent = opts.type === 'evenement' ? t('inscription.chooseEvent') : t('inscription.chooseGroup');
    }
    applyInscriptionLabels();
    Utils.hideMessage(els.message);
    els.overlay.hidden = false;
    document.body.classList.add('modal-open');
    var first = form.querySelector('input[name="nom"]');
    if (first) first.focus();
  }

  function closeInscription() {
    var els = inscriptionEls();
    if (!els.overlay) return;
    els.overlay.hidden = true;
    document.body.classList.remove('modal-open');
  }

  function bindInscription() {
    var els = inscriptionEls();
    if (!els.form || !els.overlay) return;

    Utils.$$('[data-inscription-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var type = btn.getAttribute('data-type');
        openInscription({ title: t(type === 'evenement' ? 'inscription.formTitleEvent' : 'inscription.formTitleGroup'), type: type, cibleId: '', cibleNom: '' });
      });
    });

    Utils.$$('.inscription-close').forEach(function (btn) {
      btn.addEventListener('click', closeInscription);
    });

    els.overlay.addEventListener('click', function (ev) {
      if (ev.target === els.overlay) closeInscription();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !els.overlay.hidden) closeInscription();
    });

    els.form.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      var messageEl = els.message;
      Utils.hideMessage(messageEl);

      var honeypot = els.form.querySelector('[name="_gotcha"]');
      if (honeypot && honeypot.value.trim() !== '') {
        Utils.showMessage(messageEl, t('inscription.success'), 'success');
        els.form.reset();
        return;
      }
      var consent = els.form.querySelector('[name="consent"]');
      if (consent && !consent.checked) {
        Utils.showMessage(messageEl, t('consent.required'), 'error');
        consent.focus();
        return;
      }
      if (!els.form.checkValidity()) {
        els.form.reportValidity();
        return;
      }

      var select = Utils.$('#inscription-target');
      var type = els.form.querySelector('[name="type"]').value || 'groupe';
      var payload = {
        type: type,
        cible_id: null,
        cible_nom: (select && select.value ? ((select.options[select.selectedIndex] || {}).text || '') : '') || els.cibleNom.value || '',
        nom: (els.form.querySelector('[name="nom"]').value || '').trim(),
        email: (els.form.querySelector('[name="email"]').value || '').trim(),
        telephone: (els.form.querySelector('[name="telephone"]').value || '').trim(),
        message: (els.form.querySelector('[name="message"]').value || '').trim(),
        statut: 'nouveau'
      };
      if (select && select.value) payload.cible_id = select.value;
      else if (els.cibleId.value) payload.cible_id = els.cibleId.value;

      var sendBtn = Utils.$('#inscription-submit');
      var original = sendBtn ? sendBtn.textContent : '';
      if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = t('inscription.sending'); }
      try {
        var ins = DataService.insertPublic || DataService.insert;
        var res = await ins('inscriptions', payload);
        if (res.error) throw res.error;
        Utils.showMessage(messageEl, t('inscription.success'), 'success');
        els.form.reset();
        if (select) select.selectedIndex = 0;
      } catch (err) {
        console.error(err);
        Utils.showMessage(messageEl, t('inscription.error'), 'error');
      } finally {
        if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = original || t('inscription.send'); }
      }
    });
  }

  async function fillInscriptionSelect(collection, select, labelFn) {
    if (!select) return;
    var res = await DataService.select(collection, { orderBy: collection === 'evenements' ? 'date_event' : 'nom' });
    var rows = (res.data || []).filter(function (r) { return r.publie !== false; });
    select.innerHTML = '<option value="">' + esc(t('inscription.chooseEvent')) + '</option>' +
      rows.map(function (r) { return '<option value="' + esc(r.id) + '">' + esc(labelFn(r)) + '</option>'; }).join('');
  }

  /* ---------- Galerie ---------- */
  function renderGallery() {
    var mount = Utils.$('#gallery-grid');
    if (!mount) return;
    var items = t('gallery.items') || [];
    mount.innerHTML = items.map(function (item, i) {
      return '<article class="gallery-card gallery-' + (i + 1) + '">' +
        '<div class="gallery-art" aria-hidden="true"></div>' +
        '<h4>' + esc(item.title) + '</h4>' +
        '<p>' + esc(item.text) + '</p>' +
        '</article>';
    }).join('');
  }

  /* ---------- Contact ---------- */
  function bindContactForm() {
    var form = Utils.$('#contactForm');
    if (!form) return;
    var messageEl = Utils.$('#form-message');
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      // honeypot : si rempli, on ignore silencieusement
      var honeypot = form.querySelector('[name="_gotcha"]');
      if (honeypot && honeypot.value.trim() !== '') {
        Utils.showMessage(messageEl, t('contact.success'), 'success');
        form.reset();
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var endpoint = (cfg.contactForm && cfg.contactForm.endpoint) || '';
      var formLang = form.querySelector('[name="lang"]');
      if (formLang) formLang.value = currentLang;
      if (!endpoint) {
        Utils.showMessage(messageEl, t('contact.error'), 'error');
        return;
      }

      var originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('contact.sending');
      }

      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) throw new Error('server');
          Utils.showMessage(messageEl, t('contact.success'), 'success');
          form.reset();
        })
        .catch(function () {
          Utils.showMessage(messageEl, t('contact.error'), 'error');
        })
        .then(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel || t('contact.send');
          }
        });
    });
  }

  /* ---------- Navigation mobile ---------- */
  function bindNav() {
    var toggle = Utils.$('#nav-toggle');
    var nav = Utils.$('#primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function bindLang() {
    Utils.$$('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.dataset.lang);
      });
    });
  }

  function bindYear() {
    var year = Utils.$('#footer-year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------- Init ---------- */
  window.onLanguageChange = function () {
    applyStaticTranslations();
    renderActivities();
    renderAnnouncements();
    renderDepartments();
    renderDonations();
    refreshSecondaryPages();
  };

  async function renderHomeEvents() {
    var mount = Utils.$('#home-events');
    if (!mount) return;
    var res = await DataService.select('evenements', { orderBy: 'date_event' });
    var rows = (res.data || []).filter(function (r) { return r.publie !== false; });
    var parts = splitEvents(rows);
    var upcoming = parts.upcoming.slice(0, 3);
    if (!upcoming.length) {
      mount.innerHTML = '<p class="empty">' + esc(t('events.empty')) + '</p>';
      return;
    }
    mount.innerHTML = upcoming.map(function (r) { return eventCard(r, false); }).join('');
    if (window.Motion && window.Motion.enabled) window.Motion.reveal(mount);
  }

  function renderFooterContact() {
    var footerPhones = Utils.$('#footer-phones');
    if (footerPhones) {
      var extra = '';
      if (church.whatsapp) {
        var waNumber = String(church.whatsapp).replace(/[^0-9+]/g, '').replace(/^\+/, '');
        if (waNumber) {
          extra = '<span class="phone-sep" aria-hidden="true"> · </span>' +
            '<a class="phone-link" href="https://wa.me/' + esc(waNumber) + '" target="_blank" rel="noopener">WhatsApp ' + esc(church.whatsapp) + '</a>';
        }
      }
      footerPhones.innerHTML = phoneLinks() + extra;
    }
    var footerAddress = Utils.$('#footer-address');
    if (footerAddress && church.address) footerAddress.textContent = church.address;
  }

  function refreshSecondaryPages() {
    if (Utils.$('#home-events')) renderHomeEvents();
    renderFooterContact();
    var isEvents = !!Utils.$('#events-list');
    var isGroups = !!Utils.$('#groups-list');
    if (isEvents) {
      document.title = t('events.title') + ' — Templo Árvore da Vida';
      renderEventsPage();
    }
    if (isGroups) {
      document.title = t('groups.title') + ' — Templo Árvore da Vida';
      renderGroupsPage();
    }
    var target = Utils.$('#inscription-target');
    if (target) {
      var type = (target.getAttribute('data-type') || 'groupe');
      if (type === 'evenement') {
        fillInscriptionSelect('evenements', target, function (r) {
          var d = parseEventDate(r);
          return (d ? Utils.formatDate(r.date_event, currentLang) + ' — ' : '') + Utils.safe(r.titre);
        });
      } else {
        fillInscriptionSelect('groupes', target, function (r) { return Utils.safe(r.nom); });
      }
    }
    if (Utils.$('#inscriptionForm')) applyInscriptionLabels();
    if (Utils.$('#requestForm')) {
      document.title = t('requests.title') + ' — Templo Árvore da Vida';
      renderRequestsPage();
    }
    if (Utils.$('#visit-schedule')) {
      document.title = t('visit.title') + ' — Templo Árvore da Vida';
      renderVisitPage();
    }
    if (Utils.$('#protection-list')) {
      document.title = t('protection.title') + ' — Templo Árvore da Vida';
      renderProtectionPage();
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    currentLang = initialLang();
    applyStaticTranslations();
    bindLang();
    bindLangPicker();
    bindNav();
    bindYear();
    bindContactForm();
    bindInscription();
    bindRequestForm();
    bindVisitForm();
    renderActivities();
    renderAnnouncements();
    renderDepartments();
    refreshSecondaryPages();
    renderHomeEvents();
    renderFooterContact();
  });
})();
