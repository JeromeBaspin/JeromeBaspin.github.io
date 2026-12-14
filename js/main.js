/* ==========================================================
   Small helpers for the Publications page:
   - "Abstract" and "BibTeX" buttons show/hide their box
   - "Copy" copies the BibTeX entry
   The site works without this file; the boxes just stay hidden.
   ========================================================== */
(function () {
  'use strict';

  document.querySelectorAll('[data-reveal]').forEach(function (button) {
    var target = document.getElementById(button.getAttribute('data-reveal'));
    if (!target) return;
    button.setAttribute('aria-controls', target.id);
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', function () {
      var open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', open ? 'false' : 'true');
      target.hidden = open;
    });
  });

  document.querySelectorAll('.copy').forEach(function (button) {
    button.addEventListener('click', function () {
      var code = button.parentElement.querySelector('pre');
      var text = code ? code.textContent : '';
      var done = function () {
        button.textContent = 'Copied';
        setTimeout(function () { button.textContent = 'Copy'; }, 1600);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        // Fallback for plain http:// or older browsers: select the text.
        var range = document.createRange();
        range.selectNodeContents(code);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        try { document.execCommand('copy'); done(); } catch (e) { button.textContent = 'Press Ctrl+C'; }
      }
    });
  });
})();
