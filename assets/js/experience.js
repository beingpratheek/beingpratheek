// Experience section accordion: one row open at a time, first row open on load.
(function () {
  var rows = Array.prototype.slice.call(document.querySelectorAll('#experience .exp-srow'));
  if (!rows.length) return;

  function setState(row, on) {
    row.classList.toggle('is-open', on);
    var btn = row.querySelector('.exp-srow-head');
    if (btn) btn.setAttribute('aria-expanded', on ? 'true' : 'false');
  }

  function openOnly(row) {
    rows.forEach(function (r) { setState(r, r === row); });
  }

  rows.forEach(function (row) {
    var btn = row.querySelector('.exp-srow-head');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (row.classList.contains('is-open')) { setState(row, false); }
      else { openOnly(row); }
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
    });
  });

  openOnly(rows[0]);
})();
