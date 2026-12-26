# Vineet — Personal Portfolio Website

A clean, fast, zero-dependency portfolio website built with semantic **HTML5**, **CSS3**, and **vanilla JavaScript** — ready to deploy straight to **Vercel** or **Netlify** with no build step required.

## File Structure

```text
portfolio/
├── index.html      # Main page markup, SEO tags, and content
├── css/
│   └── styles.css  # Dark-mode theme variables, layout & responsive styles
├── js/
│   └── main.js     # Smooth UX, filters, validation, copy-email & toast helpers
├── favicon.svg     # Custom geometric "V" favicon
├── resume.pdf      # Tailored 1-page PDF resume (downloaded on click only)
└── README.md       # Quick customization & deployment guide
```

## Quick Customization Checklist

### 1. Update Your Resume (`resume.pdf`)
A tailored, single-page PDF resume is already saved at `d:\portfolio\resume.pdf` and is only accessed when a visitor clicks a **Resume** or **Download Resume** button (not displayed inline on the page). Replace `resume.pdf` with a newer file anytime—all download links update automatically.

### 2. Replace Placeholder Project & Social Links
Open `index.html` and search for `data-placeholder-link`:
1. Replace `href="#projects"` (or `href="#contact"`) with your real GitHub, LinkedIn, or Live Demo URL.
2. Add `target="_blank" rel="noopener noreferrer"` so external links open cleanly in a new tab.
3. Remove the `data-placeholder-link="..."` attribute so the browser navigates straight to your URL instead of showing the placeholder toast.
4. Your email (`vineetcoy.7@gmail.com`) and Instagram (`@e_dith_7`) are already configured in the Contact section.

### 3. Connect the Contact Form to Your Inbox
The form currently performs full client-side validation out of the box. To receive real emails:
- **Option A — Formspree / Web3Forms:** Create a free form endpoint and paste the URL into `const FORM_ENDPOINT = "";` at the top of `js/main.js`.
- **Option B — Netlify Forms:** If hosting on Netlify, add `name="contact" data-netlify="true"` to `<form id="contactForm">` in `index.html` and remove `e.preventDefault()` handling if you prefer standard Netlify redirects.

### 4. Customize Colors or Fonts
All colors, radii, fonts, and spacing live in `:root` at the top of `css/styles.css`.

## Local Preview

Open `index.html` directly in any browser, or use the VS Code **Live Server** extension / Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Vercel or Netlify

No build command or install step is needed:
- **Vercel:** Push this folder to GitHub → import the repo on Vercel → click **Deploy** (Framework Preset: *Other*).
- **Netlify:** Drag and drop the `portfolio` folder into [Netlify Drop](https://app.netlify.com/drop) — or connect your GitHub repo and leave the build command blank and publish directory as `.`.
