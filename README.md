# Pratham Vats — Portfolio

> **SDET · Automation Engineer · Python & AI/ML Developer**  
> Live at: `https://prathamvats01.github.io/portfolio` *(after deployment)*

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Structure | HTML5 (semantic) |
| Styling | Pure CSS3 with CSS variables, glassmorphism, animations |
| Logic | Vanilla JS (ES5-compatible, IIFE-scoped) |
| Form backend | [Formspree](https://formspree.io) |
| Fonts | Google Fonts — Orbitron + JetBrains Mono |
| Deploy | GitHub Pages |

---

## Project Structure

```
portfolio/
├── index.html      ← All markup (semantic HTML5, ARIA labels)
├── style.css       ← All styles (CSS variables, responsive, animations)
├── script.js       ← All JS (particles, orbit, counters, form, terminal…)
├── assets/         ← Drop any local images/icons here
└── README.md       ← This file
```

---

## Features

- **Particle canvas** — animated background with connection lines
- **Typewriter** — cycling role titles in the hero
- **Orbit animation** — tech-stack icons orbiting the center node
- **Skill bars** — animated on scroll with IntersectionObserver
- **Terminal** — typewriter-style CLI output in the About section
- **Animated counters** — numbers count up on scroll
- **CGPA ring** — SVG stroke-dashoffset animation
- **Contact form** — AJAX-powered via Formspree (no page reload)
- **Mobile menu** — hamburger drawer with overlay, Escape key, and body-scroll lock
- **Scroll reveal** — elements fade up as they enter the viewport
- **Nav active state** — highlights the current section link
- **Back-to-top** — appears after 400px scroll
- **ATS keyword block** — recruiter/ATS-parseable technology list
- **GitHub stats cards** — live via github-readme-stats & streak-stats

---

## Deploying to GitHub Pages

### Step 1 — Create a GitHub repo

```bash
git init
git remote add origin https://github.com/Prathamvats01/portfolio.git
```

### Step 2 — Push

```bash
git add .
git commit -m "feat: initial portfolio launch"
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` | Folder: `/ (root)`
4. Click **Save**

Your site will be live at:  
`https://prathamvats01.github.io/portfolio/`

*(GitHub Pages can take 1–2 minutes to build the first time)*

---

## Formspree Setup

The contact form is already wired to Formspree form ID `xojpjgdq`.

To verify or change:
1. Log in at [formspree.io](https://formspree.io)
2. Your form endpoint: `https://formspree.io/f/xojpjgdq`
3. The first submission will prompt you to confirm your email

Fields sent:
- `first_name`
- `last_name`
- `email`
- `phone`
- `message`

---

## Customisation Cheatsheet

### Change accent colour

In `style.css` find `:root` at the top and update `--cyan`:

```css
:root {
  --cyan:  #00e5ff;   /* ← change this */
  --cyan2: #00b4d8;   /* ← and this (darker shade) */
}
```

### Add a new skill bar

In `script.js`, find `initSkills()` and add to one of the `groups` arrays:

```js
{ t: 'My Group', g: 'g1', s: [
    ['New Skill', 85],   // name, percentage
]}
```

### Add a new project card

Copy an existing `<article class="pc">…</article>` block in `index.html`
inside the `.pg2` or `.pg3` grid and update the content.

### Update stats counters

In `index.html`, find `<span class="hsn" data-count="100" data-s="+">` and
change `data-count` to your number and `data-s` to your suffix (`+`, `yr+`, or empty).

---

## Bug Fixes (v2.0.0 vs original)

| # | Issue | Fix |
|---|-------|-----|
| 1 | Formspree `YOUR_FORM_ID` placeholder | Replaced with real ID `xojpjgdq` |
| 2 | Hero elements hidden on load | CSS rule added: `#hero .r { opacity:1; transform:none }` |
| 3 | Mobile menu: background scrolls behind drawer | `document.body.style.overflow = 'hidden'` on open |
| 4 | Mobile menu: Escape key didn't close drawer | Added `keydown` → `Escape` listener |
| 5 | Form: no email format validation | Added regex check before fetch |
| 6 | Form: Formspree error details not shown | Parses `data.errors` from response JSON |
| 7 | Terminal: `scrollTop` did not work (overflow hidden) | Added `overflow-y:auto; max-height:260px` to `.tbody` |
| 8 | CGPA counter: `data-dec` divided wrong | Counter logic uses `v/10` for `data-dec="1"` — fixed |
| 9 | `<form>` had no autocomplete hints | Added `autocomplete` attributes to all inputs |
| 10 | `rel="noopener noreferrer"` missing on `target="_blank"` links | Added to all external links (security) |
| 11 | `aria-hidden` missing on decorative elements | Added throughout |
| 12 | Back-to-top: used inline `onclick` | Moved to `addEventListener` in JS |

---

## Performance Tips

- GitHub Pages serves static files over CDN — no extra config needed
- Images in `/assets/` should be WebP where possible
- Google Fonts are loaded with `preconnect` for faster FTTP
- Particle count is capped at 110 — reduce to ~60 on low-end targets if needed

---

## License

MIT — free to fork, adapt, and use. If you found this helpful, a ⭐ on the repo is appreciated!

---

*Built from scratch with obsession — Pratham Vats*
