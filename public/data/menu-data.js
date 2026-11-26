/* =====================================================
   MENU DATA (used by menu.html)
   -----------------------------------------------------
   HOW TO ADD A MENU ITEM
   1. Copy one item below, from its { to its },
   2. Paste it into the list and change the details.
   3. Keep the comma after the closing } and the quotes ' '
      around text.

   ITEM FIELDS
   - id:          unique name, lowercase, dashes instead of spaces.
                  Also used as the photo name: images/menu/<id>.jpg
   - name:        name shown on the card
   - category:    must match one of the category ids below
                  (e.g. 'fried-chicken')
   - description: one short sentence
   - image:       '' (empty) = no photo yet: a grey placeholder is shown
                  and nothing is downloaded.
                  To add a photo: add the photo file to images/menu/
                  (name it after the id, e.g. golden-olive-chicken.jpg),
                  then put its path here:
                  image: 'images/menu/golden-olive-chicken.jpg',
                  (see "Adding photos" in README.md for sizes)
   - price:       null = no price shown.
                  A number shows a price, e.g. 12.9 shows "RM 12.90".
                  Write numbers WITHOUT quotes or "RM".
   - bestSeller:  true shows a small "Best Seller" label, otherwise false
                  (best sellers also appear on the homepage)
   - bestSellerOrder: (best sellers only) position on the homepage,
                  1 = first. Items without a number come last.

   HOW TO ADD A CATEGORY
   Add { id: 'your-id', label: 'Button Text' } to the categories
   list. A filter button appears automatically, in the order of
   this list. A category with no items shows "Coming soon...".
   ===================================================== */

export const categories = [
  { id: 'fried-chicken', label: 'Fried Chicken' },
  { id: 'grilled-chicken', label: 'Grilled Chicken' },
  { id: 'sides', label: 'Sides' },
  { id: 'drinks', label: 'Drinks' },
];

export const menuItems = [
  /* ----- Fried Chicken ----- */
  {
    id: 'golden-olive-chicken',
    name: 'Golden Olive Chicken',
    category: 'fried-chicken',
    description: 'Crispy, golden fried chicken served the classic BB.Q way.',
    image: '', // no photo yet – add later: 'images/menu/golden-olive-chicken.jpg'
    price: null,
    bestSeller: true,
    bestSellerOrder: 1,
  },
  {
    id: 'golden-fried-chicken',
    name: 'Golden Fried Chicken',
    category: 'fried-chicken',
    description: 'Classic fried chicken with a crunchy, golden coating.',
    image: '', // no photo yet – add later: 'images/menu/golden-fried-chicken.jpg'
    price: null,
    bestSeller: false,
  },
  {
    id: 'golden-fried-chicken-strips',
    name: 'Golden Fried Chicken Strips',
    category: 'fried-chicken',
    description: 'Tender chicken strips fried until golden and crunchy.',
    image: '', // no photo yet – add later: 'images/menu/golden-fried-chicken-strips.jpg'
    price: null,
    bestSeller: true,
    bestSellerOrder: 6,
  },
  {
    id: 'soy-garlic-chicken',
    name: 'Soy Garlic Chicken',
    category: 'fried-chicken',
    description: 'Crispy fried chicken coated in a savoury soy garlic sauce.',
    image: '', // no photo yet – add later: 'images/menu/soy-garlic-chicken.jpg'
    price: null,
    bestSeller: true,
    bestSellerOrder: 2,
  },
  {
    id: 'cheesling-chicken',
    name: 'Cheesling Chicken',
    category: 'fried-chicken',
    description: 'Fried chicken finished with a cheesy seasoning.',
    image: '', // no photo yet – add later: 'images/menu/cheesling-chicken.jpg'
    price: null,
    bestSeller: true,
    bestSellerOrder: 3,
  },
  {
    id: 'mala-hot-chicken',
    name: 'Mala Hot Chicken',
    category: 'fried-chicken',
    description: 'Fried chicken with the bold, tingly heat of mala spice.',
    image: '', // no photo yet – add later: 'images/menu/mala-hot-chicken.jpg'
    price: null,
    bestSeller: true,
    bestSellerOrder: 4,
  },
  {
    id: 'red-spicy-chicken',
    name: 'Red Spicy Chicken',
    category: 'fried-chicken',
    description: 'Fried chicken with a fiery red spice for those who like it hot.',
    image: '', // no photo yet – add later: 'images/menu/red-spicy-chicken.jpg'
    price: null,
    bestSeller: false,
  },

  /* ----- Grilled Chicken ----- */
  {
    id: 'korean-charbroiled-chicken',
    name: 'Korean Charbroiled Chicken',
    category: 'grilled-chicken',
    description: 'Chicken grilled over the flame for a smoky, charred flavour.',
    image: '', // no photo yet – add later: 'images/menu/korean-charbroiled-chicken.jpg'
    price: null,
    bestSeller: true,
    bestSellerOrder: 5,
  },
  {
    id: 'jamaican-jerk-grilled-chicken',
    name: 'Jamaican Jerk Grilled Chicken',
    category: 'grilled-chicken',
    description: 'Grilled chicken with bold, smoky jerk-style spices.',
    image: '', // no photo yet – add later: 'images/menu/jamaican-jerk-grilled-chicken.jpg'
    price: null,
    bestSeller: false,
  },

  /* ----- Sides: no items yet ----- */

  /* ----- Drinks: no items yet ----- */
];
