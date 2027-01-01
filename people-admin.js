// people-admin.js — registre central des personnes.
(function () {
  'use strict';
  var IDS = ['5e911b42-94ae-4146-98dc-19e34a1fe6be', '54012610-365c-4693-9fc0-598c6f809e9e'];
  var editing = null, user = null;
  var db = function () { return window.supabaseClient; };
  var esc = Utils.escapeHtml;
  function note(id, value, type) {
    var el = document.getElementById(id);
    if (el) { el.hidden = false; el.className = 'form-message ' + (type || ''); el.textContent = value; }
  }
  async function load() {
    var auth = await db().auth.getUser();
    user = auth.data && auth.data.user;
    if (auth.error || !user || IDS.indexOf(user.id) < 0) throw new Error('Accès réservé aux comptes administratifs autorisés.');
    var pair = await Promise.all([
      db().from('personnes').select('id,nom_complet,nom_affichage,email_contact,telephone,statut_dossier').order('nom_complet'),
      db().from('comptes_personnes').select('user_id,personne_id,actif')
    ]);
    if (pair[0].error) throw pair[0].error;
    if (pair[1].error) throw pair[1].error;
    return { people: pair[0].data || [], links: pair[1].data || [] };
  }
  async function render() {
    if (!db()) return '<section class="panel"><h2 class="panel-title">Registre des personnes</h2><p>Supabase indisponible.</p></section>';
    var data = await load(), ownEmail = String(user.email || '').trim().toLowerCase();
    var ownLinked = data.links.some(function (x) { return x.user_id === user.id && x.actif; });
    var byPerson = {};
    data.links.forEach(function (x) { if (x.actif) byPerson[x.personne_id] = true; });
    var rows = data.people.map(function (p) {
      var canLink = !byPerson[p.id] && !ownLinked && !!user.email_confirmed_at &&
        String(p.email_contact || '').trim().toLowerCase() === ownEmail;
      return '<li class="row crud-row"><span class="row-main"><strong>' + esc(p.nom_affichage || p.nom_complet) +
        '</strong><br><span class="cell-departement">' + esc(p.email_contact || 'Sans e-mail') + ' · ' +
        esc(p.telephone || 'Sans téléphone') + ' · ' + esc(p.statut_dossier) + ' · ' +
        (byPerson[p.id] ? 'Compte associé' : 'Sans compte associé') + '</span></span><span class="row-actions">' +
        '<button type="button" class="btn-mini" data-edit-person="' + esc(p.id) + '">Modifier</button>' +
        (canLink ? '<button type="button" class="btn-mini" data-link-person="' + esc(p.id) + '">Lier mon compte</button>' : '') +
        '</span></li>';
    }).join('') || '<li class="empty">Aucune personne enregistrée.</li>';
    var item = editing && editing !== 'new' ? data.people.find(function (p) { return p.id === editing; }) : null;
    var form = editing ? '<form id="person-form" class="crud-form card">' +
      '<div class="field"><label for="person-name">Nom complet *</label><input id="person-name" required maxlength="200" value="' + esc(item ? item.nom_complet : '') + '"></div>' +
      '<div class="field"><label for="person-display">Nom d’affichage</label><input id="person-display" maxlength="200" value="' + esc(item ? item.nom_affichage || '' : '') + '"></div>' +
      '<div class="field"><label for="person-email">E-mail de contact</label><input id="person-email" type="email" maxlength="254" value="' + esc(item ? item.email_contact || '' : '') + '"></div>' +
      '<div class="field"><label for="person-phone">Téléphone</label><input id="person-phone" maxlength="40" value="' + esc(item ? item.telephone || '' : '') + '"></div>' +
      '<div class="field"><label for="person-status">État du dossier</label><select id="person-status">' +
      ['actif','inactif','archive'].map(function (v) { return '<option value="' + v + '"' + ((item ? item.statut_dossier : 'actif') === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') +
      '</select></div><div class="crud-actions"><button class="btn btn-primary btn-sm" type="submit">Enregistrer</button><button class="btn btn-ghost-dark btn-sm" type="button" id="person-cancel">Annuler</button></div><p id="person-message" class="form-message" hidden></p></form>' : '';
    return '<section class="panel"><h2 class="panel-title">Registre central des personnes</h2>' +
      '<p class="inscriptions-note">Une fiche personnelle est indépendante du compte utilisateur et ne confère aucune fonction ni autorité.</p>' +
      '<div class="panel-head"><button type="button" class="btn btn-primary btn-sm" id="person-new">+ Ajouter une personne</button></div>' +
      form + '<ul class="rows" id="people-rows">' + rows + '</ul></section>' +
      '<section class="panel"><h2 class="panel-title">Liaison du compte connecté</h2><p>' +
      (user.email_confirmed_at ? 'Seule une fiche dont l’e-mail correspond exactement à l’adresse vérifiée du compte peut être liée.' : 'Vérifie d’abord l’adresse e-mail du compte avant toute liaison.') +
      '</p><p class="cell-departement">Compte : ' + esc(user.email || '—') + '</p></section>';
  }
  function bind() {
    var add = document.getElementById('person-new');
    if (add) add.onclick = function () { editing = 'new'; window.refreshContent(); };
    var cancel = document.getElementById('person-cancel');
    if (cancel) cancel.onclick = function () { editing = null; window.refreshContent(); };
    var form = document.getElementById('person-form');
    if (form) form.onsubmit = async function (e) {
      e.preventDefault();
      var payload = {
        nom_complet: document.getElementById('person-name').value.trim(),
        nom_affichage: document.getElementById('person-display').value.trim() || null,
        email_contact: document.getElementById('person-email').value.trim().toLowerCase() || null,
        telephone: document.getElementById('person-phone').value.trim() || null,
        statut_dossier: document.getElementById('person-status').value
      };
      if (!payload.nom_complet) return note('person-message','Le nom complet est obligatoire.','error');
      var res = editing === 'new' ? await db().from('personnes').insert(payload) : await db().from('personnes').update(payload).eq('id',editing);
      if (res.error) return note('person-message',res.error.message,'error');
      editing = null; window.refreshContent();
    };
    var list = document.getElementById('people-rows');
    if (list) list.onclick = async function (e) {
      var edit = e.target.closest('[data-edit-person]');
      if (edit) { editing = edit.getAttribute('data-edit-person'); window.refreshContent(); return; }
      var button = e.target.closest('[data-link-person]');
      if (!button) return;
      if (!window.confirm('Lier ton compte à cette fiche uniquement si elle t’appartient et si son e-mail correspond à ton adresse vérifiée ?')) return;
      var auth = await db().auth.getUser(), u = auth.data && auth.data.user, personId = button.getAttribute('data-link-person');
      if (auth.error || !u || u.id !== user.id || !u.email_confirmed_at) return window.alert('Vérification du compte impossible.');
      var person = await db().from('personnes').select('id,email_contact').eq('id',personId).single();
      if (person.error || String(person.data.email_contact || '').trim().toLowerCase() !== String(u.email || '').trim().toLowerCase()) return window.alert('L’adresse vérifiée ne correspond pas à cette fiche.');
      var existing = await db().from('comptes_personnes').select('user_id,personne_id').or('user_id.eq.' + u.id + ',personne_id.eq.' + personId);
      if (existing.error) return window.alert(existing.error.message);
      if ((existing.data || []).length) return window.alert('Ce compte ou cette fiche est déjà associé.');
      var inserted = await db().from('comptes_personnes').insert({user_id:u.id,personne_id:personId,lie_par:u.id,actif:true});
      if (inserted.error) return window.alert(inserted.error.message);
      window.refreshContent();
    };
  }
  async function dashboardSummary() {
    if (!db()) return '';
    var r = await Promise.all([
      db().from('structures').select('id',{count:'exact',head:true}),
      db().from('personnes').select('id',{count:'exact',head:true})
    ]);
    var structures = r[0].error ? '—' : r[0].count;
    var people = r[1].error ? '—' : r[1].count;
    return '<section class="panel"><h2 class="panel-title">Organisation institutionnelle</h2><div class="stats-grid">' +
      '<div class="stat-card"><span class="stat-value">' + esc(structures) + '</span><span class="stat-label">Structures enregistrées</span></div>' +
      '<div class="stat-card"><span class="stat-value">' + esc(people) + '</span><span class="stat-label">Personnes au registre</span></div></div></section>';
  }
  window.PeopleAdmin = { render:render, bind:bind, dashboardSummary:dashboardSummary };
})();