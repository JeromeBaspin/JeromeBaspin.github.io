ACADEMIC PERSONAL WEBSITE (SAMPLE)
==================================

Plain HTML and CSS. No build step, no frameworks. Works on any host
(GitHub Pages, Netlify, Hostinger, cPanel, etc.).


Pages
-----
index.html            Home: photo, links, short bio, current role, news,
                      selected publications
publications.html     Papers grouped by year, with preview image and
                      Abstract / BibTeX / PDF / Code buttons
projects.html         Project cards (Research and Side projects)
project-example.html  Template for one project's own page
talks.html            Talks and posters, with Slides / Video buttons
cv.html               CV with a "Download CV (PDF)" button
404.html              Shown when someone follows a broken link
check.html            Hosting test (not in the menu, see below)


Folders
-------
css/style.css         Colours, fonts and layout for every page
js/main.js            Abstract / BibTeX toggles and the Copy button
js/check.js           Used only by check.html
images/               profile.jpg (your photo), favicon.png (tab icon),
                      pub-1..4 (publication previews), photo-1.jpg and
                      photo-4.webp (side-project cards)
docs/                 cv.pdf, paper-2025.pdf, paper-2024.pdf,
                      slides-sample.pdf


Testing your hosting
--------------------
1. Upload everything inside this folder, keeping the subfolders.
   index.html must be at the top level of the site.
2. Open  your-site-address/check.html
   Green = all files are found. Red items name the file and the fix.
3. Click through every menu item, open a PDF, try the Abstract and
   BibTeX buttons, and open the site on your phone.

Most common problem: file names are case-sensitive on web hosts.
"Profile.JPG" is not "profile.jpg". Keep every name lowercase.


Making it yours
---------------
- Search every .html file for "Your Name", "Example" and "[" and
  replace them with your details.
- Replace images/profile.jpg with a square photo of you.
- Replace docs/cv.pdf with your CV (keep the name, or update the links).
- Add a paper: in publications.html copy one <li class="pub"> ... </li>
  block. Give its Abstract/BibTeX boxes new ids (e.g. abs-2026a,
  bib-2026a) and use the same ids in the buttons' data-reveal="".
- Add a project: copy one <a class="card"> block in projects.html, and
  copy project-example.html to a new file for its page.
- Colours: change --accent and the other values at the top of
  css/style.css. Dark mode follows the visitor's device automatically.
- When you're done testing, delete check.html and js/check.js.


GitHub Pages in 5 steps
-----------------------
1. Create a free account at github.com.
2. Create a new public repository named  your-username.github.io
3. Click "uploading an existing file" and drag in everything inside
   this folder (not the folder itself). Commit.
4. Settings > Pages > Source: "Deploy from a branch", branch "main",
   folder "/ (root)". Save.
5. After a minute, visit https://your-username.github.io/check.html
