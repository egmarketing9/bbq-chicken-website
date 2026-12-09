# Maintenance Guide – BB.Q Chicken East Malaysia Website

This guide is for anyone who needs to update the website, even if you have never seen this project before.
Follow the steps in order, and copy the examples exactly (including quotes `' '` and commas `,`).

**Contents**
1. [Overview](#1-overview)
2. [One-time setup on a new laptop](#2-one-time-setup-on-a-new-laptop)
3. [The safe update routine (every change)](#3-the-safe-update-routine-every-change)
4. [How to update content](#4-how-to-update-content)
5. [Contact form messages](#5-contact-form-messages)
6. [Access and ownership](#6-access-and-ownership)
7. [Troubleshooting](#7-troubleshooting)
8. [Safety rules](#8-safety-rules)

---

## 1. Overview

The official website of BB.Q Chicken East Malaysia. It is built with plain HTML, CSS and JavaScript.
There is no build step: the files you edit are exactly the files that go online.

| What | Where |
|---|---|
| Live website | https://bbq-chicken-website.web.app (the company domain is not connected yet) |
| Hosting | Firebase project **`bbq-chicken-website`** (free Spark plan) – https://console.firebase.google.com/project/bbq-chicken-website |
| Code | GitHub: https://github.com/egmarketing9/bbq-chicken-website |
| Contact form messages | Firebase → Firestore Database → `inquiries` (see [section 5](#5-contact-form-messages)) |

### Folder structure

| Folder / file | What it is |
|---|---|
| `public/` | **Everything visitors see.** Only this folder is uploaded to the website. |
| `public/*.html` | The 8 pages: `index` (Home), `about`, `menu`, `promotions`, `outlets`, `contact`, `privacy`, `404` |
| `public/data/` | **The content you will edit most** (menu, promotions, outlets, social links, announcement banner) |
| `public/css/style.css` | All the styling (colours, layout) |
| `public/js/` | Page behaviour (menu filters, contact form, etc.) – you rarely need to touch this |
| `public/images/` | Photos, logo (see [Adding photos](README.md#adding-photos)) |
| `firebase.json` | Hosting settings: security headers, caching |
| `firestore.rules` | Security rules for the contact form database |
| `.firebaserc` | Tells the Firebase tools which project to use |
| `README.md` | Project summary, photo guide and the **Before launch checklist** |

### The 4 files you will edit most

| File | What it controls |
|---|---|
| `public/data/menu-data.js` | Menu items, categories, best sellers, prices |
| `public/data/promotions-data.js` | Promotions (with start and end dates) |
| `public/data/outlets-data.js` | Outlet addresses, opening hours, phone numbers, map links |
| `public/data/site-data.js` | Social media links and the Contact page details |

Also in `public/data/`: `announcement-data.js` – the optional red bar at the top of every page (see [g. Announcement banner](#g-announcement-banner--publicdataannouncement-datajs)).

---

## 2. One-time setup on a new laptop

You only need to do this once per computer.

1. **Install these programs** (accept the default options):
   - Git: https://git-scm.com/downloads
   - Node.js – choose the **LTS** version: https://nodejs.org
   - Visual Studio Code: https://code.visualstudio.com

2. **Open a terminal in VS Code:** menu **Terminal → New Terminal**.

3. **Windows only – allow scripts to run** (needed for the Firebase tools):
   ```powershell
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
   ```

4. **Install the Firebase tools**, then check they work (it prints a version number):
   ```
   npm install -g firebase-tools
   firebase --version
   ```

5. **Download the website code** to your computer:
   ```
   git clone https://github.com/egmarketing9/bbq-chicken-website.git
   ```
   Then in VS Code: **File → Open Folder…** → choose the new `bbq-chicken-website` folder.

6. **Tell Git who you are** (used to label your changes):
   ```
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```

7. **Sign in to Firebase** (a browser window opens – use the Google account that has access to the project):
   ```
   firebase login
   firebase projects:list
   ```
   `bbq-chicken-website` must appear in the list. If it does not, ask an Owner to add you (see [section 6](#6-access-and-ownership)).

---

## 3. The safe update routine (every change)

Follow these steps **every time**, even for a one-word change. Run the commands in the VS Code terminal,
inside the `bbq-chicken-website` folder.

1. **Get the latest version first** (someone else may have made changes):
   ```
   git pull
   ```

2. **Make your change** in VS Code and save the file (`Ctrl+S`).

3. **Preview it on your computer:**
   ```
   firebase emulators:start --only hosting
   ```
   Open the address it prints after `Local server:` – usually http://127.0.0.1:5000
   (it may be 5002 or similar if 5000 is busy – always use the printed address).

4. **Check the pages you changed:**
   - Does it look right? Make the browser window narrow too, to see the phone layout.
   - Press `F12` → **Console** tab: there should be no new red errors.
     (Red "404" errors for photos are fine only if that photo has not been added yet.)

5. **Stop the preview:** click in the terminal and press `Ctrl+C` (type `Y` if asked).

6. **Save the change in Git and upload it to GitHub:**
   ```
   git status
   git add public/data/menu-data.js
   git commit -m "Add price for Golden Olive Chicken"
   git push
   ```
   - `git status` lists the files you changed – add each of them (replace `public/data/menu-data.js` with your files).
   - Write a short message that says **what** you changed.

7. **Publish to the live website:**
   ```
   firebase deploy --only hosting
   ```
   Wait for `Deploy complete!`.

8. **Check the live site** in a private window (**Incognito** in Chrome, **InPrivate** in Edge):
   https://bbq-chicken-website.web.app

**Something went wrong after publishing?** Firebase Console → **Hosting** → **Release history** →
on the previous version, click ⋮ → **Roll back**. The previous version is live again within a minute.
Then fix the problem calmly and publish again.

---

## 4. How to update content

**General rules for the data files:**
- Keep the quotes `' '` around text and the comma `,` at the end of each line.
- Each item goes from its `{` to its `},`.
- Text placeholders look like `'[PLACEHOLDER: …]'` – replace the whole thing, including the brackets.
- Each data file also has instructions at the top.

### a. Menu items – `public/data/menu-data.js`

This is a real item from the file:
```js
  {
    id: 'soy-garlic-chicken',
    name: 'Soy Garlic Chicken',
    category: 'fried-chicken',
    sizes: '5 pcs · 9 pcs',
    description: 'Fried chicken coated in soy garlic sauce.',
    image: 'images/menu/soy-garlic-chicken.jpg',
    price: null,
    bestSeller: true,
    bestSellerOrder: 2,
  },
```

**Sizes:** `sizes` is the small red line under the name, e.g. `'2 pcs · 4 pcs · 9 pcs'`.
`sizes: '',` shows no sizes line.

**Edit an item:** change the text between the quotes, e.g. the `description`.

**Add a price:** replace `null` with the number, **without quotes or "RM"**:
```js
    price: 12.9,
```
The website shows **RM 12.90**. `price: null` shows no price.

**Mark as a best seller** (shows a "Best Seller" label and puts it on the Home page):
```js
    bestSeller: true,
    bestSellerOrder: 7,
```
`bestSellerOrder` is its position on the Home page (1 = first). To remove it from best sellers:
`bestSeller: false,` and delete the `bestSellerOrder` line.

**Add an item:** copy a whole item (from `{` to `},`), paste it below another item and change every value.
- `id` must be unique: lowercase, dashes instead of spaces, e.g. `'honey-garlic-chicken'`.
- `category` must be one of the category ids at the top of the file:
  `'fried-chicken'`, `'grilled'`, `'rice-sets'`, `'combos'`, `'family-packs'`,
  `'burgers-rice-cups'`, `'sides'`.
- The category id is also its link, e.g. `menu.html#family-packs` opens the menu on Family Packs.
- Leave `image: '',` until you have a photo.

**Remove an item:** delete everything from its `{` to its `},` (including the comma).

**Add a category:** add a line to the `categories` list, e.g.
```js
  { id: 'desserts', label: 'Desserts' },
```
A filter button appears automatically. A category with no items shows "Coming soon…".

**Add a photo:** see [Adding photos](README.md#adding-photos). Then change `image: '',` to the path, e.g.
```js
    image: 'images/menu/grilled-wings.jpg',
```

### b. Promotions – `public/data/promotions-data.js`

The file contains a commented-out example. To add a promotion, copy the example, remove the `// ` at the
start of each line, and fill it in:
```js
export const promotions = [
  {
    id: 'year-end-combo',
    title: 'Year-End Combo',
    description: 'One or two sentences describing the offer.',
    image: '',
    startDate: '2026-12-01',
    endDate: '2026-12-31',
  },
];
```
- Dates use the format **YYYY-MM-DD**.
- The promotion shows **only between `startDate` and `endDate`** (both days included, Malaysia time).
- **Expired promotions disappear automatically** – you can delete them from the file later to keep it tidy.
- With no active promotions, the website shows a friendly "No promotions at the moment" message.
- More than one promotion: separate them with a comma after each `}`.
- Only publish real, approved offers.

### c. Outlets – `public/data/outlets-data.js`

A real outlet from the file, before and after (the "after" values are **examples only**):
```js
  // BEFORE
  {
    id: 'bintang-megamall-miri',
    name: 'Bintang Megamall Miri',
    city: 'Miri',
    state: 'Sarawak',
    address: '[PLACEHOLDER: outlet address]',
    openingHours: '[PLACEHOLDER: opening hours]',
    phone: '[PLACEHOLDER: phone number]',
    mapsUrl: '',
  },

  // AFTER (example values – use the real, confirmed details)
    address: 'Lot 123, Ground Floor, Bintang Megamall, 98000 Miri, Sarawak',
    openingHours: 'Daily, 10:00 am – 10:00 pm',
    phone: '+60 85-123 456',
    mapsUrl: 'https://maps.app.goo.gl/xxxxxxxxxxxx',
```
- A real phone number automatically becomes a **tap-to-call** link.
- **Google Maps link:** open the outlet in Google Maps → **Share** → **Copy link** → paste it between the
  quotes of `mapsUrl`. It must start with `https://`. While `mapsUrl` is empty `''`, the "Get Directions"
  button opens a Google Maps search instead.
- `state` must be exactly `'Sarawak'` or `'Sabah'` – that decides which group it appears in on the Outlets page.
- The order in the file is the order on the website (outlet cards, the Our Outlets banner photos and the homepage slideshow).
- `image`: the outlet's photo for the Our Outlets banner and the homepage slideshow, e.g.
  `image: 'images/outlets/bintang-megamall-miri.jpg'`. See **4e → Outlet photos** below.

### d. Social media links and contact details

**Social links – `public/data/site-data.js`** (shown in the footer of every page):
```js
  instagram: {
    label: '@bbqchicken_example',
    url: 'https://www.instagram.com/bbqchicken_example',
  },
```
- Copy the address from your browser's address bar (it must start with `https://`).
- For Instagram and TikTok, also replace `label` with the account name.
- While `url` is still a placeholder, the name is shown as plain text (never a broken link).

**Contact page details – `public/data/site-data.js`:**
```js
export const contactInfo = {
  email: 'hello@example.com',
  phone: '+60 88-123 456',
  businessInquiries: 'business@example.com',
};
```
A real email becomes a tap-to-email link; a real phone number becomes a tap-to-call link.

**⚠️ Footer contact details – also edit all 8 HTML pages.** The footer's Email / Phone / Business inquiries
lines are written directly in every page (not in `site-data.js`). In each of the 8 `.html` files, find:
```html
            <dd class="is-placeholder">[PLACEHOLDER: email address]</dd>
```
and replace it with the real detail, **removing `class="is-placeholder"`**:
```html
            <dd><a href="mailto:hello@example.com">hello@example.com</a></dd>
```
For a phone number: `<dd><a href="tel:+6088123456">+60 88-123 456</a></dd>` (the `tel:` part has no spaces or dashes).

Tip: VS Code can replace text in all files at once – press `Ctrl+Shift+H`, type the placeholder text in the
first box and the new text in the second, then click **Replace All**. Check the result in the preview.

### e. Photos

See **[Adding photos](README.md#adding-photos)** in the README: sizes, file names and how to switch each photo on.
Short version: put the file in the right `public/images/…` folder, then change `image: ''` in the data file
(menu, promotions) or remove the comment markers in the HTML (About gallery).
The About **Gallery** section is hidden until real photos exist: after switching its photos on, delete the
word ` hidden` from its `<section …>` line in `public/about.html` (see the note above it).
The **Our Story** photo on the About page uses the Bintang Megamall Miri outlet photo; change its `src` and `alt`
in `public/about.html` to use a different one.

**Outlet photos** (the background of the Our Outlets banner, side by side under a dark overlay, and the homepage
Welcome slideshow; the outlet cards have no photos)

| | |
|---|---|
| Shape and size | **4:3 landscape, 800 × 600 px** (anything else is cropped to fit) |
| Format | **JPG**, under **150 KB** (quality about 80) |
| File name | the outlet's `id`, e.g. `bintang-megamall-miri.jpg` |
| Folder | `public/images/outlets/` |

To **replace** a photo:
1. Keep the full-size original in `originals/outlets/` on your laptop. This folder is never uploaded to
   GitHub (it is in `.gitignore`).
2. Make the 800 × 600 version: in the Windows **Photos** app → **Edit** → **Crop** → aspect ratio **4:3**,
   then **Resize** to 800 × 600 and save as JPG. Any image editor works – just keep 4:3 and do not stretch.
3. Save it over the old file in `public/images/outlets/` with **exactly the same file name**.
4. Check that it is under 150 KB (right-click → **Properties**).

To **add** a photo for an outlet that has none (or a new outlet):
1. Steps 1–4 above, naming the file after the outlet's `id`.
2. In `public/data/outlets-data.js`, set that outlet's `image`:
   ```js
       image: 'images/outlets/eg-mall-inanam.jpg',
   ```
   While `image` is empty `''`, the banner shows a dark tile in its place and the slideshow skips that outlet.

In the slideshow, the photo's alt text (for screen readers) and the name label are added automatically from the
outlet's `name`. In the banner the photos are decoration only (no labels, hidden from screen readers).

**Browsers keep images for 7 days** (see the note below): after replacing a photo with the same file name, some
visitors may see the old one for a while. To show it immediately, save it under a new name (e.g.
`eg-mall-inanam-2.jpg`) and update `image` to match.

### f. Logo and favicon

**Logo** – the official stacked logo is used in the header and footer of all 8 pages:
- `public/images/logo/bbq-chicken-logo.png` – the original file from the company (1024×1024, not used by the pages).
- `public/images/logo/bbq-chicken-logo-web.png` – the version the website uses: white margins trimmed,
  resized to 180×240 (about 32 KB instead of 263 KB). It is shown 44 px tall on phones, 56 px on desktop,
  and on a white badge in the footer.

Next to the logo, the words **"BB.Q Chicken East Malaysia"** are normal text (class `brand__region`); on narrow
screens they wrap onto two lines ("BB.Q Chicken" / "East Malaysia"). The logo image is decorative (`alt=""`),
so screen readers read the name once, from the text.

**To replace the logo later** (e.g. with a horizontal or SVG version from the company):
1. Prepare a small web version (a few hundred pixels wide, ideally under 50 KB), and give it a **new file
   name**, e.g. `bbq-chicken-logo-horizontal.svg` (images are cached for 7 days – see the note below).
2. In **all 8 `.html` files** the logo appears **twice** (header and footer). Change `src` to the new file,
   and set `width` and `height` to the new file's real pixel size (or proportions, e.g. 600×150) so the
   page doesn't jump while it loads. In `404.html` the path starts with `/`.
3. A horizontal logo is much wider: the on-screen size is set by `.brand__logo` in `public/css/style.css`
   (section 6, "Logo / brand"). Preview on phone and desktop and ask a developer to adjust it if needed.

**Favicon** (the small icon in the browser tab and on phone home screens) – a temporary square crop of
the chicken icon (`public/images/logo/chicken-icon.png`, the source file), in 3 sizes in `public/images/logo/`:

| File | Size | Used for |
|---|---|---|
| `favicon-32.png` | 32×32 | Browser tabs and bookmarks |
| `favicon-192.png` | 192×192 | Android home screen / Google |
| `apple-touch-icon.png` | 180×180 | iPhone / iPad home screen |

To replace it (e.g. with an official icon file from the company):
1. Make the 3 sizes from a **square** icon, as PNG. The 192 and 180 versions need a little white space
   around the edge, because phones round the corners.
2. Give them **new file names** (e.g. `favicon-32-v2.png`), because images are cached for 7 days (see below).
3. In **all 8 `.html` files**, update the 3 lines under `<!-- Favicon: … -->` near the top
   (in `404.html` the paths start with `/`).

**Images are kept in visitors' browsers for 7 days.** When you *replace* an existing image, give the new
file a new name (e.g. `logo-2.svg`) and update the paths, so everyone sees the new version straight away.

### g. Announcement banner – `public/data/announcement-data.js`

A slim red bar at the very top of every page (above the navbar), with an optional link and a close button (✕).
Use it for short, important news, e.g. a new outlet opening or holiday closing days. **Only publish real,
approved information.**

**Add one** – copy the commented-out example inside the `[ ]`, remove the `// ` at the start of each line,
and fill it in:
```js
export const announcements = [
  {
    id: 'cny-2027-hours',
    message: 'One short sentence for the announcement.',
    linkText: 'View promotions',
    linkUrl: 'promotions.html',
    startDate: '2027-02-01',
    endDate: '2027-02-14',
  },
];
```
- **`id`** – lowercase with dashes. **Use a new `id` for every new announcement.** When a visitor closes
  the bar, their browser remembers that `id` and never shows it again. If you reuse an old `id`, people who
  closed the old announcement will not see the new one.
- **`message`** – keep it to one short sentence; it wraps onto two lines on phones.
- **Link (optional)** – `linkText` is the link's words, `linkUrl` is a page name (e.g. `promotions.html`,
  `outlets.html`) or a full address starting with `https://`. For no link, delete both lines.

**Schedule it** – the bar shows only from `startDate` to `endDate` (both days included, Malaysia time,
format **YYYY-MM-DD**). You can add it weeks in advance: it appears and disappears by itself.

**More than one?** Only the **first** active announcement in the list is shown. Put the most important one first.

**Remove it** – either let it expire (it disappears after `endDate`), or delete its block from `{` to `},`.
With no active announcement, no bar is shown at all.

**Fixing a typo** in a live announcement: just edit `message`. Keep the same `id` if it's a small fix; change
the `id` if you want visitors who already closed it to see it again.

### h. Homepage hero photo and page banner photos

**Homepage hero photo.** The homepage starts with one wide photo (2:1, e.g. 1774 × 887) that already contains
the BB.Q logo and slogan, so no text is placed on top of it. It comes in two sizes in `public/images/hero/`:
`hero-feast-1774.jpg` (computers) and `hero-feast-960.jpg` (tablets); the browser picks the right one.
Phones (screens below 600px) get a taller **4:3 crop**, `hero-feast-mobile.jpg` (900 × 675), cut so the
logo and slogan stay whole with a small margin on both sides.
To change it:
1. Make both sizes of the new photo, keeping the 2:1 shape, JPG quality about 80, the large one under ~400 KB,
   plus a phone version (4:3 or square, about 900 px wide, under ~250 KB) that keeps the logo and slogan whole.
   Use **new file names** (e.g. `hero-feast-2-1774.jpg`), because browsers keep images for 7 days.
2. In `public/index.html`, search for `hero__image` and change the file names in `src` and `srcset`
   (and `width`/`height` if the large file has a different size). The phone file is on the `<source>`
   line just above it: change its file name there too (and its `width`/`height` if the shape changes).
3. Update the `alt` text so it describes the new photo (including any words written on it).
4. Check in the emulator (`Ctrl+Shift+R`) on a computer and a phone.

**Page banners.** Every other page starts with a dark banner. Without a photo it shows the
branded background: near-black with a soft red glow and a faint dot pattern. You can add a photo to any
banner; it sits **under** the dark overlay, so the white text stays readable.

| Page | Photo file (inside `public/images/banners/`) |
|---|---|
| About Us | `about.jpg` |
| Our Menu | `menu.jpg` |
| Promotions | `promotions.jpg` |
| Our Outlets | none needed: it uses the 4 outlet photos automatically (see 4e) |
| Contact Us | `contact.jpg` |
| Privacy Policy | `privacy.jpg` |
| Page Not Found (404) | `404.jpg` |

**The photo:** landscape, **1920 px wide** (about 1920 × 1080), JPG quality about 75–80, **under ~400 KB**.
Keep the important part in the **middle**: phones show a narrow slice of the centre, and the heading covers
the middle of the photo, so busy details there are hidden anyway.

**To switch a photo on** (e.g. for the About page):
1. Save the photo as `public/images/banners/about.jpg` (create the `banners` folder if it doesn't exist).
2. Open `public/css/style.css` and search for `Banner photos`. You will see one line per page:
   ```css
   /* .page-banner--about         { --banner-photo: url("../images/banners/about.jpg"); } */
   ```
3. Remove the `/*` at the start and the `*/` at the end of **that line only**:
   ```css
   .page-banner--about         { --banner-photo: url("../images/banners/about.jpg"); }
   ```
4. Save, then check the page in the emulator (`Ctrl+Shift+R`).

Only switch a line on once the photo file is really there – otherwise the browser asks for a file that
doesn't exist. **To remove a photo again**, put the `/*` and `*/` back.

**Replacing a banner photo later:** browsers keep images for 7 days (see 4f), so save the new photo under a new
name (e.g. `about-2.jpg`) and change the file name in that CSS line.

---

## 5. Contact form messages

Every message sent through the Contact page is **saved in Firebase** (Firestore) **and emailed** to the staff
inbox through **Web3Forms**, a free form-to-email service.

**Enquiry emails**
- They go to the address chosen in the Web3Forms dashboard, currently **nigelgkt@egmcorporate.com**.
- Subject: "New website enquiry: <inquiry type> from <name>". Click **Reply** to answer the customer directly.
- **To change the recipient:** log in at https://web3forms.com → dashboard → **Linked Emails** → add the new
  address and confirm it from the verification email → open the form's **Settings** and choose the new address.
  No website change is needed.
- **Free plan limit: 250 submissions a month.** After that, emails stop until the next month, but messages are
  still saved in Firebase. So check Firebase from time to time too (below), especially in busy months.
- The **access key** is in `public/js/web3forms-config.js`. It is public by design (it can only send messages
  to our inbox), so it is fine on the website and in GitHub. To use a different key, change only that file.
- If the email fails, the visitor still sees "Thank you": the message is safe in Firebase.

**To read messages:**
1. Open https://console.firebase.google.com/project/bbq-chicken-website
2. Left menu: **Firestore Database** (under Build).
3. Click the **`inquiries`** collection. Each entry is one message.
4. Click an entry to see: `name`, `email`, `phone`, `inquiryType`, `outlet`, `message`, `consent`, `createdAt`.

**To delete a message:** open the entry → click the **⋮** menu at the top of the document panel → **Delete document** → confirm.
Be careful: deleted messages cannot be recovered.

**⚠️ These messages are personal data** (names, emails, phone numbers):
- Only staff who need to answer them should have access.
- Don't copy them into personal email, chat groups or spreadsheets unless needed to reply.
- Delete them when they are no longer needed, following the retention period in the
  Privacy Policy (`public/privacy.html`, section 7 – currently **[TO CONFIRM]**).

---

## 6. Access and ownership

**Recommendation:** the company should have **Owner** access to both Firebase and GitHub (and later the domain),
with at least **two** owners, so access is never lost if one person leaves.

### Firebase – add an Owner
1. Open https://console.firebase.google.com/project/bbq-chicken-website
2. Click the **⚙ gear** (next to "Project Overview") → **Project settings** → **Users and permissions** tab.
3. Click **Add member**, enter their Google account email, choose role **Owner**, click **Add member**.
4. They receive an invitation email and must **accept** it.

### GitHub – add a collaborator
1. Open https://github.com/egmarketing9/bbq-chicken-website
2. **Settings** → **Collaborators** → **Add people** → enter their GitHub username or email.
3. They must accept the invitation (sent by email).

A collaborator can edit the code but **does not own** the repository. For the company to truly own it, the
current owner can move it to a company GitHub account or organisation:
**Settings → General → Danger Zone → Transfer ownership**. (After a transfer, update links that mention
`egmarketing9`, e.g. in this guide.)

---

## 7. Troubleshooting

**My change doesn't show on the live site**
- Did you run `firebase deploy --only hosting` and see `Deploy complete!`?
- Open the site in a private window (Incognito / InPrivate), or press `Ctrl+Shift+R` to reload without the cache.
- Replaced a photo with the **same file name**? Browsers keep photos for 7 days – use a new file name.

**"Cannot GET /…" when previewing with Live Server**
- VS Code's Live Server extension serves the wrong folder for this project. Don't use it.
  Use `firebase emulators:start --only hosting` instead ([section 3](#3-the-safe-update-routine-every-change)).

**The preview opens on 5002 / 5003 instead of 5000**
- Another program is using port 5000. That's fine – use the address the terminal prints.
- Always stop the preview with `Ctrl+C`; closing the terminal window may leave it running in the background.
  (Restarting the computer also stops it.)

**The preview doesn't send the security headers**
- Known Windows issue with the local preview tool. The live site sends them correctly. Nothing to fix.

**"running scripts is disabled on this system"**
- Run this once in the VS Code terminal, then try again:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ```

**Firebase login problems** (e.g. "not authorized", or the project is missing)
- ```
  firebase logout
  firebase login
  firebase projects:list
  ```
- If your login expired: `firebase login --reauth`
- Make sure you sign in with the Google account that was added to the project ([section 6](#6-access-and-ownership)).

**The contact form shows "Sorry, something went wrong"**
1. On the Contact page press `F12` → **Console** tab and read the red error.
   - `permission-denied`: the message didn't pass the security rules, or the rules aren't deployed. Re-deploy them:
     `firebase deploy --only firestore:rules`
   - `Failed to fetch` / network error: check your internet connection, and https://status.firebase.google.com
2. Did someone change the form's fields? The fields in `public/js/contact.js` and the checks in
   `firestore.rules` must match – ask a developer.

**`git push` is rejected** ("Updates were rejected…")
- Someone else pushed first. Run `git pull`, check the preview again, then `git push`.

---

## 8. Safety rules

- **Never commit secrets:** no service account keys, Firebase Admin SDK files, `.env` files or passwords – not in
  `public/` and not anywhere in Git. `.gitignore` blocks the usual ones, but check `git status` before every commit.
  (The web config in `public/js/firebase-config.js` is public by design – that's fine.)
- **Never switch Firestore to "test mode"** and never loosen `firestore.rules`. Test mode lets anyone on the
  internet read and delete all contact messages.
- **Don't upgrade to the Blaze (pay-as-you-go) plan** without the company's approval – it can cost money.
  Everything this website does works on the free Spark plan.
- **Don't change the security settings in `firebase.json`** (the `Content-Security-Policy`, caching and other
  headers) without understanding them. Adding an outside service – e.g. an embedded Google Map, a Facebook
  widget or analytics – will be **blocked** until the `Content-Security-Policy` is updated by a developer.
- **Only publish real, approved information** – no invented prices, promotions or outlet details.
- **Before the official launch**, work through the **Before launch checklist** in `README.md`.
