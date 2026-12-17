# Deploy pack — do not publish without azeriem yes

Push: index.html, 404.html, styles.css, script.js, robots.txt, vercel.json, README.md, DEPLOY.md, test/, assets/ (except profile.jpg).
Exclude: shots/, thermal-v1/, assets/profile.jpg (see .gitignore).

1. GitHub New repository: portfolio-azeriem, Public, no README/gitignore/license, Create.
2. Add repo to GitHub App access: https://github.com/settings/installations (select portfolio-azeriem, keep others, Save), screenshot.
3. Tell Atlas Done. Atlas pushes files, verifies.
4. Vercel: vercel.com/new, import portfolio-azeriem, framework Other, no env vars, Deploy, Visit, screenshot.
5. Post-deploy: replace relative og:image/twitter:image in index.html with absolute live-domain URLs, redeploy.
6. Check phone + incognito: walk to console (PARTY) and computer (social), tap every link, copy email, open a bad URL for 404. Then add URL to Fiber email.


Note: binary assets are inlined as data URIs (assets-data.js, styles.css font, favicons) because the GitHub connector accepts UTF-8 text only. og:image meta still points to assets/og.jpg (not in repo); replace with absolute URL after deploy if a binary upload route opens.
