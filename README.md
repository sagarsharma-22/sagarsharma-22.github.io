# SAGAR — Innovation Beyond Limits.

Premium smartphone brand website built with **React 19**, **Vite 8**, **Tailwind CSS 4** and **React Router 7**.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## What's included

- **Homepage** — sticky glass navbar, animated aurora hero with 3D parallax device render, featured collection, six-card technology bento, flagship spotlight, comparison preview, brand story and a testimonial carousel.
- **Smartphones & Accessories** — responsive catalogue with live search, price/RAM filters and sorting.
- **Product Details** — multi-angle studio gallery, finish swatches, RAM/storage variants, discount calculation, full specifications, pincode delivery check and labelled sample reviews.
- **Compare** — interactive side-by-side comparison of up to four SAGAR phones.
- **E-commerce** — shopping cart drawer, wishlist, product search overlay, login/registration, checkout, order confirmation and order tracking timeline, all in Indian Rupees (₹).
- **Brand pages** — About, Contact with FAQ, Privacy Policy and Terms.
- **Accessibility & performance** — semantic landmarks, labelled controls, keyboard support, `prefers-reduced-motion`, scroll reveal via IntersectionObserver, and code-split production output.

## Visual identity

The device visuals are rendered with a custom CSS/SVG 3D component (`src/components/PhoneRender.jsx`) rather than external stock photography. This keeps every model's finish, camera layout and screen wallpaper consistent, sharp at any resolution, and free of broken image links.

## Backend integration

`src/services/api.js` defines an async service layer (`login`, `register`, `getSession`, `createOrder`, `getOrders`, `sendMessage`, `subscribeNewsletter`) backed by `localStorage` so the site works immediately without configuration.

To connect a real backend:
1. Set `VITE_API_BASE_URL` in `.env`.
2. Replace the localStorage helpers in `src/services/api.js` with `fetch()` calls to your endpoints.
3. For live payments, tokenise cards / create UPI intents server-side with Razorpay, Cashfree or Stripe and pass the payment reference into `createOrder()`.

Until real customer reviews are available, all testimonials and product reviews are explicitly labelled as **Sample Review / Preview** in the UI. Payment at checkout is a clearly labelled **Demo Payment** — no real charge is made.

## Live deployment

The site is published at **https://sagar-phones.deed.page/** (permanent, no account required, SPA fallback enabled so deep links like `/smartphones/sagar-ultra` work).

To redeploy after changes:

```bash
npm run build
npm run deploy:deed
```

`scripts/deploy-deed.mjs` uploads `dist/` via the deed.page API and saves the owner token to `~/.config/deed-page/token` so updates reuse the same URL. Set `DEED_SLUG` to publish under a different slug.

## Deploy to Netlify (instant anonymous preview)

```bash
npm run build
npm run deploy:netlify
```

`scripts/deploy-netlify-drop.mjs` publishes `dist/` via Netlify's anonymous Drop API and prints a live `*.netlify.app` URL plus a claim link. Netlify password-protects unclaimed anonymous drops; open the claim link and sign up/log in to make the site public and permanent.

## Deploy to GitHub Pages

The repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) and a client-side routing fallback (`public/404.html` + restore script in `index.html`), so deep links like `/smartphones/sagar-ultra` work on GitHub Pages.

**Publish with one command** (no local git installation needed):

```powershell
$env:GITHUB_TOKEN = "ghp_your_personal_access_token"
npm run deploy:github
```

The token needs repository creation + Contents read/write + Pages write permissions for `sagarsharma-22`. The script creates the public `sagarsharma-22.github.io` repository, pushes the source to `main`, enables Pages with the GitHub Actions source, and the workflow publishes to **https://sagarsharma-22.github.io/**.

If you already created the repo manually, you can also just set its Pages source to **GitHub Actions** and push `main`; the workflow handles the rest.

## Project structure

```
src/
  components/   Navbar, Footer, PhoneRender, ProductCard, CartDrawer, SearchOverlay, ...
  context/      StoreContext.jsx (cart, wishlist, auth, orders, compare, toasts)
  data/         products.js, content.js
  pages/        Home, Smartphones, ProductDetails, Accessories, Compare, About,
                Contact, Login, Checkout, OrderConfirmation, Orders, Wishlist, Legal, NotFound
  services/     api.js (backend adapter)
```
