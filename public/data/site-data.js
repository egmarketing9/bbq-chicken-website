/* =====================================================
   SITE-WIDE DATA (used in the footer on every page)
   -----------------------------------------------------
   HOW TO ADD THE REAL SOCIAL MEDIA LINKS
   1. Open the page/account in your browser and copy the
      address from the address bar (it starts with https://).
   2. Replace the '[PLACEHOLDER: ...]' text after url: with
      that address. Keep the quotes ' ' around it.
   3. For Instagram and TikTok, also replace the label with
      the account name (e.g. '@youraccount').
   4. Save. Every page updates automatically.

   While a url is still a placeholder (or does not start
   with https://), the website shows the name as plain text,
   so visitors never see a broken link.
   ===================================================== */

export const socialLinks = {
  facebookEastMalaysia: {
    label: 'BB.Q Chicken East Malaysia',
    url: 'https://www.facebook.com/share/1AAAee1Vk2/',
  },

  facebookMalaysia: {
    label: 'BB.Q Chicken Malaysia',
    url: 'https://www.facebook.com/share/1JpachUB6w/',
  },

  instagram: {
    label: '@bb.q_eastmalaysiaofficial',
    url: 'https://www.instagram.com/bb.q_eastmalaysiaofficial/',
  },

  tiktok: {
    label: '@bbqchickeneastmalaysia',
    url: 'https://www.tiktok.com/@bbqchickeneastmalaysia',
  },
};


/* =====================================================
   CONTACT DETAILS (shown on contact.html)
   -----------------------------------------------------
   Replace each '[PLACEHOLDER: ...]' with the real, confirmed
   detail. Keep the quotes ' ' around it.
   - A real email address (e.g. 'hello@example.com') becomes
     a tap-to-email link.
   - A real phone number (e.g. '+60 88-123 456') becomes a
     tap-to-call link.
   - businessInquiries can be an email address or a phone number.
   - There is no single company phone number, so the Contact page
     and the footer link to Our Outlets (each outlet's number is
     in data/outlets-data.js).
   Note: the footer on every page has the email typed directly in
   its HTML. If the email changes, update it here AND in the
   footer of all 8 pages.
   ===================================================== */

export const contactInfo = {
  email: 'bb.qchickenoneplace@gmail.com',
  businessInquiries: 'bb.qchickenoneplace@gmail.com',
};


/* =====================================================
   SCROLLING PHRASES (homepage strip below the big banner)
   -----------------------------------------------------
   - Add, remove or reorder phrases; keep the quotes ' '
     and the comma after each one.
   - The styles take turns in this order: red outline,
     grey-beige, bold black.
   - Keep each phrase short (about 2–5 words).
   - An empty list [] hides the strip.
   ===================================================== */

export const marqueePhrases = [
  'Korean Fried Chicken',
  'Crispy. Saucy. Korean.',
  'Now in East Malaysia',
];
