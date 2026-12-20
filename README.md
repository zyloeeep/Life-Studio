# Life Studio - Solutions Multimedias

Static photography-studio website (HTML + Tailwind CSS + a little vanilla JavaScript).
Editorial, premium design: Cormorant Garamond headings, Montserrat text, warm ivory and champagne surfaces, deep burgundy and brown sections, gold hairline accents.
No backend: reservations are kept in the visitor's own browser (`localStorage`).

## Run it locally

```bash
npm install        # once: installs Tailwind CSS and a tiny local web server
npm run dev        # builds the CSS and serves the site at http://localhost:5501
```

Open http://localhost:5501 in your browser. (The `.vscode` Live Server port is also 5501.)

### While you are editing

```bash
npm run watch:css  # rebuilds css/output.css every time you save (run in a second terminal)
npm start          # serves the site without rebuilding
npm run build      # one-time production build of css/output.css
```

`css/output.css` is committed on purpose so the site works on any static host
(GitHub Pages, Netlify, etc.) without a build step. Run `npm run build` after
changing any Tailwind classes, then commit the new `css/output.css`.

## Project structure

```
LifeStudio/
├── index.html                 Home
├── package.json               Tailwind + dev server scripts
├── pages/
│   ├── about_page.html        About
│   ├── services.html          Services (Book now + View samples)
│   ├── contact.html           Contact details + message form
│   ├── Booking.html           Booking form (also shown in the Book now popup)
│   ├── reservation.html       Saved reservations
│   ├── Weddings.html, Debut.html, graduation.html, Ordination.html,
│   │   SchoolID.html, ID Materials.html      Sample galleries (scrolling strip)
│   ├── School Ceremonies.html Sample gallery (carousel + photo viewer)
│   └── Nav-Bar.html           Reference copy of the shared header
├── css/
│   ├── input.css              Tailwind entry: design tokens + which files to scan
│   ├── output.css             GENERATED - the only stylesheet pages load
│   └── custom/                fonts, base, components (type scale, buttons, nav), gallery
├── js/                        main (menu), reveal, booking-modal, booking, reservation-store,
│                              reservation, gallery, carousel, contact
├── assets/
│   ├── fonts/                 Self-hosted Cormorant Garamond + Montserrat (SIL OFL licence)
│   └── images/                All photos and artwork, grouped by purpose
└── _archive/                  Old/unused files kept for safety (safe to delete)
```

## Design system

Colors are defined once in `css/input.css` (`@theme`); reusable looks live in `css/custom/components.css`.

- **Palette:** `paper` (ivory page), `linen` + `sand` (champagne beiges), `ink` / `ink-soft` (rich brown text),
  `maroon` / `maroon-deep` (burgundy: buttons + active states), `wine` / `wine-deep` / `cocoa` (dark section colors),
  `brass` / `brass-deep` (gold lines and small gold text), `champagne` / `champagne-soft` (gold on dark backgrounds).
  Change a value in `@theme` and the whole site follows.
- **Section backgrounds:** `surface-ivory`, `surface-linen`, `surface-sand` (light), `surface-wine`, `surface-cocoa` (dark).
  Add `surface-frame` for a thin gold keyline inside a dark section. Buttons switch to gold automatically on dark surfaces.
- **Details:** `eyebrow` (small gold label), `divider-gold`, `ornament-rings` (faint corner rings on page headers),
  `frame` (gold ring + inner keyline on photographs), `offset-frame` (gold outline behind the collage),
  `field` / `field-box` (form inputs and pickers), `panel` (booking popup + pickers).
- **Type:** headings use `font-display` (Cormorant Garamond), everything else Montserrat.
  Ready-made sizes: `display-1`, `display-2`, `display-3`, `lead`, `copy`, `label`. (Unchanged.)
- **Buttons/links:** `btn btn-primary`, `btn btn-outline`, `btn btn-outline-light`, `link-quiet`. Add `btn-sm` for smaller.
- **Layout:** wrap content in `wrap` (centered, max 1240px).
- **Motion:** soft rise on page titles, fade on photographs (`data-reveal`), gentle button lift and frame hover.
  All switched off when the visitor prefers reduced motion.

## Things to know

- **Contact form** cannot send email yet (there is no server). It shows visitors
  the phone number / Facebook page instead. To make it real, connect a form
  service (Formspree, EmailJS...) inside `js/contact.js`.
- **Facebook** is shown as plain text (no URL was in the project). Add the page link where
  the `TODO` comment is in `pages/contact.html`, and in the footer of each page.
- **Reservations** are saved only in the browser that made them. The studio will not
  see them. That is how the original site worked too.
- **`_archive/`** holds the old stylesheets, stray copies of two pages, a duplicate logo,
  unused photos, and the images the redesign replaced (the service cards with text baked
  into them, the About text images, the soft-circles background). Nothing in the site depends
  on it - delete it whenever you are happy with the result.
- If a page uses a new Tailwind class, run `npm run build:css`, otherwise it will not
  appear (the stylesheet only contains classes it found in `index.html`, `pages/`, `js/`).
