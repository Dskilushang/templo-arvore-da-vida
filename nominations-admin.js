// nominations-admin.js — registre officiel des nominations et catalogue des fonctions.
(function () {
  'use strict';

  var LEADERSHIP_UID = '5e911b42-94ae-4146-98dc-19e34a1fe6be';
  var user = null;
  var esc = Utils.escapeHtml;

  function message(id, value, type) {
    var el = document.getElementById(id);
    if (el) {
      el.hidden = false;
      el.className = 'form-message ' + (type || '');
      el.textContent = value;
    }
  }

  async function load() {
    var auth = await window.supabaseClient.auth.getUser();
    user = auth.data && auth.data.user;
    if (auth.error || !user || user.id !== LEADERSHIP_UID) {
      throw new Error('Accès réservé au compte du Leadership visionnaire.');
    }

    var results = await Promise.all([
      window.supabaseClient.from('personnes')
        .select('id,nom_complet,nom_affichage,statut_dossier')
        .eq('statut_dossier', 'actif').order('nom_complet'),
      window.supabaseClient.from('structures')
        .select('id,nom,slug,statut').eq('statut', 'active').order('nom'),
      window.supabaseClient.from('fonctions')
        .select('id,structure_id,code,intitule,nature,actif')
        .eq('actif', true).order('intitule'),
      window.supabaseClient.from('nominations')
        .select('id,personne_id,structure_id,fonction_id,statut,date_decision,date_debut,date_fin,reference_acte,motif')
        .order('created_at', { ascending: false })
    ]);
    results.forEach(function (r) { if (r.error) throw r.error; });
    return {
      people: results[0].data || [],
      structures: results[1].data || [],
      functions: results[2].data || [],
      nominations: results[3].data || []
    };
  }

  function options(rows, valueKey, labelFn, emptyLabel) {
    return '<option value="">' + esc(emptyLabel || '— Choisir —') + '</option>' +
      rows.map(function (row) {
        return '<option value="' + esc(row[valueKey]) + '">' + esc(labelFn(row)) + '</option>';
      }).join('');
  }

  function render() {
    return load().then(function (data) {
      var peopleById = {}, structuresById = {}, functionsById = {};
      data.people.forEach(function (x) { peopleById[x.id] = x; });
      data.structures.forEach(function (x) { structuresById[x.id] = x; });
      data.functions.forEach(function (x) { functionsById[x.id] = x; });

      var peopleOptions = options(data.people, 'id', function (p) {
        return p.nom_affichage || p.nom_complet;
      }, 'Sélectionner une personne');
      var structureOptions = options(data.structures, 'id', function (s) { return s.nom; }, 'Sélectionner une structure');
      var functionOptions = options(data.functions, 'id', function (f) {
        var structure = structuresById[f.structure_id];
        return f.intitule + (structure ? ' — ' + structure.nom : '');
      }, 'Sélectionner une fonction');

      var rows = data.nominations.map(function (n) {
        var p = peopleById[n.personne_id];
        var s = structuresById[n.structure_id];
        var f = functionsById[n.fonction_id];
        return '<li class="row crud-row"><span class="row-main"><strong>' +
          esc(p ? (p.nom_affichage || p.nom_complet) : 'Personne indisponible') +
          '</strong><br><span class="cell-departement">' +
          esc(f ? f.intitule : 'Fonction') + ' · ' + esc(s ? s.nom : 'Structure') +
          '<br>Statut : ' + esc(n.statut) +
          (n.date_decision ? ' · Décision : ' + esc(n.date_decision.slice(0, 10)) : '') +
          (n.date_debut ? ' · Prise d’effet : ' + esc(n.date_debut) : '') +
          (n.date_fin ? ' · Fin : ' + esc(n.date_fin) : '') +
          (n.reference_acte ? '<br>Référence : ' + esc(n.reference_acte) : '') +
          (n.motif ? '<br>Motif : ' + esc(n.motif) : '') +
          '</span></span></li>';
      }).join('') || '<li class="empty">Aucune nomination enregistrée.</li>';

      var functionRows = data.functions.map(function (f) {
        var s = structuresById[f.structure_id];
        return '<li class="row"><span class="row-main"><strong>' + esc(f.intitule) +
          '</strong><br><span class="cell-departement">' + esc(s ? s.nom : 'Structure') +
          ' · ' + esc(f.nature) + ' · Code : ' + esc(f.code) + '</span></span></li>';
      }).join('') || '<li class="empty">Aucune fonction active dans le catalogue.</li>';

      return '<section class="panel">' +
        '<h2 class="panel-title">Nouvelle nomination officielle</h2>' +
        '<p class="inscriptions-note">Seul le Leadership visionnaire peut enregistrer une décision de nomination. Une nomination créée ici est enregistrée comme active et porte la décision du compte connecté.</p>' +
        '<form id="nomination-form" class="crud-form card">' +
          '<div class="field"><label for="nom-person">Personne *</label><select id="nom-person" required>' + peopleOptions + '</select></div>' +
          '<div class="field"><label for="nom-structure">Structure *</label><select id="nom-structure" required>' + structureOptions + '</select></div>' +
          '<div class="field"><label for="nom-function">Fonction *</label><select id="nom-function" required>' + functionOptions + '</select></div>' +
          '<div class="field"><label for="nom-start">Date de prise d’effet</label><input id="nom-start" type="date"></div>' +
          '<div class="field"><label for="nom-end">Date de fin (facultative)</label><input id="nom-end" type="date"></div>' +
          '<div class="field"><label for="nom-reference">Référence de l’acte / décision</label><input id="nom-reference" maxlength="160" placeholder="Ex. Décision du Leadership — 2027/01"></div>' +
          '<div class="field"><label for="nom-motif">Motif / observations</label><textarea id="nom-motif" rows="3" maxlength="2000"></textarea></div>' +
          '<div class="crud-actions"><button class="btn btn-primary btn-sm" type="submit">Enregistrer la nomination</button></div>' +
          '<p id="nomination-message" class="form-message" hidden></p>' +
        '</form>' +
      '</section>' +
      '<section class="panel"><h2 class="panel-title">Catalogue des fonctions</h2>' +
        '<p class="inscriptions-note">Définis d’abord une fonction dans sa structure. L’ajout au catalogue ne constitue pas une nomination et ne désigne aucune personne.</p>' +
        '<form id="function-form" class="crud-form card">' +
          '<div class="field"><label for="function-structure">Structure *</label><select id="function-structure" required>' + structureOptions + '</select></div>' +
          '<div class="field"><label for="function-title">Intitulé de la fonction *</label><input id="function-title" maxlength="160" required></div>' +
          '<div class="field"><label for="function-nature">Nature *</label><select id="function-nature" required>' +
            '<option value="spirituelle">Spirituelle</option><option value="administrative">Administrative</option>' +
            '<option value="operationnelle">Opérationnelle</option><option value="autre">Autre</option>' +
          '</select></div>' +
          '<div class="field"><label for="function-description">Description</label><textarea id="function-description" rows="2" maxlength="1000"></textarea></div>' +
          '<div class="crud-actions"><button class="btn btn-primary btn-sm" type="submit">Ajouter au catalogue</button></div>' +
          '<p id="function-message" class="form-message" hidden></p>' +
        '</form><ul class="rows">' + functionRows + '</ul>' +
      '</section>' +
      '<section class="panel"><h2 class="panel-title">Historique des nominations</h2>' +
        '<ul class="rows">' + rows + '</ul>' +
      '</section>';
    });
  }

  function slugify(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 48);
  }

  function bind() {
    var functionForm = document.getElementById('function-form');
    if (functionForm) functionForm.onsubmit = async function (event) {
      event.preventDefault();
      var title = document.getElementById('function-title').value.trim();
      var structureId = document.getElementById('function-structure').value;
      var code = slugify(title);
      if (!title || !structureId || !code) return message('function-message', 'Structure et intitulé obligatoires.', 'error');

      var duplicate = await window.supabaseClient.from('fonctions')
        .select('id').eq('structure_id', structureId).eq('code', code).maybeSingle();
      if (duplicate.error) return message('function-message', duplicate.error.message, 'error');
      if (duplicate.data) return message('function-message', 'Une fonction portant ce code existe déjà dans cette structure.', 'error');

      var result = await window.supabaseClient.from('fonctions').insert({
        structure_id: structureId,
        code: code,
        intitule: title,
        nature: document.getElementById('function-nature').value,
        description: document.getElementById('function-description').value.trim() || null,
        actif: true
      });
      if (result.error) return message('function-message', result.error.message, 'error');
      window.refreshContent();
    };

    var nominationForm = document.getElementById('nomination-form');
    if (nominationForm) nominationForm.onsubmit = async function (event) {
      event.preventDefault();
      var personId = document.getElementById('nom-person').value;
      var structureId = document.getElementById('nom-structure').value;
      var functionId = document.getElementById('nom-function').value;
      var start = document.getElementById('nom-start').value || null;
      var end = document.getElementById('nom-end').value || null;
      var reference = document.getElementById('nom-reference').value.trim() || null;
      var motif = document.getElementById('nom-motif').value.trim() || null;
      if (!personId || !structureId || !functionId) {
        return message('nomination-message', 'Personne, structure et fonction sont obligatoires.', 'error');
      }
      if (start && end && end < start) {
        return message('nomination-message', 'La date de fin doit être postérieure ou égale à la date de prise d’effet.', 'error');
      }
      var confirmed = window.confirm('Confirmer l’enregistrement de cette nomination officielle au nom du Leadership visionnaire ?');
      if (!confirmed) return;

      var result = await window.supabaseClient.from('nominations').insert({
        personne_id: personId,
        structure_id: structureId,
        fonction_id: functionId,
        statut: 'active',
        autorite_decision_user_id: user.id,
        date_decision: new Date().toISOString(),
        date_debut: start,
        date_fin: end,
        reference_acte: reference,
        motif: motif,
        cree_par: user.id
      });
      if (result.error) return message('nomination-message', result.error.message, 'error');
      window.refreshContent();
    };
  }

  window.NominationsAdmin = { render: render, bind: bind };
})();