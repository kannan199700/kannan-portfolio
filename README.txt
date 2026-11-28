KANNAN R — READY-TO-HOST PORTFOLIO

QUICK START
1. Extract this ZIP.
2. Open the kannan-portfolio folder.
3. Upload its CONTENTS to your host's web root (often public_html or www).
   index.html must sit directly in the web root alongside style.css, app.js,
   and the assets folder. Keep all filenames and folders intact.
4. Open your domain to view the site.

STATIC HOSTING
For a folder-upload static host, select the kannan-portfolio folder.
No build command, package installation, Node.js server, database, or
ChatGPT sign-in is required. The hosting provider controls site visibility.

LOCAL PREVIEW (optional)
Open index.html directly, or for a local HTTP preview run inside this folder:
  python -m http.server 8080
Then visit http://localhost:8080

FILES
index.html — page content, navigation, contact and social links
style.css  — layout, typography, colours and mobile styles
app.js     — GSAP animations, artwork filters and project galleries
assets/    — portfolio images, portrait, video, GSAP and ScrollTrigger

DEPENDENCIES
GSAP and ScrollTrigger are included locally with their existing headers.
Fonts (DM Sans and Space Grotesk) load from Google Fonts over the internet;
the site falls back to sans-serif if unavailable. No API keys are required.
The email link opens the visitor's email application; there is no form backend.

EDITING
Edit index.html for page copy and contact links, style.css for visual changes,
and the artwork/project arrays in app.js for gallery entries.
Image paths are relative, so this package also works in a subdirectory.

This export contains the portfolio's deployed source as of 17 November 2026.
The existing ChatGPT-hosted site is unchanged by exporting this package.
