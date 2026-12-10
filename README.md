# VFSM Engineering website

English website for the International Functional Safety Peer Exchange Circle, CANova, LinkedIn learning resources, and the ASIL dashboard in development.

This repository contains **website files only**. CANova application source, firmware, private books, membership records, and personal certificates are not included.

## Preview and GitHub delivery

- `dist/` is the complete static site. Open `dist/index.html` locally, or serve this folder with a static server.
- No build step, package installation, API key, backend, or database is required. All deployable files are in one folder to support GitHub web uploads without nested-folder handling.
- `release/VFSM_Light_Design_Update.zip` is the GitHub-ready distribution. Extract it and upload its contents to the root of the website repository.
- `GITHUB_SETUP.md` explains GitHub Pages setup and future editing.
- `DESIGN_NOTES.md` records the light-theme rationale and its research limits.
- `CONTENT_GUIDE.md` explains how to add LinkedIn resources, real media, product branding, and a contact email.

The site is English-only. Content is grouped in `dist/en.js` to allow a future language layer. Pages declare `lang="en"` and `dir="ltr"`.

## What is implemented

- Home, CANova, learning, media, community, about, project status, test notes, and 404 pages.
- Mobile navigation, learning topic filters and search, gallery filtering, native media playback and image dialog support.
- An explicitly labeled synthetic CAN traffic illustration.
- All paths are relative, so the site works at a GitHub project path or a custom domain.
- A light reading theme with white and blue-gray surfaces, navy text, blue primary actions, and teal accents.
- No external JavaScript or font CDN; Open Sans is bundled with its license.

## Content status

- CANova remains in pre-release testing and validation.
- Base and Advanced edition differences describe a release plan only.
- No numerical performance claim is published without test conditions and evidence.
- The headlamp result and other bench notes are attributed to VFSM reports, with raw evidence pending.
- VFSM ENGINEERING uses a large text-only bold italic identity. The detailed VFSM image emblem is no longer displayed. The supplied CANova app icon remains included. Hardware photos, software screenshots, clips, individual LinkedIn lesson URLs, a separate CANova wordmark, and a group contact email are pending.
- The supplied private book and member certificates are not distributed.
- The ASIL dashboard is presented only as an ongoing project; there is no assessment calculator in this site.

## Rights

VFSM website and product materials retain their owners' rights. No open-source license is assigned to the commercial product or to the website. The bundled font license applies only to its fonts.
