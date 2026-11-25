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
    url: '[PLACEHOLDER: Facebook page link]',
  },

  facebookMalaysia: {
    label: 'BB.Q Chicken Malaysia',
    url: '[PLACEHOLDER: Facebook page link]',
  },

  instagram: {
    label: '[PLACEHOLDER: Instagram account name]',
    url: '[PLACEHOLDER: Instagram link]',
  },

  tiktok: {
    label: '[PLACEHOLDER: TikTok account name]',
    url: '[PLACEHOLDER: TikTok link]',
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
   Note: the footer still shows its own placeholders for now.
   ===================================================== */

export const contactInfo = {
  email: '[PLACEHOLDER: email address]',
  phone: '[PLACEHOLDER: phone number]',
  businessInquiries: '[PLACEHOLDER: business inquiries contact]',
};
