# دُخان — Restaurant Landing Page

React + Vite landing page for a Lebanese charcoal-grill restaurant. Arabic (RTL), animated, responsive on desktop / Android / iOS browsers.

## Run it in VS Code

1. Open this folder in VS Code.
2. Open a terminal and install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open the printed local URL (usually http://localhost:5173) — it hot-reloads as you edit.

To build for production:
```bash
npm run build
```
Output goes to `dist/`. Preview it with `npm run preview`.

## Project structure

```
index.html                 entry HTML (fonts, meta tags)
src/
  main.jsx                 React root
  App.jsx                  composes all sections
  index.css                design tokens (colors/fonts), animations, responsive rules
  data/menu.js              menu content — edit dishes/prices here
  components/
    Navbar.jsx              sticky header + mobile menu
    Hero.jsx                landing section with animated smoke
    SmokeSVG.jsx            the animated smoke illustration
    About.jsx               "الحكاية" story + stats
    Menu.jsx                tabbed menu grid
    WhyUs.jsx               3-feature section
    Booking.jsx             reservation form
    Footer.jsx              footer + contact
    WhatsAppButton.jsx      floating WhatsApp button
    Reveal.jsx              scroll-reveal animation wrapper
```

## Things you'll probably want to change first

- **Colors / fonts** — all in `src/index.css` under `:root` (`--sumac`, `--brass`, `--zaatar`, etc.) and the Google Fonts link in `index.html`.
- **Menu items & prices** — `src/data/menu.js`.
- **WhatsApp number** — `src/components/WhatsAppButton.jsx`.
- **Branches / contact info** — `src/components/Footer.jsx`.
- **Booking form** — currently just shows a success message on submit (`src/components/Booking.jsx`); wire it up to your backend or a service like Formspree when ready.
- **Real photos** — swap the flat-color hero/section backgrounds for `<img>` tags or `background-image` once you have restaurant photography.
