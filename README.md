# Emerging Sciences — Class 1–12 Website

A responsive, multi-page educational website starter for **Emerging Sciences**. Built with plain HTML, CSS and JavaScript so it can be hosted free on GitHub Pages.

## What's included

- Premium academic visual identity (navy, warm ivory and muted gold)
- Responsive navigation for desktop and mobile
- Homepage with learning pathways, philosophy and subject highlights
- Class directory covering Classes 1–12
- Dedicated class learning hubs (Class 1 → subjects)
- Subject learning spaces (Class + Subject → chapter areas)
- Subject overview pages
- Resource library layout with working search filter
- About and contact pages
- Accessible skip link, semantic page structure and reduced-motion support
- No build step, package manager or framework required

## Preview locally

1. Download or clone this repository.
2. Open `index.html` in a browser.
3. For a local server, run `python -m http.server 8000` in the project folder and visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a **new public repository** on GitHub, for example `emerging-sciences-school`.
2. Upload the contents of this folder to the repository root. Make sure `index.html` is at the root, not inside another nested folder.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Your site URL will look like `https://YOUR-USERNAME.github.io/emerging-sciences-school/`.

If you name the repository `YOUR-USERNAME.github.io`, the site will instead be published at `https://YOUR-USERNAME.github.io/`.

## Before publishing

### 1. Set your contact email

Open `assets/site.js`. Find:

```js
const recipient = settings.contactEmail || "REPLACE_WITH_YOUR_EMAIL";
```

Replace the placeholder with your public contact email, for example:

```js
const recipient = "hello@example.com";
```

The contact form uses the visitor's email app (`mailto:`). It does not have a server, store submissions or send messages silently. For a hosted form backend, connect a service separately and review its privacy terms.

### 2. Add your real learning content

The class directory and resource library are ready as page layouts. Add actual PDFs, worksheets and video links only after they are available. Do not leave placeholder links that appear to offer a download.

- Put PDFs in a folder such as `assets/pdfs/`.
- Add video links to the relevant class or subject page.
- Keep filenames simple, lowercase and use hyphens.
- Check that you have permission to publish all learning materials.

### 3. Update brand and social links

The brand name and tagline are already set. Add your official social/channel links only where you want them to appear. Do not publish personal contact details unless you intend them to be public.

## Project structure

```text
emerging-sciences-school/
├── index.html
├── classes.html
├── class.html
├── subject.html
├── subjects.html
├── resources.html
├── about.html
├── contact.html
├── README.md
├── .nojekyll
└── assets/
    ├── favicon.svg
    ├── style.css
    └── site.js
```

## Notes

- All page navigation uses relative paths and works on GitHub project pages.
- Google Fonts are loaded online. If a visitor is offline, system fonts are used as fallbacks.
- This is a static front-end website. It does not include user accounts, payments, a database, admin dashboard or content-management backend.
- Check the published site on a phone and desktop after deployment.

**Tagline:** `∀ Learner, ∃ Possibility.`  
**Brand line:** `Forging the Future.`
