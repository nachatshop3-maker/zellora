# Zellora — Guide for Changing Hosting Later

*Written 2026-12-29. Nothing needs to happen today — this is here for the day you (or a developer you hire) decide to move the site to a different host, or to a different platform like WooCommerce, Shopify or YouCan.*

## Contents
1. [What the Zellora site is made of today](#1-what-the-zellora-site-is-made-of-today)
2. [Back everything up first](#2-back-everything-up-first)
3. [The universal playbook — works for any platform](#3-the-universal-playbook--works-for-any-platform)
4. [Compare your options](#4-compare-your-options)
5. [Move to another static/Node host (keep the same code)](#5-move-to-another-staticnode-host-keep-the-same-code)
6. [Move to WordPress + WooCommerce](#6-move-to-wordpress--woocommerce)
7. [Shopify, in brief](#7-shopify-in-brief)
8. [YouCan, in brief](#8-youcan-in-brief)
9. [The other projects in this workspace](#9-the-other-projects-in-this-workspace)
10. [Useful links](#10-useful-links)
11. [Security reminders](#11-security-reminders)

---

## 1. What the Zellora site is made of today

Zellora is simpler than most online stores. There is no traditional backend server and no separate database software — the code and the data live in the same place: the GitHub repository.

```
Visitor's browser
      │
      ▼
zellora-n2vb.vercel.app   (Vercel hosting — free plan, auto-deploys from GitHub)
      │
      ├── 14 static pages (plain HTML + CSS + JS) — the shop itself
      ├── /api/order.js    — 1 small serverless function, saves new orders
      ├── /admin.html      — older admin screen (still works, not the main one)
      └── /admin-react/    — the main admin screen (built from admin-src/)
      │
      ▼
GitHub repo: github.com/nachatshop3-maker/zellora (branch "main")
      └── data/*.json  — THIS is the database:
            products.json, orders.json, offers.json, site.json,
            pages.json, delivery.json, category-banners.json
```

**In plain words:**

- **The shop pages** (`index.html`, `salon.html`, `produit.html`, etc.) are plain static files. No build step, no framework. They read the JSON files in `data/` to show products, prices and offers.
- **The "database" is just JSON files inside the GitHub repo.** When someone uses an admin screen to add a product or change a setting, it commits a new version of the right `data/*.json` file straight to GitHub. There is no MySQL/Postgres database anywhere.
- **One serverless function**, `/api/order.js`, exists only to save new customer orders into `data/orders.json`. It is the only backend code on the whole site.
- **Two admin screens exist**: the newer `admin-react/` (a React app built from the `admin-src/` source folder — this is the main one going forward) and the older `admin.html` (kept working, not retired). Both talk **directly to GitHub's API from the browser**, not to the Vercel site itself. Whoever uses an admin pastes their own personal GitHub access token into that browser once; it is stored only in that browser (`localStorage`), never on a server.
- **One secret environment variable**: `GITHUB_TOKEN`, set in Vercel's project settings. Only `/api/order.js` uses it, to save orders server-side. **This guide never contains its value** — only Vercel's own settings screen should ever hold it.
- **Domain**: there is no custom domain yet. The site lives at the free address `https://zellora-n2vb.vercel.app`. There is also an older, unrelated Vercel project that also has "zellora" in its name (`zellora-rho.vercel.app`, under a different Vercel team) — it does **not** serve this site. Always double-check you are looking at `zellora-n2vb.vercel.app`'s own settings before changing anything.
- **No payment gateway.** Checkout is a form (name / phone / city / address) that saves to `data/orders.json`, with a WhatsApp link as a backup if saving ever fails.

---

## 2. Back everything up first

Do this before touching anything, even with no move planned yet. It takes about 10 minutes and changes nothing on the live site.

1. **Get the code.** Either:
   - `git clone https://github.com/nachatshop3-maker/zellora.git`, or
   - on github.com, open the repo → the green **Code** button → **Download ZIP** (no technical tools needed).

   This also backs up **all the data**, because the data is just the `data/*.json` files inside the same repo — nothing extra to export.
2. **Get the images.** Already included in the same clone/ZIP, inside `assets/`.
3. **(Optional) Turn the data into spreadsheets**, for opening in Excel/Google Sheets or handing to a developer. From inside the downloaded folder:

   ```bash
   python3 -c "
   import json, csv
   with open('data/products.json', encoding='utf-8') as f:
       rows = json.load(f)
   keys = sorted({k for r in rows for k in r})
   with open('products-export.csv', 'w', newline='', encoding='utf-8') as f:
       w = csv.DictWriter(f, fieldnames=keys)
       w.writeheader(); w.writerows(rows)
   "
   ```

   Do the same with `data/orders.json` → `orders-export.csv` (just change the two filenames). No Python installed? Any free "JSON to CSV" website works just as well — paste the file's content in, download the CSV.
4. **Write down the settings** (not the secret values): in Vercel → the `zellora-n2vb` project → Settings → Environment Variables, note that a variable named `GITHUB_TOKEN` exists. You don't need to write down what it *is* — only that it must be re-created on a new host.
5. **Keep a copy of this guide.** It is saved both in the repo at `docs/MIGRATION.md` and as a project file, so either copy works.

---

## 3. The universal playbook — works for any platform

This section applies whichever platform you end up choosing, including one not listed below.

### Zellora was built to be easy to move, because:
- The data is already plain **JSON** — every modern platform (Shopify, WooCommerce, YouCan, a custom site, even Excel) can read JSON or a CSV made from it. Nothing locks you into one database technology.
- The two admin screens talk **straight to GitHub**, not to the Vercel domain. Moving *hosting* does not break the admins, as long as the GitHub repo keeps being where the data lives. Only switching *away* from "GitHub as the database" (moving fully into WooCommerce's or Shopify's own database) retires the admins.
- The order form already has a **safe fallback**: if `/api/order` is ever missing (for example on a plain static host with no server code at all), the form shows a clear message and offers a WhatsApp link instead of silently failing. Nothing breaks if you move to a host that can't run the order-saving function.

### The one real decision: does your new host run server code (Node.js)?
- **Yes** (Netlify, Cloudflare Pages, Hostinger Cloud/VPS, Render, Railway, your own server…) → you can keep *all* of the current code. Only the small wrapper around `/api/order.js` needs adjusting to that host's own function format (Section 5). Everything else — the 14 pages, the data, both admins — moves as-is.
- **No** (a plain static host, GitHub Pages, a cheap shared-hosting plan with no Node.js) → the pages still work perfectly, but the order-saving function can't run there. Orders simply fall back to the WhatsApp button, or you wire the form to a free third-party form service (e.g. Formspree) instead of `/api/order`.
- **Switching off GitHub-as-database entirely** (WooCommerce, Shopify, YouCan) → this is not a "move", it is a rebuild on a new system that reuses the brand and the product data. Sections 6–8 cover this with the product fields mapped one by one.

### The safe way to cut over to a new host, on any platform
1. Set up the new host fully — deploy the code, add the `GITHUB_TOKEN` environment variable again (**create a brand-new token for this**, see Section 11) — but don't touch the domain/DNS yet. Every host gives you a temporary address to test on first (e.g. `your-site.netlify.app`).
2. Test everything on that temporary address: browse the pages, open both admins, place one real test order and check it actually saved.
3. Only once that works, point the real domain at the new host.
4. Keep the **old** host running for a day or two after switching. DNS changes don't reach every visitor instantly — it can take anywhere from a few minutes to about 48 hours to fully spread. This avoids anyone seeing a broken site in between.
5. Once the new host is confirmed getting real traffic and everything still works, cancel or delete the old host.

### About the domain
There is no custom domain yet (only `zellora-n2vb.vercel.app`). Buying a domain (from Namecheap, OVH, Hostinger, GoDaddy, or a Moroccan registrar for a `.ma` domain) is **completely separate** from where the site is hosted — you can buy the domain today and still decide where to host it later, and you can change hosts again in the future without ever buying a new domain. "Pointing" a domain at a host is always just a DNS setting made at your domain registrar.

---

## 4. Compare your options

| Option | Keeps the current code? | Best for | Rough cost | How hard |
|---|---|---|---|---|
| **Netlify** | Yes (small change to 1 function) | Fast, easy move off Vercel, similar free plan | Free tier, then usage-based | Easy |
| **Cloudflare Pages** | Yes (small change to 1 function) | Very generous free tier, fast worldwide | Free tier, then usage-based | Easy |
| **Hostinger** (Cloud/VPS plan) | Yes, on a plan with Node.js | One company for domain + hosting + email | Low-cost plans available | Easy–Medium |
| **Your own VPS/server** | Yes, full control | Full control, no platform limits | Cheap server, but your time (or a developer's) | Hard — you maintain updates/security yourself |
| **WordPress + WooCommerce** | No — rebuild | A familiar admin screen, huge plugin ecosystem, a real order/customer system out of the box | Hosting + maybe a theme/plugins | Medium–Hard (rebuild) |
| **Shopify** | No — rebuild | The easiest "real store" with real payment processing and support | ~$25–65+/month | Medium (rebuild, but guided by Shopify) |
| **YouCan** | No — rebuild | Morocco-focused: local payment (CMI), local delivery, WhatsApp built in | MAD-priced plans | Medium (rebuild, but guided, best local fit) |

**One opinion, worth exactly what free advice is worth:** to leave Vercel for a similarly free/cheap setup with almost no rebuild, pick **Netlify** or **Cloudflare Pages**. To grow into a full store with real online payment later, **YouCan** fits a Moroccan furniture brand especially well (built-in cash-on-delivery confirmation and local delivery); **Shopify** is the safer pick for the biggest ecosystem if a monthly fee isn't a concern. Pick **WooCommerce** only if self-hosting on WordPress specifically is wanted.

---

## 5. Move to another static/Node host (keep the same code)

The 14 shop pages and both admin screens copy over with **zero changes** on any of these. Only `/api/order.js` needs its outer "wrapper" rewritten to match the new host's function format — the part that reads GitHub and saves the order stays identical.

### 5.1 Netlify
1. On netlify.com: **Add new site → Import an existing project → GitHub** → pick `nachatshop3-maker/zellora`.
2. Build command: leave empty. Publish directory: `/` (the repo root).
3. Site settings → **Environment variables** → add `GITHUB_TOKEN` (a new token — see Section 11).
4. Netlify's current function format differs from Vercel's. Move the logic from `api/order.js` into `netlify/functions/order.mjs`, written like this (the same order-building and GitHub-saving logic goes inside, only the outer shape changes):

   ```js
   export default async function (request, context) {
     const body = await request.json();
     // ...the same order-building and GitHub-saving logic as api/order.js...
     return new Response(JSON.stringify({ ok: true }), {
       headers: { "Content-Type": "application/json" },
     });
   }
   export const config = { method: "POST", path: "/api/order" };
   ```
5. Keeping `path: "/api/order"` above means the front-end's existing `fetch('/api/order', …)` call needs no change at all.
6. Test on the temporary `….netlify.app` address before moving the domain.

### 5.2 Cloudflare Pages
1. On the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
2. Build command: none. Output directory: `/`.
3. Project → Settings → **Environment variables** → add `GITHUB_TOKEN`.
4. Cloudflare's functions live in a `/functions` folder that mirrors the URL path. Move the logic into `functions/api/order.js`:

   ```js
   export async function onRequestPost(context) {
     const body = await context.request.json();
     // ...the same order-building and GitHub-saving logic as api/order.js...
     return new Response(JSON.stringify({ ok: true }), {
       headers: { "Content-Type": "application/json" },
     });
   }
   ```
5. Test on the temporary `….pages.dev` address first.

### 5.3 Hostinger
Hostinger's Cloud and VPS plans support Node.js (check the specific plan first — the most basic shared-hosting plans may not). Two shapes are possible:
- **Simplest**: upload the 14 HTML pages plus `assets/`, `css/`, `js/`, `admin-react/` as a normal static site (works on any Hostinger plan), and either drop the order-saving function (falling back to WhatsApp ordering only) or point the order form at a third-party form service instead.
- **Full feature parity**: pick a Hostinger plan with Node.js, run a small Node/Express server that serves the static files and exposes a `POST /api/order` route running the same GitHub-saving logic as `api/order.js` today.
- This workspace also has a dedicated **Hostinger skill** (covers migrating an existing site and deploying to Hostinger) that can walk through the exact current steps when the day comes — a future session can run it directly instead of re-deriving the steps from scratch.

### 5.4 Your own VPS / server
Full control, but now you own what Vercel/Netlify/Hostinger used to handle:
1. A Linux server (any provider), with Node.js installed.
2. A web server (Nginx or Caddy) serving the 14 static pages and admin files.
3. The order function run as a small, always-on Node/Express process (e.g. `pm2 start server.js`) so it survives reboots and crashes, with the web server forwarding `/api/order` requests to it.
4. A free SSL certificate via Let's Encrypt (`certbot`), so the site runs on `https://`.
5. Security updates, backups and uptime monitoring are now your responsibility — the real cost of the extra control.

---

## 6. Move to WordPress + WooCommerce

This is **not a lift-and-shift** — WooCommerce stores products and orders in its own MySQL database, not in GitHub JSON files. Treat it as a rebuild that reuses Zellora's brand (colors, fonts, copy) and product data, not its code.

1. **Install WordPress + WooCommerce.** Most hosts (Hostinger included) offer a one-click WordPress install; add the free WooCommerce plugin afterwards.
2. **Rebuild the look.** Zellora's fonts are free Google Fonts (Playfair Display + DM Sans, Amiri for Arabic) — any WooCommerce theme can load the same fonts. Brand colors: warm ivory `#EEE7DC`, espresso brown `#38251E`, stone beige `#C7B8A2`, walnut `#806044`, champagne bronze `#AD8962`.
3. **Export products to a CSV WooCommerce understands**, then import via **Products → Import** in WP admin (WooCommerce's own built-in importer — no extra plugin needed for products). Verified current column names, from WooCommerce's own documentation (linked in Section 10):

   | Zellora's `data/products.json` field | WooCommerce CSV column | Notes |
   |---|---|---|
   | `slug` | `SKU` | |
   | `name_fr` | `Name` | the only required column |
   | `desc_fr` | `Description` | |
   | `price` (when no `old_price`) | `Regular price` | |
   | `old_price` + `price` (when both set) | `Regular price` = `old_price`, `Sale price` = `price` | Zellora shows `old_price` crossed out as the "before" price |
   | `room` + `collection` | `Categories` | comma-separated, e.g. `Salon, Moderne`; use `>` for parent>child |
   | `dims`, `material_fr`, `care_fr`, `origin_fr` | `Attribute 1 name`/`value(s)` … `Attribute 4 name`/`value(s)` | matches Zellora's own official product-label fields (Dimensions, Matière, Entretien, Origine) — reuse them as WooCommerce attributes rather than burying them in the description |
   | `image` | `Images` | needs a public URL — upload the files from `assets/products/` to the WordPress media library first, then use those URLs |
   | `in_stock` | `In stock?` | `1` or `0` |
   | `featured` | `Is featured?` | `1` or `0` |
   | `badge_fr`, `low_stock`, `reviews` | *(no direct match)* | WooCommerce has its own stock-badge and review system — drop these custom fields rather than forcing them in |

4. **Orders**: WooCommerce has no built-in CSV order importer (only product import is native). Two choices: (a) don't import `data/orders.json` at all — keep the CSV export from Section 2 as a historical sales record, and start fresh in WooCommerce from cut-over day, or (b) use a paid add-on (e.g. WooCommerce's own "Customer/Order CSV Import Suite") if keeping order history inside WooCommerce itself matters.
5. **Rebuild the other pages** (À propos, FAQ, Contact) as normal WordPress pages — there are only a handful, quick to do by hand.
6. **Redirects**, so old links and search rankings aren't lost. Once the new WordPress URLs are known, map every old one with a 301 redirect (a free plugin such as "Redirection" makes this quick):

   | Old URL | New URL | Type |
   |---|---|---|
   | `/index.html` | `/` | 301 |
   | `/salon.html`, `/chambre.html`, `/salle-a-manger.html`, `/decoration.html`, `/luminaires.html` | *(new permalinks)* | 301 |
   | `/collection-moderne.html`, `/collection-traditionnel.html`, `/collection-fusion.html` | *(new permalinks)* | 301 |
   | `/produit.html?slug=…` (22 products) | *(each product's new WooCommerce URL)* | 301 |
   | `/a-propos.html`, `/contact.html`, `/faq.html`, `/panier.html` | *(new permalinks)* | 301 |

7. **Keep WhatsApp ordering if wanted**: an "Order via WhatsApp" button can sit next to WooCommerce's normal Add to Cart/checkout — free plugins add this, or it can stay a plain custom link like today.
8. **Cut over the domain** only after fully testing the new WooCommerce site (Section 3's cut-over steps apply here too).

---

## 7. Shopify, in brief

Shopify is a paid, fully hosted platform — no server to manage, with real payment processing built in (something Zellora doesn't have today).
- **Products**: Shopify Admin → Products → Import, using **Shopify's own CSV template** (download it first — its column names differ from WooCommerce's, don't reuse the table above). Current key columns, per Shopify's own documentation: `Title` (required), `URL handle`, `Description`, `Vendor`, `Product category`/`Type`, `Price`, `Compare-at price` (Zellora's `old_price`), `SKU` (Zellora's `slug`), `Product image URL`, `Inventory quantity`.
- **Theme**: any Shopify "Online Store 2.0" theme (the free Dawn theme is a solid base) with its colors/fonts set to the brand palette above.
- **Orders & payments**: fully handled by Shopify, including real online payment — a genuine upgrade from today's WhatsApp-only checkout, at the cost of Shopify's monthly subscription.

---

## 8. YouCan, in brief

[YouCan](https://youcan.shop) is a Moroccan-built e-commerce platform, also used across North/West Africa — worth real consideration for a Moroccan furniture brand specifically, for its local-market features:
- **Products**: YouCan's dashboard has its own product import with its own CSV template — download that template first rather than reusing Shopify's or WooCommerce's column names.
- **Payments & delivery**: built-in Moroccan payment (CMI) and cash-on-delivery support, plus "YouCan Ship" (delivery) and "YouCan Confirm" (an order-confirmation-call service that cuts down on fake or failed cash-on-delivery orders) — things that otherwise need separate integrations on WooCommerce or Shopify.
- **WhatsApp ordering**: commonly offered as a native option, matching Zellora's current WhatsApp-first habits more closely than Shopify does.
- Pricing is in Moroccan dirhams, generally positioned as a lower-cost alternative to Shopify for the local market.

---

## 9. The other projects in this workspace

### Digilak landing page
- **What it is**: one single, self-contained HTML file (its own inline CSS/JS, no separate files, no backend, no database). Lead capture is just a WhatsApp link with a pre-filled message — there is no data to export.
- **Where it lives now**: inside a *different* GitHub repository, `rajaouassima-hash/salah`, at `website/digilak/index.html`, served as part of `salah-steel.vercel.app/digilak/`. (This guide's own repository access only covers `nachatshop3-maker/zellora` — moving or editing this file needs to happen from whichever project/thread has access to the `salah` repo.)
- **How to move it**: because everything is in one file, moving means copying that single file to any static host — it works immediately, with no rebuild. After moving, update two things inside the file's `<head>`: the WhatsApp number (if it should change) and the canonical/OG link tags, which currently point at the `salah-steel.vercel.app` address.

### Salah site (salah-steel.vercel.app)
- **What it is**: a larger site (repo `rajaouassima-hash/salah`, also outside this guide's GitHub access) with a real build step, whose lead-capture forms send data to a **Google Sheet** via a Google Apps Script "web app" — not stored in GitHub or on Vercel at all.
- **Backup**: cloning the repo backs up the *code*, but **not the leads** — the Google Sheet lives entirely in the connected Google account and must be exported separately (Google Sheets → File → Download → CSV/Excel).
- **Moving hosting**: since it already builds to a static output, it can move to any static/Node host the same way as Section 5 above. The Google Apps Script URL and its API key (secrets separate from Zellora's `GITHUB_TOKEN`) need to be re-added as environment variables on the new host.
- **Related, separate site**: there is also a booking page at `acquisition-system-salah.vercel.app` (a different repo, built with Next.js, the same Google-Sheets-via-Apps-Script pattern). If "moving the Salah site" ever comes up, check whether this booking site is included too — it needs a host that can run Next.js server code (Vercel, Netlify, or a Node server), not a plain static host.

### B7R admin
- **What it is**: **not a live site this project hosts.** It is a one-page HTML mock-up of a single screen ("pending vendor registrations"), built to match a screenshot of the real `b7r.ma` admin panel, using fake sample data — a design reference only, never deployed anywhere, saved among this project's files.
- **The real b7r.ma** is a separate, live business system this project does not have the code for — there is nothing to migrate for B7R today.
- **If B7R ever becomes a real build**: treat it as a fresh project with the same shape as Zellora's `admin-react` (its React-and-GitHub approach could be reused directly), and it would then follow this same guide once it has real code and real hosting.

---

## 10. Useful links

**Zellora's current stack**
- [GitHub repo](https://github.com/nachatshop3-maker/zellora)
- [Vercel documentation](https://vercel.com/docs) (today's host)

**Static/Node hosts**
- [Netlify documentation](https://docs.netlify.com/)
- [Netlify Functions, current format](https://docs.netlify.com/build/functions/api/)
- [Cloudflare Pages — get started](https://developers.cloudflare.com/pages/functions/get-started/)
- [Cloudflare Pages Functions API reference](https://developers.cloudflare.com/pages/functions/api-reference/)
- [Hostinger — Node.js hosting](https://www.hostinger.com/support/1583661-is-node-js-supported-at-hostinger/)
- [Hostinger — deploying a Node.js app](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)
- [Let's Encrypt (free SSL for a VPS)](https://letsencrypt.org/)

**WordPress / WooCommerce**
- [WooCommerce Product CSV Importer & Exporter](https://woocommerce.com/document/product-csv-importer/)
- [WooCommerce.com](https://woocommerce.com/)

**Shopify**
- [Shopify — using CSV files to import/export products](https://help.shopify.com/en/manual/products/import-export/using-csv)
- [Shopify CSV columns reference](https://help.shopify.com/en/manual/products/import-export/using-csv/csv-columns)

**YouCan**
- [YouCan](https://youcan.shop)
- [YouCan help center](https://youcan.shop/en/help)

---

## 11. Security reminders

- **Never put a real token or password value in this file, in chat, or in any commit.** This guide only ever names *which* environment variable is needed (`GITHUB_TOKEN`) — never its value.
- **Always create a brand-new token for a new host**, rather than copying an existing one from Vercel's settings into the new host's settings. Once the new host is confirmed working, delete/revoke the old token from GitHub (Settings → Developer settings → Personal access tokens).
- A **classic** GitHub personal access token with the `repo` scope has been the most reliable kind for this project (a fine-grained token works too, but it's easy to forget to set "Contents" to **Read and write** — the most common cause of a confusing permission error).
- Scope any new token to this repository only, not the whole GitHub account, whenever the token type allows it.
- The two admin screens' GitHub tokens live only in each browser's own storage — moving hosts doesn't require touching those at all; each person just logs into the admin again if they ever use a new browser or device.
