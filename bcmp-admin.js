// bcmp-admin.js — administration institutionnelle du BCMP.
(function () {
  'use strict';
  var LEADERSHIP_ID = '5e911b42-94ae-4146-98dc-19e34a1fe6be';
  var esc = Utils.escapeHtml;

  function client() { return window.supabaseClient; }
  function message(id, text, kind) {
    var el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    el.className = 'form-message ' + (kind || '');
    el.textContent = text;
  }

  async function render() {
    if (!client()) return '<section class="panel"><h2 class="panel-title">BCMP</h2><p>Connexion Supabase indisponible. Le mode démonstration ne peut pas gérer les structures institutionnelles.</p></section>';
    var session = await client().auth.getSession();
    var user = session.data && session.data.session && session.data.session.user;
    if (!user) return '<section class="panel"><p>Session non authentifiée.</p></section>';
    var isLeadership = user.id === LEADERSHIP_ID;

    var structureRes = await client().from('structures').select('id,nom,slug,description,statut').eq('slug','bcmp').single();
    if (structureRes.error) throw structureRes.error;
    var structure = structureRes.data;

    var relationsRes = await client().from('relations_structures').select('structure_source_id,structure_cible_id,type_relation,description,actif').or('structure_source_id.eq.' + structure.id + ',structure_cible_id.eq.' + structure.id).eq('actif',true);
    if (relationsRes.error) throw relationsRes.error;
    var allStructuresRes = await client().from('structures').select('id,nom');
    if (allStructuresRes.error) throw allStructuresRes.error;
    var names = {};
    (allStructuresRes.data || []).forEach(function (s) { names[s.id] = s.nom; });

    var functions = [];
    var people = [];
    var nominations = [];
    if (isLeadership) {
      var fRes = await client().from('fonctions').select('id,code,intitule,nature,description,actif').eq('structure_id',structure.id).order('intitule');
      if (fRes.error) throw fRes.error;
      functions = fRes.data || [];
      var pRes = await client().from('personnes').select('id,nom_complet,nom_affichage,email_contact,statut_dossier').order('nom_complet');
      if (pRes.error) throw pRes.error;
      people = pRes.data || [];
      var nRes = await client().from('nominations').select('id,personne_id,fonction_id,statut,date_decision,date_debut,date_fin,reference_acte').eq('structure_id',structure.id).order('created_at',{ascending:false});
      if (nRes.error) throw nRes.error;
      nominations = nRes.data || [];
    }

    var relationLabels = {
      autorite_hierarchique:'Autorité hiérarchique',
      coordination_operationnelle:'Coordination opérationnelle',
      supervision_spirituelle:'Supervision spirituelle',
      orientation_validation_contenu_spirituel_liturgique:'Orientation et validation des contenus spirituels/liturgiques'
    };
    var relationsHtml = (relationsRes.data || []).map(function (r) {
      return '<li class="row crud-row"><span class="row-main"><strong>' +
        esc(names[r.structure_source_id] || '—') + ' → ' + esc(names[r.structure_cible_id] || '—') +
        '</strong><br><span class="cell-departement">' + esc(relationLabels[r.type_relation] || r.type_relation) +
        ' — ' + esc(r.description) + '</span></span></li>';
    }).join('') || '<li class="empty">Aucune relation active.</li>';

    var functionsHtml = isLeadership
      ? (functions.map(function (f) {
          return '<li class="row crud-row"><span class="row-main"><strong>' + esc(f.intitule) +
            '</strong><br><span class="cell-departement">' + esc(f.code) + ' · ' + esc(f.nature) +
            ' · ' + (f.actif ? 'Active' : 'Inactive') + '</span></span></li>';
        }).join('') || '<li class="empty">Aucune fonction au catalogue.</li>')
      : '<li class="empty">Le catalogue des fonctions est réservé au Leadership visionnaire.</li>';

    var nominationsHtml = isLeadership
      ? (nominations.map(function (n) {
          var p = people.find(function (x) { return x.id === n.personne_id; });
          var f = functions.find(function (x) { return x.id === n.fonction_id; });
          return '<li class="row crud-row"><span class="row-main"><strong>' + esc(p ? (p.nom_affichage || p.nom_complet) : 'Personne non identifiée') +
            ' — ' + esc(f ? f.intitule : 'Fonction') + '</strong><br><span class="cell-departement">' +
            esc(n.statut) + ' · Décision : ' + esc(n.date_decision || '—') +
            (n.reference_acte ? ' · Acte : ' + esc(n.reference_acte) : '') + '</span></span></li>';
        }).join('') || '<li class="empty">Aucune nomination enregistrée pour le BCMP.</li>')
      : '<li class="empty">Les nominations sont consultables uniquement par le Leadership visionnaire.</li>';

    var functionForm = isLeadership
      ? '<section class="panel"><h2 class="panel-title">Ajouter une fonction au catalogue</h2><form id="bcmp-function-form" class="bcmp-form">' +
        '<div class="cf-grid"><div class="cf-field"><label for="bcmp-f-code">Code technique</label><input id="bcmp-f-code" required pattern="[a-z][a-z0-9_]*" placeholder="ex. assistant_realisation"></div>' +
        '<div class="cf-field"><label for="bcmp-f-title">Intitulé</label><input id="bcmp-f-title" required></div>' +
        '<div class="cf-field"><label for="bcmp-f-nature">Nature</label><select id="bcmp-f-nature"><option value="operationnelle">Opérationnelle</option><option value="administrative">Administrative</option><option value="autre">Autre</option></select></div></div>' +
        '<div class="cf-field"><label for="bcmp-f-desc">Description</label><textarea id="bcmp-f-desc" rows="2"></textarea></div>' +
        '<button class="btn btn-primary btn-sm" type="submit">Ajouter la fonction</button><p id="bcmp-function-msg" class="form-message" hidden></p></form></section>'
      : '';

    var nominationForm = isLeadership
      ? '<section class="panel"><h2 class="panel-title">Enregistrer une nomination officielle</h2>' +
        '<p class="inscriptions-note">Cette opération exige une personne déjà inscrite dans le registre et une décision formelle du Leadership. Elle crée une nomination active et journalisée.</p>' +
        (people.length && functions.length
          ? '<form id="bcmp-nomination-form" class="bcmp-form"><div class="cf-grid"><div class="cf-field"><label for="bcmp-person">Personne</label><select id="bcmp-person" required><option value="">Sélectionner…</option>' +
            people.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.nom_affichage || p.nom_complet) + '</option>'; }).join('') +
            '</select></div><div class="cf-field"><label for="bcmp-role">Fonction</label><select id="bcmp-role" required><option value="">Sélectionner…</option>' +
            functions.filter(function (f) { return f.actif; }).map(function (f) { return '<option value="' + esc(f.id) + '">' + esc(f.intitule) + '</option>'; }).join('') +
            '</select></div><div class="cf-field"><label for="bcmp-start">Date de prise de fonction</label><input id="bcmp-start" type="date" required></div><div class="cf-field"><label for="bcmp-act">Référence de l'acte de décision</label><input id="bcmp-act" required placeholder="Référence officielle"></div></div>' +
            '<button class="btn btn-primary btn-sm" type="submit">Enregistrer la décision du Leadership</button><p id="bcmp-nomination-msg" class="form-message" hidden></p></form>'
          : '<p class="empty">Nomination bloquée : il faut d’abord créer/relier le dossier officiel de la personne et disposer d’une fonction active. Aucun profil personnel n’est créé automatiquement à partir d’un compte technique.</p>') +
        '</section>'
      : '';

    return '<section class="panel"><h2 class="panel-title">' + esc(structure.nom) + '</h2><p>' + esc(structure.description) +
      '</p><p class="inscriptions-note">Statut : ' + esc(structure.statut) + ' · Les fonctions du catalogue ne constituent pas des nominations.</p></section>' +
      '<section class="panel"><h2 class="panel-title">Relations institutionnelles</h2><ul class="rows">' + relationsHtml + '</ul></section>' +
      '<section class="panel"><h2 class="panel-title">Catalogue des fonctions</h2><ul class="rows">' + functionsHtml + '</ul></section>' +
      functionForm +
      '<section class="panel"><h2 class="panel-title">Nominations du BCMP</h2><ul class="rows">' + nominationsHtml + '</ul></section>' +
      nominationForm;
  }

  function bind() {
    var ff = document.getElementById('bcmp-function-form');
    if (ff) ff.addEventListener('submit', async function (e) {
      e.preventDefault();
      var session = await client().auth.getSession();
      var uid = session.data.session.user.id;
      var structure = await client().from('structures').select('id').eq('slug','bcmp').single();
      var result = await client().from('fonctions').insert({
        structure_id: structure.data.id,
        code: document.getElementById('bcmp-f-code').value.trim(),
        intitule: document.getElementById('bcmp-f-title').value.trim(),
        nature: document.getElementById('bcmp-f-nature').value,
        description: document.getElementById('bcmp-f-desc').value.trim() || null
      });
      if (result.error) return message('bcmp-function-msg', result.error.message, 'error');
      message('bcmp-function-msg', 'Fonction ajoutée au catalogue.', 'success');
      if (window.refreshContent) window.refreshContent();
    });

    var nf = document.getElementById('bcmp-nomination-form');
    if (nf) nf.addEventListener('submit', async function (e) {
      e.preventDefault();
      var session = await client().auth.getSession();
      var uid = session.data.session.user.id;
      if (uid !== LEADERSHIP_ID) return message('bcmp-nomination-msg', 'Action réservée au Leadership visionnaire.', 'error');
      var structure = await client().from('structures').select('id').eq('slug','bcmp').single();
      var person = document.getElementById('bcmp-person').value;
      var role = document.getElementById('bcmp-role').value;
      var start = document.getElementById('bcmp-start').value;
      var act = document.getElementById('bcmp-act').value.trim();
      if (!person || !role || !start || !act) return message('bcmp-nomination-msg', 'Tous les champs sont obligatoires.', 'error');
      if (!window.confirm('Confirmer que le Leadership visionnaire a officiellement décidé cette nomination ?')) return;
      var result = await client().from('nominations').insert({
        personne_id:person, structure_id:structure.data.id, fonction_id:role,
        statut:'active', autorite_decision_user_id:uid, cree_par:uid,
        date_decision:new Date().toISOString(), date_debut:start, reference_acte:act
      });
      if (result.error) return message('bcmp-nomination-msg', result.error.message, 'error');
      message('bcmp-nomination-msg', 'Nomination enregistrée et journalisée.', 'success');
      if (window.refreshContent) window.refreshContent();
    });
  }

  window.BcmpAdmin = { render:render, bind:bind };
})();