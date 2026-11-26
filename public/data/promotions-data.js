/* =====================================================
   PROMOTIONS DATA
   -----------------------------------------------------
   HOW TO ADD A PROMOTION
   1. Copy the example below and paste it inside the [ ].
   2. Remove the "// " at the start of each copied line.
   3. Fill in every field (keep the quotes ' ' around text).
   4. Add the photo file to public/images/promotions/,
      then put its path in "image" (or leave image: '' for now).
   5. If you add more than one promotion, separate them
      with a comma after the closing }.

   FIELDS
   - id:          unique name, lowercase, dashes instead of spaces
   - title:       short promotion name
   - description: one or two sentences about the offer
   - image:       '' (empty) = no photo yet: a grey placeholder is shown
                  and nothing is downloaded.
                  To add a photo: add the photo file to images/promotions/,
                  then put its path here, e.g.
                  image: 'images/promotions/my-promo.jpg',
                  (see "Adding photos" in README.md for sizes)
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
