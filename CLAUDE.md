# BB.Q Chicken East Malaysia – Official Website

## Project
- Public company/restaurant website for BB.Q Chicken East Malaysia.
- Plain HTML5, CSS3 and vanilla JavaScript (ES modules). No frameworks, no build tools, no unnecessary dependencies.
- Hosting: Firebase Hosting on the free Spark plan. Firestore only for the contact form (create-only rules). Firebase Auth reserved for a future admin dashboard (not built yet).
- All public files live in public/. Editable content lives in public/data/ (menu, outlets, promotions).
- Pages: Home, About Us, Our Menu, Promotions, Our Outlets, Contact Us, Privacy Policy, 404.
- Brand colours: Red #D71920, Black #111111, White #FFFFFF, Light Gray #F5F5F5.
- Layout inspiration: clean white sticky navbar (logo left, links right, active page in red, mobile hamburger), full-width hero image with dark overlay, centred white headline, red CTA button.
- The company has 4 outlets: Bintang Megamall Miri, Miri Times Square, Center Point Sabah, EG Mall Inanam. Addresses, hours and phone numbers are not yet provided.

## Content rules
- Never invent company information, menu items, prices, outlet details, promotions or business claims.
- Use clearly labelled placeholders, e.g. [PLACEHOLDER: outlet address].
- If there are no promotions, show an empty state, never fake offers.

## Working rules
- The developer is a beginner: explain simply, work one step at a time, and wait for confirmation before moving to the next step.
- Inspect existing files before modifying them. Do not change features that already work.
- Give complete files when a full file is needed.
- Mobile-first, accessible, SEO-friendly, fast-loading.
- NEVER run git push, create a GitHub repository, run firebase deploy, or change DNS/domain settings without explicit approval.
- NEVER add Cloud Functions, paid services or new infrastructure without explaining costs and getting approval.
- NEVER put secrets, private keys or Firebase Admin SDK credentials in public/ or in Git. Never ask for passwords or tokens.
- Do not assume or register the company domain.
