/* ============================================================
   Garuda Finance Console — Logistik Accounting (Preview)
   Self-contained UI script. No external dependencies.
   Demo data only · preview only · no Kledo writes.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Mobile sidebar (off-canvas drawer) ---------- */
  var sidebar    = document.getElementById('sidebar');
  var scrim      = document.getElementById('sidebarScrim');
  var openBtn    = document.getElementById('menuToggle');
  var closeBtn   = document.getElementById('menuClose');
  var mqDesktop  = window.matchMedia('(min-width: 821px)');

  function openDrawer() {
    if (!sidebar || !scrim) return;
    sidebar.classList.add('is-open');
    scrim.classList.add('is-open');
    scrim.hidden = false;
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (closeBtn) {
      // Move focus into the drawer for keyboard users.
      window.setTimeout(function () { closeBtn.focus(); }, 30);
    }
  }

  function closeDrawer() {
    if (!sidebar || !scrim) return;
    sidebar.classList.remove('is-open');
    scrim.classList.remove('is-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (openBtn) openBtn.focus();
    // Hide scrim after fade for AT users.
    window.setTimeout(function () { scrim.hidden = true; }, 250);
  }

  if (openBtn)  openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (scrim)    scrim.addEventListener('click', closeDrawer);

  // Esc closes the drawer.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  // If we resize to desktop while the drawer is open, just clean up.
  function handleMq(e) {
    if (e.matches && sidebar && sidebar.classList.contains('is-open')) {
      closeDrawer();
    }
  }
  if (mqDesktop.addEventListener) {
    mqDesktop.addEventListener('change', handleMq);
  } else if (mqDesktop.addListener) {
    mqDesktop.addListener(handleMq);
  }

  /* ---------- Section navigation (SPA-style switch) ---------- */
  var navLinks = document.querySelectorAll('.nav-link');
  var sections = document.querySelectorAll('main .section');

  function showSection(targetId, pushHash) {
    if (!targetId) return;
    var target = document.getElementById(targetId);
    if (!target) return;

    sections.forEach(function (sec) {
      var match = sec.id === targetId;
      sec.classList.toggle('is-visible', match);
      if (match) {
        sec.removeAttribute('hidden');
      } else {
        sec.setAttribute('hidden', '');
      }
    });

    navLinks.forEach(function (link) {
      var match = link.getAttribute('data-target') === targetId;
      link.classList.toggle('is-active', match);
      if (match) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (pushHash) {
      // Update the URL hash without re-jumping the page.
      if (history && history.replaceState) {
        history.replaceState(null, '', '#' + targetId);
      } else {
        location.hash = targetId;
      }
    }

    // Close mobile drawer after navigating.
    if (sidebar && sidebar.classList.contains('is-open')) {
      closeDrawer();
    }

    // Move focus to the section heading for screen readers.
    var heading = target.querySelector('h1, h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: false });
    }

    // Reset scroll of the main area.
    var main = document.getElementById('main');
    if (main) main.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('data-target');
      if (!targetId) return;
      e.preventDefault();
      showSection(targetId, true);
    });
  });

  // Handle initial hash deep-link.
  function initialSection() {
    var hash = (location.hash || '').replace('#', '');
    if (hash && document.getElementById(hash)) {
      showSection(hash, false);
    } else {
      // Default to overview.
      showSection('overview', false);
    }
  }
  initialSection();

  // React to back/forward navigation.
  window.addEventListener('hashchange', function () {
    var hash = (location.hash || '').replace('#', '');
    if (hash && document.getElementById(hash)) {
      showSection(hash, false);
    }
  });

  /* ---------- Activity segmented filter (Overview) ---------- */
  var segButtons = document.querySelectorAll('.seg .seg-btn');
  segButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      // Update aria-selected and active class within the same group.
      var group = btn.parentElement;
      group.querySelectorAll('.seg-btn').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      // Filter sibling list (activity).
      var panel = btn.closest('.panel');
      if (!panel) return;
      var items = panel.querySelectorAll('[data-cat]');
      items.forEach(function (li) {
        if (!filter || filter === 'all' || li.getAttribute('data-cat') === filter) {
          li.style.display = '';
        } else {
          li.style.display = 'none';
        }
      });
    });
  });

  /* ---------- Generic demo buttons (no real submit) ---------- */
  // Any button with data-demo that is NOT inside a form already handled by
  // the inline onsubmit will simply show a small status.
  var demoButtons = document.querySelectorAll('[data-demo]');
  demoButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      // Allow real navigation if the element is an anchor with href.
      if (btn.tagName === 'A' && btn.getAttribute('href')) return;
      e.preventDefault();
      flashNote(btn, 'Preview only · Demo data · No Kledo writes.');
    });
  });

  function flashNote(anchor, text) {
    var note = document.createElement('span');
    note.textContent = text;
    note.setAttribute('role', 'status');
    note.style.cssText = 'margin-left:8px;font-size:12px;color:#345B30;background:#E5EEDD;border:1px solid #C7DAB8;padding:3px 8px;border-radius:6px;';
    var parent = anchor.parentElement;
    if (parent) {
      parent.appendChild(note);
      window.setTimeout(function () { if (note.parentNode) note.parentNode.removeChild(note); }, 2200);
    }
  }

  /* ---------- Live search over compact ledger tables ---------- */
  // For each [data-searchable] panel, hook the search input to filter rows.
  var searchPanels = document.querySelectorAll('.panel');
  searchPanels.forEach(function (panel) {
    var input = panel.querySelector('input[type="search"]');
    if (!input) return;
    var table = panel.querySelector('table.ledger');
    if (!table) return;
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      var rows = table.querySelectorAll('tbody tr');
      rows.forEach(function (tr) {
        var text = tr.textContent.toLowerCase();
        tr.style.display = (!q || text.indexOf(q) !== -1) ? '' : 'none';
      });
    });
  });

  /* ---------- To-do checkbox: gentle count update ---------- */
  var todoPanels = document.querySelectorAll('.panel');
  todoPanels.forEach(function (panel) {
    var todo = panel.querySelector('.todo');
    if (!todo) return;
    var counter = panel.querySelector('.panel-head .muted.small');
    var checkboxes = todo.querySelectorAll('input[type="checkbox"]');
    function updateCount() {
      var open = 0;
      checkboxes.forEach(function (c) { if (!c.checked) open++; });
      if (counter) {
        counter.textContent = open + ' open';
      }
    }
    checkboxes.forEach(function (c) { c.addEventListener('change', updateCount); });
  });
})();
