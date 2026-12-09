# BB.Q Chicken East Malaysia – Official Website

Public company and restaurant website for BB.Q Chicken East Malaysia.

**Maintaining the website?** See [MAINTENANCE.md](MAINTENANCE.md) for step-by-step instructions.

## Tech stack
- HTML5, CSS3, JavaScript (ES modules) – no frameworks
- Firebase Hosting (Spark/free plan)
- Firestore – contact form only (planned)
- Git + GitHub for version control

## Folder structure
| Folder / file          | Purpose                                         |
|------------------------|-------------------------------------------------|
| `public/`              | Everything visitors see (deployed to Firebase)  |
| `public/css/`          | Stylesheets                                     |
| `public/js/`           | Page behaviour (navigation, filters, forms)     |
| `public/data/`         | Menu, outlet and promotion data – edit to update content |
| `public/images/`       | Logo, hero, menu, promotion, outlet and About photos |
| `.gitignore`           | Files Git must never upload (secrets, logs)     |

## Pages
Home · About Us · Our Menu · Promotions · Our Outlets · Contact Us · Privacy Policy

## Status
- [x] Phase 1 – Project setup (in progress)
- [ ] Phase 2 – Homepage
- [ ] Phase 3 – Additional pages
- [ ] Phase 4 – Functionality
- [ ] Phase 5 – Firebase integration
- [ ] Phase 6 – Testing and optimisation
- [ ] Phase 7 – Deployment
- [ ] Custom company domain

## Content status
All company information, menu items, outlet details and promotions are
**placeholders** until confirmed by BB.Q Chicken East Malaysia.

## Adding photos
Use **WebP** or a well-compressed **JPG** (quality about 75–80). A free tool such as Squoosh (squoosh.app) can resize and compress photos.

| Photo | File (inside `public/`) | Size | Aim for |
|---|---|---|---|
| Hero (homepage) | `images/hero/hero-feast-1774.jpg` + `hero-feast-960.jpg` (see MAINTENANCE.md → 4h) | 2:1, large copy up to 1920 px wide | under ~400 KB |
| Page banners | `images/banners/<page>.jpg`, e.g. `about.jpg` | 1920 px wide | under ~400 KB |
| Menu cards | `images/menu/<item id>.jpg`, e.g. `soy-garlic-chicken.jpg` | about 800×600 (4:3) | under ~200 KB |
| Promotions | `images/promotions/<promotion id>.jpg` | about 800×600 (4:3) | under ~200 KB |
| About gallery | `images/about/about-1.jpg` … `about-6.jpg` | about 800×600 (4:3) | under ~200 KB |
| Sharing image | `images/og-image.jpg` | exactly 1200×630 | under ~300 KB |

Keep these exact file names (lowercase, dashes, no spaces). If you use WebP, write `.webp` instead of `.jpg` in the path.

**How to switch a photo on:**
- **Menu / promotions:** add the photo file to the folder, then in `public/data/menu-data.js` (or `promotions-data.js`) change `image: ''` to the path, e.g. `image: 'images/menu/grilled-wings.jpg'`. Each menu item without a photo already notes its planned path.
- **About gallery:** in `public/about.html`, remove the comment markers around that photo's `<img>` line (see the note above the gallery), then delete ` hidden` from the gallery's `<section>` line to show it.
- **Hero / page banners:** see MAINTENANCE.md → **4h. Banner photos** (one line to switch on in `public/css/style.css`).

**Replacing a photo later:** give the new file a new name (e.g. `soy-garlic-chicken-2.jpg`) and update the path. Visitors' browsers keep photos for 7 days, so a replacement with the same name may not show straight away.

## Before launch checklist
- [ ] Remove the `X-Robots-Tag: noindex, nofollow` header from `firebase.json`
- [ ] Remove `noindex` from `public/privacy.html` once the policy is approved
- [ ] Replace all `[PLACEHOLDER]` and `[TO CONFIRM]` content
- [ ] Add photos, social links and outlet details
- [x] Connect the contact form (Firestore)
- [ ] Add the company as an Owner of the Firebase project
- [ ] Connect the company domain
- [x] Add a 1200×630 sharing image at `public/images/og-image.jpg`
- [ ] Update `og:url`, `og:image` and `twitter:image` to the final domain (all pages)
- [x] Favicon: done with a temporary crop of the chicken icon (`public/images/logo/favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`) – replace it with an official icon file if the company provides one
- [ ] Ask the company for transparent PNG/SVG, white and horizontal logo versions
- [ ] Ask the designer for a square (1:1) phone version of the hero banner
- [ ] Replace "Details coming soon." on the Combos and Family Packs once their contents are confirmed
- [ ] Add real restaurant photos to the About gallery and show it again
- [ ] Consider self-hosting Google Fonts (faster first display; Google Fonts could then be removed from the CSP and the privacy policy)
