/* ==========================================================
   Hosting check (used only by check.html).
   If you add or rename files, update the lists below.
   ========================================================== */
(function () {
  'use strict';

  var PAGES  = ['index.html', 'publications.html', 'projects.html', 'project-example.html', 'talks.html', 'cv.html'];
  var IMAGES = ['images/profile.jpg', 'images/favicon.png',
                'images/pub-1.png', 'images/pub-2.png', 'images/pub-3.png', 'images/pub-4.jpg',
                'images/photo-1.jpg', 'images/photo-4.webp'];
  var PDFS   = ['docs/cv.pdf', 'docs/paper-2025.pdf', 'docs/paper-2024.pdf', 'docs/slides-sample.pdf'];
  var SCRIPTS = ['js/main.js'];

  var list = document.getElementById('results');
  var summary = document.getElementById('summary');
  var isLocalFile = location.protocol === 'file:';
  var items = [];

  function add(label) {
    var li = document.createElement('li');
    li.className = 'is-pending';
    li.innerHTML = '<span class="status">Checking</span><span class="label"></span><span class="detail"></span>';
    li.querySelector('.label').textContent = label;
    list.appendChild(li);
    var item = { state: 'pending' };
    items.push(item);
    return function (state, detail) {
      item.state = state;
      li.className = 'is-' + state;
      li.querySelector('.status').textContent = { pass: 'OK', fail: 'Failed', info: 'Note' }[state];
      li.querySelector('.detail').textContent = detail || '';
      refresh();
    };
  }

  function refresh() {
    var n = { pending: 0, pass: 0, fail: 0, info: 0 };
    items.forEach(function (i) { n[i.state] += 1; });
    summary.className = 'summary';
    if (n.pending) {
      summary.textContent = 'Testing ' + items.length + ' files…';
    } else if (n.fail) {
      summary.classList.add('is-bad');
      summary.textContent = n.fail + ' of ' + items.length + ' checks failed. The red items below say what to fix.';
    } else if (isLocalFile) {
      summary.classList.add('is-note');
      summary.textContent = 'Opened from your computer, so only images could be tested. Upload the folder and open this page from your site\'s address.';
    } else {
      summary.classList.add('is-ok');
      summary.textContent = 'All ' + n.pass + ' checks passed' + (n.info ? ' (' + n.info + ' note' + (n.info > 1 ? 's' : '') + ')' : '') + '. Your site is hosted correctly.';
    }
  }

  function size(res) {
    var b = parseInt(res.headers.get('content-length'), 10);
    if (!b) return '';
    return ', ' + (b < 1024 ? b + ' bytes' : Math.round(b / 1024) + ' KB');
  }

  function request(url) {
    return fetch(url, { method: 'HEAD', cache: 'no-store' }).then(function (res) {
      return (res.status === 405 || res.status === 501) ? fetch(url, { cache: 'no-store' }) : res;
    });
  }

  function checkFile(url, expected, okText) {
    var done = add(url);
    if (isLocalFile) {
      done('info', 'Can\'t be tested from your computer. Upload the folder, then open check.html from your site\'s address.');
      return;
    }
    request(url).then(function (res) {
      var type = (res.headers.get('content-type') || '').toLowerCase();
      if (!res.ok) {
        done('fail', 'The server answered "' + res.status + ' ' + res.statusText + '". Check the file is uploaded and the name matches exactly, including upper/lowercase.');
      } else if (type && type.indexOf(expected) === -1) {
        done('fail', 'The server sent "' + type + '" instead of ' + expected + '. The file is probably missing and your host sent a different page in its place.');
      } else {
        done('pass', okText + size(res) + '.');
      }
    }).catch(function () {
      done('fail', 'The request didn\'t reach the server.');
    });
  }

  // Connection
  (function () {
    var done = add('Connection');
    if (isLocalFile) done('info', 'Opened as a file on your computer, not from a web host.');
    else if (location.protocol === 'https:') done('pass', 'Served securely over HTTPS from ' + location.host + '.');
    else done('info', 'Served over plain HTTP from ' + location.host + '. Turn on HTTPS (SSL) in your host\'s settings if it offers it.');
  })();

  // Stylesheet
  (function () {
    var done = add('css/style.css');
    var ok = getComputedStyle(document.documentElement).getPropertyValue('--css-loaded').trim() === 'yes';
    done(ok ? 'pass' : 'fail', ok ? 'Loaded and applied.' : 'Not loaded. Check the css folder and that the file is named style.css.');
  })();

  PAGES.forEach(function (p) { checkFile(p, 'html', 'Page found'); });

  IMAGES.forEach(function (src) {
    var done = add(src);
    var img = new Image();
    img.onload = function () { done('pass', 'Displays correctly, ' + img.naturalWidth + ' × ' + img.naturalHeight + ' pixels.'); };
    img.onerror = function () {
      var hint = 'Missing or unreadable. Check the file is uploaded and the name matches exactly, including upper/lowercase.';
      if (/\.webp$/i.test(src)) hint += ' If only WebP fails, ask your host to allow the image/webp file type.';
      done('fail', hint);
    };
    img.src = src;
  });

  PDFS.forEach(function (p) { checkFile(p, 'pdf', 'Served as a PDF'); });
  SCRIPTS.forEach(function (s) { checkFile(s, 'javascript', 'Script found'); });

  // Missing pages
  (function () {
    var done = add('Missing pages');
    if (isLocalFile) { done('info', 'Can\'t be tested from your computer.'); return; }
    fetch('no-such-page-' + Date.now() + '.html', { cache: 'no-store' }).then(function (res) {
      if (res.status === 404) done('pass', 'A missing page returns "404 Not Found", as it should.');
      else done('info', 'A missing page returned status ' + res.status + ' instead of 404. Some hosts do this on purpose; it\'s fine for a simple site.');
    }).catch(function () { done('info', 'Couldn\'t test this one.'); });
  })();

  refresh();
})();
