# Nayek's Kitchen — Website Showcase

Nayek's Kitchen is a fast, mobile-first, zero-build website for a home-cooked
Bengali/Indian restaurant. This document explains, in plain terms, **who the
website helps and how** — the guests who eat, and the manager who runs the
place.

---

## The one-line pitch

> One page that lets a hungry guest find the restaurant, trust its food,
> browse the menu with prices, see real photos and reviews, and book a table
> in under a minute — without the manager ever having to answer a phone call
> for any of it.

---

## For customers (the people who eat)

| Need | How the website helps |
|---|---|
| **Trust the food before visiting** | The "Since 1998" story, family-recipes messaging, and the kitchen/gallery photos show where the food comes from before a single bite. |
| **Decide what to order** | A filterable menu (All / Starters / Mains / Desserts / Drinks) with every dish priced, described, and clearly marked **Pure veg** or **Non-veg**. |
| **See the food, not just read it** | A 10-photo gallery with a full-screen lightbox (arrow keys + Escape supported) shows dishes and the restaurant itself. |
| **Hear from real guests** | Three 5-star testimonials with names and "regular since" details give social proof. |
| **Know the practical details** | Address, opening hours, kitchen-closing time, phone and email are all in one place — and the phone number is tappable to call directly. |
| **Book a table without phoning** | A booking form takes name, phone, guests, date and time. Every field is validated with clear on-screen messages, and a confirmation dialog shows the full booking summary instantly. |
| **Visit on any device** | The layout adapts to phones, tablets and desktops, so guests can browse or book while on the move. |
| **Find it on search & socials** | SEO tags and a share card (Open Graph) make the site look good when shared; Instagram, GitHub and YouTube links connect guests to the brand's socials. |

---

## For the manager (the person running the restaurant)

| Manager need | How the website helps |
|---|---|
| **Fewer phone calls** | All the questions guests usually ask on the phone — "what's on the menu?", "what's the price?", "are you open?", "can I book?" — are answered on the page, including an online booking form. |
| **Pre-qualified booking requests** | Bookings arrive with name, phone number, number of guests, date and time. The manager already has everything needed to call back and confirm — no back-and-forth. |
| **Clear, honest information** | Menu note ("non-vegetarian unless marked Pure veg"), accurate hours, and one consistent address avoid guest confusion and complaints. |
| **Built-in stock/sales messaging** | "Seasonal", "Limited time" and "Bestseller" tags on dishes let the manager highlight what to sell today. |
| **Easy to update without a developer** | The menu and gallery live in plain arrays at the top of `js/main.js` — change a price, add a dish, or swap a photo by editing text. Colors and fonts are centralised in `css/style.css` under `:root`. |
| **Cheap to run** | Pure HTML/CSS/JS with no build step and no database. Deploys free on GitHub Pages; the booking form is ready to wire to Formspree, a Google Form, or email later. |
| **Brand consistency** | A custom logo, brand colours and fonts are applied everywhere — navigation, footer, favicon and confirmation dialog — so the site feels like the restaurant. |
| **Reach** | Social links (Instagram, GitHub, YouTube) drive followers back to the restaurant, and the address/hours are visible in both the Visit section and the footer. |

---

## What the site does in one tour

1. **Hero** — name, tagline, "Since 1998" badge and two clear buttons: *Explore the menu* and *Find us*.
2. **About** — the story, three credibility points, and animated stats (signature dishes, generations, bowls served, rating).
3. **Menu** — 18 dishes across 4 categories, filterable, priced, veg/non-veg marked, with photo tiles and tags.
4. **Gallery** — 10 photos in a grid that opens into a full-screen lightbox.
5. **Stories** — 3 guest testimonials.
6. **Visit & Book** — address, hours, phone, email, and the validated booking form.
7. **Footer** — quick links, contact details, socials, and copyright.

---

## Tech facts for whoever maintains it

- **Stack:** plain HTML, CSS, JavaScript. No frameworks, no build step.
- **Files:**
  - `index.html` — all page sections, booking form, modal.
  - `css/style.css` — design system (colors, fonts, layout, responsive rules).
  - `js/main.js` — menu/gallery data + filtering, lightbox, navigation, validation, counters.
  - `images/` — photos; `images/gallery/` — gallery photos; `images/brand-logo.svg` — logo/favicon.
- **Booking form:** front-end only today — it validates, shows errors, and confirms the reservation. It does **not** send data to a server yet; connect Formspree / Google Form / email when live orders are needed.
- **Photos:** freely licensed (Wikimedia Commons) with attribution in `CREDITS.md` and `images/credits.csv`.
- **Live URL:** `https://mrnayekofficial.github.io/recipe-site/`

---

## Quick daily-update cheat sheet

| I want to... | I edit... |
|---|---|
| Change a dish name/price/description | `js/main.js` → `MENU` array |
| Add or remove a menu photo | Drop the file in `images/` and update the `img:` path in the `MENU` array |
| Change a gallery photo or caption | `js/main.js` → `GALLERY` array |
| Change colours or fonts | `css/style.css` → `:root` |
| Change phone / email / address / hours | `index.html` → Visit section and footer |
| Change social links | `index.html` → footer social row |
| Go live | Push to GitHub and enable Pages (steps in `README.md`) |
