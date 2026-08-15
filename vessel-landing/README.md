# VESSEL — Cyborg Landing Page

A responsive, single-page landing page concept for a fictional cybernetic
augmentation brand called **VESSEL**. Built with plain HTML, CSS and
JavaScript — no build step, no dependencies.

## Signature interaction

The hero panel on the right is a "reveal" — an organic (skin/tissue) layer
sits on top of a chrome/circuit layer underneath. Moving the cursor over it
cuts a small window through to the machinery beneath. On touch devices
(no hover), the same reveal animates on its own in a slow loop. It respects
`prefers-reduced-motion`.

## Files

```
vessel-landing/
├── index.html      the page
├── styles.css       design tokens + all styling, responsive down to ~360px
├── script.js        nav toggle, cursor reveal, scroll glitch stats, demo form
└── README.md
```

## Run it in VS Code

1. Unzip this folder and open it in VS Code (`File → Open Folder…`).
2. Install the **Live Server** extension (by Ritwick Dey) if you don't
   already have it.
3. Right-click `index.html` in the file explorer → **Open with Live Server**.
   The page opens at `http://127.0.0.1:5500` (or similar) and reloads on save.

No Live Server? You can also just double-click `index.html` to open it
directly in a browser — everything works the same, you just won't get
auto-reload on save.

## Notes

- Fonts (`Unbounded`, `Manrope`, `JetBrains Mono`) load from Google Fonts via
  the `<link>` tags in `index.html`, so an internet connection is needed the
  first time the page loads.
- The "Request Access" form at the bottom is a front-end-only demo — it
  validates the email format and prints a response in the terminal UI, but
  doesn't send anything anywhere. Wire `script.js`'s submit handler up to
  your backend or a form service (e.g. Formspree) when you're ready.
- Everything is a single flat structure on purpose, so it's easy to drop
  into any static host (Netlify, Vercel, GitHub Pages, S3, etc.) as-is.
