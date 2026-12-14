/* ==========================================================
   Hosting check
   Confirms that every file the site needs was uploaded and is
   served correctly. Safe to delete once your site is working
   (also remove the <aside> and the <script> tag in index.html).
   ========================================================== */
(function () {
  'use strict';

  var list = document.getElementById('check-list');
  if (!list) return;

  var box = document.getElementById('check');
  var summary = document.getElementById('check-summary');
  var isLocalFile = location.protocol === 'file:';
  var items = [];

  function addCheck(label) {
    var li = document.createElement('li');
    li.className = 'is-pending';
    li.innerHTML = '<span class="status">Checking</span><span class="label"></span><span class="detail"></span>';
    li.querySelector('.label').textContent = label;
    list.appendChild(li);
    var item = { state: 'pending' };
    items.push(item);

    return function done(state, detail) {
      item.state = state;
      li.className = 'is-' + state;
      li.querySelector('.status').textContent = { pass: 'OK', fail: 'Failed', info: 'Note' }[state];
      li.querySelector('.detail').textContent = detail || '';
      refreshSummary();
    };
  }

  function refreshSummary() {
    var total = items.length;
    var count = { pending: 0, pass: 0, fail: 0, info: 0 };
    items.forEach(function (i) { count[i.state] += 1; });

    box.classList.remove('is-ok', 'is-bad', 'is-note');
    if (count.pending > 0) {
      summary.textContent = 'Hosting check: testing ' + total + ' items…';
    } else if (count.fail > 0) {
      box.classList.add('is-bad');
      summary.textContent = count.fail + ' of ' + total + ' checks failed. See the details below.';
    } else if (isLocalFile) {
      box.classList.add('is-note');
      summary.textContent = 'Opened from your computer. Upload the folder to your host to run the full check.';
    } else {
      box.classList.add('is-ok');
      summary.textContent = 'All ' + (count.pass) + ' checks passed' +
        (count.info ? ' (' + count.info + ' note' + (count.info > 1 ? 's' : '') + ')' : '') +
        '. Your site is hosted correctly.';
      box.open = false; // everything works, so tuck the details away
    }
  }

  function kb(bytes) {
    if (!bytes) return '';
    return bytes < 1024 ? bytes + ' bytes' : Math.round(bytes / 1024) + ' KB';
  }

  // Ask the server for a file. Tries HEAD first (fast), falls back to GET.
  function request(url) {
    return fetch(url, { method: 'HEAD', cache: 'no-store' }).then(function (res) {
      if (res.status === 405 || res.status === 501) {
        return fetch(url, { cache: 'no-store' });
      }
      return res;
    });
  }

  // ---- 1. The page itself ----
  (function () {
    var done = addCheck('Home page (index.html)');
    if (isLocalFile) {
      done('info', 'Opened as a file on your computer, not from a web host.');
    } else if (location.protocol === 'https:') {
      done('pass', 'Loaded securely from ' + location.host + ' over HTTPS.');
    } else {
      done('info', 'Loaded from ' + location.host + ' over plain HTTP. Turn on HTTPS (SSL) in your host\'s settings if it offers it.');
    }
  })();

  // ---- 2. Stylesheet ----
  (function () {
    var done = addCheck('Stylesheet (css/style.css)');
    var flag = getComputedStyle(document.documentElement).getPropertyValue('--css-loaded').trim();
    if (flag === 'yes') done('pass', 'Colours and layout loaded.');
    else done('fail', 'Not loaded. Check the css folder was uploaded and the file is named style.css (all lowercase).');
  })();

  // ---- 3. Script ----
  addCheck('Script (js/main.js)')('pass', 'Running. You are reading its output.');

  // ---- 4. Images (every <img> on the page, plus the favicon) ----
  var imageUrls = [];
  document.querySelectorAll('img[src]').forEach(function (img) {
    var src = img.getAttribute('src');
    if (imageUrls.indexOf(src) === -1) imageUrls.push(src);
  });
  var icon = document.querySelector('link[rel~="icon"]');
  if (icon) imageUrls.push(icon.getAttribute('href'));

  imageUrls.forEach(function (src) {
    var done = addCheck('Image (' + src + ')');
    var probe = new Image();
    probe.onload = function () {
      done('pass', 'Displays correctly, ' + probe.naturalWidth + ' × ' + probe.naturalHeight + ' pixels.');
    };
    probe.onerror = function () {
      var hint = 'Missing or unreadable. Check the file was uploaded and the name matches exactly, including upper/lowercase.';
      if (/\.webp$/i.test(src)) hint += ' If only WebP fails, your host may not know the WebP file type; ask them to add image/webp.';
      done('fail', hint);
    };
    probe.src = src;
  });

  // ---- 5. PDFs and the second page (need a real web server) ----
  function checkFile(url, label, expectedType, okText) {
    var done = addCheck(label);
    if (isLocalFile) {
      done('info', 'Can\'t be tested from your computer. Upload the folder, then open the site from its web address.');
      return;
    }
    request(url).then(function (res) {
      var type = (res.headers.get('content-type') || '').toLowerCase();
      var size = kb(parseInt(res.headers.get('content-length'), 10));
      if (!res.ok) {
        done('fail', 'The server answered "' + res.status + ' ' + res.statusText + '". Check the file was uploaded to the right folder.');
      } else if (type && type.indexOf(expectedType) === -1) {
        done('fail', 'The server sent "' + type + '" instead of ' + expectedType + '. The file is probably missing and your host sent another page in its place.');
      } else {
        done('pass', okText + (size ? ', ' + size : '') + '.');
      }
    }).catch(function () {
      done('fail', 'The request didn\'t reach the server. Check your connection and that the file exists.');
    });
  }

  var pdfUrls = [];
  document.querySelectorAll('a[href$=".pdf"]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (pdfUrls.indexOf(href) === -1) pdfUrls.push(href);
  });
  pdfUrls.forEach(function (href) {
    checkFile(href, 'PDF (' + href + ')', 'pdf', 'Served as a PDF');
  });

  checkFile('projects.html', 'Second page (projects.html)', 'html', 'Found');

  // ---- 6. Missing pages should return a 404 error ----
  (function () {
    var done = addCheck('Broken links show an error page');
    if (isLocalFile) {
      done('info', 'Can\'t be tested from your computer.');
      return;
    }
    fetch('this-page-does-not-exist-' + Date.now() + '.html', { cache: 'no-store' }).then(function (res) {
      if (res.status === 404) {
        done('pass', 'A missing page returns "404 Not Found", as it should.');
      } else {
        done('info', 'A missing page returned status ' + res.status + ' instead of 404. Many hosts do this on purpose; it\'s not a problem for a simple site.');
      }
    }).catch(function () {
      done('info', 'Couldn\'t test this one.');
    });
  })();

  refreshSummary();
})();
