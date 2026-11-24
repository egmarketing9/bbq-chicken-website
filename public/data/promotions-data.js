/* =====================================================
   PROMOTIONS DATA
   -----------------------------------------------------
   HOW TO ADD A PROMOTION
   1. Copy the example below and paste it inside the [ ].
   2. Remove the "// " at the start of each copied line.
   3. Fill in every field (keep the quotes ' ' around text).
   4. Put the promotion photo in public/images/promotions/
      and use the same file name in "image".
   5. If you add more than one promotion, separate them
      with a comma after the closing }.

   FIELDS
   - id:          unique name, lowercase, dashes instead of spaces
   - title:       short promotion name
   - description: one or two sentences about the offer
   - image:       path to the photo, e.g. 'images/promotions/my-promo.jpg'
   - startDate:   first day it shows, format YYYY-MM-DD
   - endDate:     last day it shows, format YYYY-MM-DD

   A promotion only appears between its startDate and endDate
   (both days included, Malaysia time). After the endDate it
   disappears from the website automatically.

   If there are no active promotions, the website shows:
   "No promotions at the moment. Follow us on Facebook..."
   ===================================================== */

export const promotions = [
  // {
  //   id: 'example-promotion',
  //   title: 'Promotion title',
  //   description: 'One or two sentences describing the offer.',
  //   image: 'images/promotions/example-promotion.jpg',
  //   startDate: '2026-12-01',
  //   endDate: '2026-12-31',
  // },
];
