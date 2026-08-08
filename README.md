# Nayek's Kitchen — Recipe & Restaurant Website

A beautiful, zero-build static website for a Bengali/Indian restaurant: hero with
animated badge, filterable menu, image gallery with lightbox, testimonials, and a
booking form. No frameworks, no build step — pure HTML/CSS/JS.

## Preview locally

Open `index.html` in a browser, or run a local server:

```
python -m http.server 8000
# or
npx serve .
```

## Deploy to GitHub Pages (free)

1. Create a new public repository named `recipe-site`.
2. Push the contents of this `recipe-site/` folder to the repo root.
3. In the repo, go to **Settings → Pages** → under **Branch**, select `main` and
   `/ (root)` → **Save**.
4. Wait 2–3 minutes, then visit
   `https://mrnayekofficial.github.io/recipe-site/`.

## Files

```
index.html      All sections (hero, about, menu, gallery, stories, visit, footer)
css/style.css   Full design system (colors, layout, responsive rules)
js/main.js      Menu data + filtering, gallery + lightbox, nav, reveal effects
README.md       This guide
```

## Customize

- **Menu & gallery content:** edit the `MENU` and `GALLERY` arrays at the top of
  `js/main.js`. Each dish has `name`, `desc`, `price`, `category` (`starters`,
  `mains`, `desserts`, `drinks`), `img`, `gradient`, `tag`, and `veg`.
- **Photos:** files live in `images/` (menu) and `images/gallery/` (gallery).
  Replace a file and keep the same filename, or update the `img` path in
  `js/main.js`. The about-frame photo is set in `css/style.css`
  (`.frame-main`).
- **Colors & fonts:** all at the top of `css/style.css` under `:root`.
- **Contact details:** search `index.html` for the phone (`+91 92325 44590`) and
  email (`mrnayekofficial@gmail.com`).

## Notes

- The booking form is front-end only (no backend). It validates fields and shows
  a success state; wire it to Formspree, a mailto link, or a Google Form when ready.
- All photos are freely licensed images from Wikimedia Commons — see
  `CREDITS.md` for attribution. If you remove an image, remove its credit row too.
