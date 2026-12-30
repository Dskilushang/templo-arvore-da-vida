// theme.js — bascule thème clair / sombre (idée reprise des annexes).
// Chargé dans <head> pour appliquer le thème avant le premier affichage
// (pas de flash). Le choix est mémorisé dans localStorage.
(function () {
  'use strict';

  var KEY = 'templo_theme';
  var root = document.documentElement;

  function readTheme() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function applyTheme(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
  }

  // 1) application immédiate (avant le rendu)
  var saved = readTheme();
  if (saved === 'dark' || saved === 'light') applyTheme(saved === 'dark' ? 'dark' : 'light');

  // 2) boutons de bascule (délégués pour les pages qui les injectent plus tard)
  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function labelFor(theme) {
    var isDark = theme === 'dark';
    if (typeof t === 'function') {
      try { return isDark ? t('theme.toLight') : t('theme.toDark'); } catch (e) { /* ignore */ }
    }
    return isDark ? 'Tema claro' : 'Tema escuro';
  }

  function paintButton(btn) {
    var theme = currentTheme();
    // Icône Bootstrap Icons (même famille que les annexes) ; repli texte si la police n'est pas chargée.
    btn.innerHTML = '<i class="bi ' + (theme === 'dark' ? 'bi-sun' : 'bi-moon-stars') + '" aria-hidden="true"></i>';
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    btn.setAttribute('aria-label', labelFor(theme));
    btn.setAttribute('title', labelFor(theme));
  }

  function toggleTheme() {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
    document.querySelectorAll('.theme-toggle').forEach(paintButton);
  }

  function initButtons() {
    var mounts = document.querySelectorAll('[data-theme-mount]');
    mounts.forEach(function (mount) {
      if (!mount.querySelector('.theme-toggle')) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'theme-toggle';
        btn.addEventListener('click', toggleTheme);
        mount.appendChild(btn);
      }
    });
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      paintButton(btn);
      if (!btn.dataset.themeBound) {
        btn.dataset.themeBound = '1';
        btn.addEventListener('click', toggleTheme);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initButtons);
  } else {
    initButtons();
  }

  // les libellés changent avec la langue
  window.refreshTheme = initButtons;
})();
