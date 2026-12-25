# Aditya Raval — Cybersecurity Portfolio

A static, five-room personal portfolio for Aditya Raval. The experience retains the supplied reference-inspired navigation and page transitions, with a restrained cybersecurity color palette and an accessible light/dark theme switch.

## Features

- Five navigable sections: Home, The Story, The Work, Off-hours, and Contact.
- Responsive floating navigation, page indicators, keyboard controls, and touch swipe navigation.
- Light and dark themes with a circular switch in the top navigation.
- Theme preference saved locally in the browser (`localStorage`); first visit follows the operating-system preference.
- Certificate previews and a downloadable/viewable resume.
- No build step, package manager, framework install, or backend required.

## Project structure

```text
.
├── index.html
├── README.md
├── .editorconfig
├── .gitignore
└── assets/
    ├── css/
    │   └── portfolio.css
    ├── js/
    │   ├── theme-init.js
    │   ├── theme.js
    │   ├── navigation.js
    │   └── certificates.js
    ├── images/
    │   ├── aditya-raval.jpg
    │   └── favicon.png
    ├── certificates/
    │   └── [certificate images]
    └── documents/
        └── aditya-raval-resume.pdf
```

## Run locally

Python 3 is sufficient. From this directory, run:

```bash
python -m http.server 4173
```

Open <http://localhost:4173> in a browser. On Windows, `py -m http.server 4173` also works. An internet connection is used for the Tailwind CDN and Google Fonts; the portfolio content and local assets are served from this folder.

## Theme behavior

The first visit follows the system color preference. After a visitor uses the theme switch, that choice is saved in local storage under `aditya-portfolio-theme` and remains in effect on future visits in the same browser.

## Contact

Email: [adityaraval.contact@gmail.com](mailto:adityaraval.contact@gmail.com)

## Deployment safety

This is a standalone local source package. It contains no Git history, deployment credentials, or automatic publishing configuration. It has not been published, and no live website, repository, DNS setting, or hosting deployment has been modified. Review and explicitly approve the package before any deployment.