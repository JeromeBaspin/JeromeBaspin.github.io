PERSONAL WEBSITE (SAMPLE VERSION)
=================================

What's in this folder
---------------------
index.html            Home page (about, photos, documents, contact) + hosting check
projects.html         A second page, to test links between pages
404.html              "Page not found" page (most hosts use it automatically)
css/style.css         All the colours, fonts and layout
js/main.js            The hosting check (delete after testing)
images/               profile.jpg, photo-1.jpg, photo-2.jpg, photo-3.png,
                      photo-4.webp, favicon.png
docs/                 resume.pdf (1 page), sample-document.pdf (3 pages)


How to test your hosting
------------------------
1. Upload EVERYTHING INSIDE this folder to your host, keeping the
   css, js, images and docs folders as they are.
   index.html must sit at the top level of your site, e.g.
       public_html/index.html          (cPanel / Hostinger / GoDaddy)
       htdocs/index.html               (InfinityFree / some others)
       repository root/index.html      (GitHub Pages)
       or drag this folder onto Netlify Drop / Vercel / Cloudflare Pages.
2. Open your site's web address in a browser.
3. Look at the "Hosting check" box at the top of the home page:
     green  = every file loaded correctly
     red    = something is missing; the details say which file and why
     amber  = notes only (e.g. HTTPS not switched on yet)
4. Also try by hand:
     - click Projects in the menu, then "Back to the home page"
     - click each photo to open it full size
     - Open and Download both PDFs
     - visit  yoursite.com/nothing-here  to see the 404 page
     - open the site on your phone

Tip: double-clicking index.html on your computer works too, but the
check can only test images there. PDFs, the second page and the 404
test need the site to be on a real web host.


If something fails
------------------
- File names are case-sensitive on most hosts: "Photo-1.JPG" is not
  "photo-1.jpg". Keep everything lowercase.
- Folder structure matters: the site expects css/style.css, not
  style.css at the top level.
- A PDF that says "served as text/html" usually means the file is
  missing and the host sent a different page in its place.
- WebP failing alone: ask your host to allow the image/webp type.


Making it yours
---------------
- index.html and projects.html: replace "Your Name" and everything in
  [square brackets]. Update the email and social links.
- images/: replace profile.jpg with your photo (a square one looks
  best). Keep the same file names, or update them in the HTML.
- docs/: replace resume.pdf with your own resume, same file name.
- css/style.css: change the colours at the top (the :root section).
- When the site works, delete the <aside> ... </aside> hosting-check
  block and the <script src="js/main.js"> line in index.html, and the
  js folder.
- 404.html: if your site lives in a subfolder (for example
  username.github.io/my-site/), change href="/" to href="/my-site/".
