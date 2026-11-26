# BB.Q Chicken East Malaysia – Official Website

Public company and restaurant website for BB.Q Chicken East Malaysia.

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

## Before launch checklist
- [ ] Remove the `X-Robots-Tag: noindex, nofollow` header from `firebase.json`
- [ ] Remove `noindex` from `public/privacy.html` once the policy is approved
- [ ] Replace all `[PLACEHOLDER]` and `[TO CONFIRM]` content
- [ ] Add the real logo, photos, social links and outlet details
- [x] Connect the contact form (Firestore)
- [ ] Add the company as an Owner of the Firebase project
- [ ] Connect the company domain
- [ ] Add a 1200×630 sharing image at `public/images/og-image.jpg`
- [ ] Update `og:url`, `og:image` and `twitter:image` to the final domain (all pages)
- [ ] Replace the placeholder `public/favicon.svg` with the official logo icon
