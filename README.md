# Aditya Raval — Cybersecurity Portfolio

A static, responsive personal portfolio for Aditya Raval. The site uses four named portfolio sections—The Dossier, The Case Files, After Hours, and The Boardroom—plus the home overview, light/dark themes, locally compiled Tailwind CSS, and a separate Project Sentinel overview page.

## Features

- Four core sections: The Dossier, The Case Files, After Hours, and The Boardroom, navigated from the Home overview.
- Responsive navigation, page indicators, keyboard controls, and touch-swipe navigation.
- Light and dark themes with a locally stored browser preference.
- Certificate previews using a native HTML dialog.
- Project Sentinel overview page at `/project-sentinel.html`.
- Optimized WebP certificate thumbnails with original certificate files retained for previews.
- No application server or database is required; the site is static.

## Requirements

- Node.js and npm, for rebuilding the compiled Tailwind stylesheet.
- Python 3 (or another static HTTP server), for local preview.
- An internet connection for Google Fonts. Tailwind CSS is compiled locally and is not loaded from a CDN.

## Install and build CSS

From the repository root:

```bash
npm ci
npm run build:css
```

The build reads `assets/css/tailwind.input.css` and `tailwind.config.js`, then writes the production stylesheet to `assets/css/tailwind.generated.css`.

During development, keep the stylesheet watching for changes in a separate terminal:

```bash
npm run watch:css
```

Rebuild the stylesheet after changing Tailwind utility classes in the HTML or JavaScript templates.

## Run locally

After installing dependencies and building the CSS, start a static server from the repository root:

```bash
python -m http.server 4173
```

On Windows PowerShell, `py -m http.server 4173` also works. Open <http://localhost:4173>.

## Project structure

```text
.
├── index.html
├── project-sentinel.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── vercel.json
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/
    │   ├── portfolio.css
    │   ├── project-sentinel.css
    │   ├── tailwind.input.css
    │   └── tailwind.generated.css
    ├── js/
    │   ├── theme-init.js
    │   ├── theme.js
    │   ├── navigation.js
    │   └── certificates.js
    ├── images/
    │   ├── aditya-photo.jpg
    │   └── favicon.png
    ├── certifications/
    │   └── optimized/
    │       └── [WebP certificate thumbnails]
    └── resume/
        └── Aditya_Raval_Resume.pdf
```

The Dossieral high-resolution certificate images are stored in `assets/certifications/`; the optimized thumbnail versions are in `assets/certifications/optimized/`.

## Theme behavior

The first visit follows the operating-system color preference. After a visitor changes the theme, the choice is saved in local storage under `aditya-portfolio-theme` and reused in that browser.

## Accessibility notes

Inactive portfolio sections are removed from keyboard navigation and the accessibility tree using the `inert` attribute. Section changes are announced to assistive technology. Certificate previews use the browser's native modal dialog behavior, including Escape handling and focus return.

## Contact

Email: [adityaraval.contact@gmail.com](mailto:adityaraval.contact@gmail.com)

## Testing and deployment

There is currently no automated test suite in this repository. Before merging or deploying changes, run the CSS build, review the site at desktop and mobile widths, test navigation and the certificate dialog using a keyboard, and check the browser console for errors. The site is deployed through Vercel from the repository's production branch; changes on a separate branch should be reviewed in a preview deployment before merging.
