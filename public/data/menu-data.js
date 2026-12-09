/* =====================================================
   MENU DATA (used by menu.html and the homepage best sellers)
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
   - sizes:       sizes shown under the name, e.g. '5 pcs · 9 pcs'.
                  '' (empty) = no sizes line.
   - description: one short sentence
   - image:       '' (empty) = no photo yet: a grey placeholder is shown
                  and nothing is downloaded.
                  To add a photo: add the photo file to images/menu/
                  (name it after the id, e.g. grilled-wings.jpg),
                  then put its path here:
                  image: 'images/menu/grilled-wings.jpg',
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
   The id is also the link to that category, e.g. menu.html#sides
   ===================================================== */

export const categories = [
  { id: 'fried-chicken', label: 'Fried Chicken' },
  { id: 'grilled', label: 'Grilled' },
  { id: 'rice-sets', label: 'Rice Sets' },
  { id: 'combos', label: 'Combos' },
  { id: 'family-packs', label: 'Family Packs' },
  { id: 'burgers-rice-cups', label: 'Burgers & Rice Cups' },
  { id: 'sides', label: 'Sides' },
];

export const menuItems = [
  /* ----- Fried Chicken ----- */
  {
    id: 'golden-chicken',
    name: 'Golden Chicken',
    category: 'fried-chicken',
    sizes: '2 pcs · 4 pcs · 9 pcs',
    description: 'Fried chicken pieces in a golden coating.',
    image: 'images/menu/golden-chicken.jpg',
    price: null,
    bestSeller: true,
    bestSellerOrder: 1,
  },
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
  {
    id: 'hot-hot-chicken',
    name: 'Hot Hot Chicken',
    category: 'fried-chicken',
    sizes: '5 pcs · 9 pcs',
    description: 'Fried chicken coated in Hot Hot sauce.',
    image: 'images/menu/hot-hot-chicken.jpg',
    price: null,
    bestSeller: true,
    bestSellerOrder: 3,
  },
  {
    id: 'mala-chicken',
    name: 'Mala Chicken',
    category: 'fried-chicken',
    sizes: '5 pcs · 9 pcs',
    description: 'Fried chicken coated in mala sauce.',
    image: 'images/menu/mala-chicken.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'gang-jeong-chicken',
    name: 'Gang Jeong Chicken',
    category: 'fried-chicken',
    sizes: '5 pcs · 9 pcs',
    description: 'Fried chicken coated in Gang Jeong sauce.',
    image: 'images/menu/gang-jeong-chicken.jpg',
    price: null,
    bestSeller: true,
    bestSellerOrder: 4,
  },

  /* ----- Grilled ----- */
  {
    id: 'grilled-wings',
    name: 'Grilled Wings',
    category: 'grilled',
    sizes: '6 pcs',
    description: 'Grilled chicken wings.',
    image: 'images/menu/grilled-wings.jpg',
    price: null,
    bestSeller: false,
  },

  /* ----- Rice Sets ----- */
  {
    id: 'golden-chicken-set',
    name: 'Golden Chicken Set',
    category: 'rice-sets',
    sizes: '',
    description: 'Golden Chicken served with rice.',
    image: 'images/menu/golden-chicken-set.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'soy-garlic-set',
    name: 'Soy Garlic Set',
    category: 'rice-sets',
    sizes: '',
    description: 'Soy Garlic Chicken served with rice.',
    image: 'images/menu/soy-garlic-set.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'hot-hot-set',
    name: 'Hot Hot Set',
    category: 'rice-sets',
    sizes: '',
    description: 'Hot Hot Chicken served with rice.',
    image: 'images/menu/hot-hot-set.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'mala-set',
    name: 'Mala Set',
    category: 'rice-sets',
    sizes: '',
    description: 'Mala Chicken served with rice.',
    image: 'images/menu/mala-set.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'gang-jeong-set',
    name: 'Gang Jeong Set',
    category: 'rice-sets',
    sizes: '',
    description: 'Gang Jeong Chicken served with rice.',
    image: 'images/menu/gang-jeong-set.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'jamaican-grilled-set',
    name: 'Jamaican Grilled Set',
    category: 'rice-sets',
    sizes: '',
    description: 'Jamaican-style grilled chicken served with rice.',
    image: 'images/menu/jamaican-grilled-set.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'spicy-charbroiled-set',
    name: 'Spicy Charbroiled Set',
    category: 'rice-sets',
    sizes: '',
    description: 'Spicy charbroiled chicken served with rice.',
    image: 'images/menu/spicy-charbroiled-set.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'korean-charbroiled-set',
    name: 'Korean Charbroiled Set',
    category: 'rice-sets',
    sizes: '',
    description: 'Charbroiled chicken served with rice.',
    image: 'images/menu/korean-charbroiled-set.jpg',
    price: null,
    bestSeller: false,
  },

  /* ----- Combos ----- */
  {
    id: 'combo-1',
    name: 'Combo 1',
    category: 'combos',
    sizes: '',
    description: 'Details coming soon.',
    image: 'images/menu/combo-1.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'combo-2',
    name: 'Combo 2',
    category: 'combos',
    sizes: '',
    description: 'Details coming soon.',
    image: 'images/menu/combo-2.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'combo-3',
    name: 'Combo 3',
    category: 'combos',
    sizes: '',
    description: 'Details coming soon.',
    image: 'images/menu/combo-3.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'combo-4',
    name: 'Combo 4',
    category: 'combos',
    sizes: '',
    description: 'Details coming soon.',
    image: 'images/menu/combo-4.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'combo-5',
    name: 'Combo 5',
    category: 'combos',
    sizes: '',
    description: 'Details coming soon.',
    image: 'images/menu/combo-5.jpg',
    price: null,
    bestSeller: false,
  },

  /* ----- Family Packs ----- */
  {
    id: 'family-pack-1',
    name: 'Family Pack 1',
    category: 'family-packs',
    sizes: '',
    description: 'Details coming soon.',
    image: 'images/menu/family-pack-1.jpg',
    price: null,
    bestSeller: true,
    bestSellerOrder: 5,
  },
  {
    id: 'family-pack-2',
    name: 'Family Pack 2',
    category: 'family-packs',
    sizes: '',
    description: 'Details coming soon.',
    image: 'images/menu/family-pack-2.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'family-pack-3',
    name: 'Family Pack 3',
    category: 'family-packs',
    sizes: '',
    description: 'Details coming soon.',
    image: 'images/menu/family-pack-3.jpg',
    price: null,
    bestSeller: false,
  },

  /* ----- Burgers & Rice Cups ----- */
  {
    id: 'k-burger-honey-glazed',
    name: 'K-Burger Honey Glazed',
    category: 'burgers-rice-cups',
    sizes: '',
    description: 'Chicken burger with a honey glaze.',
    image: 'images/menu/k-burger-honey-glazed.jpg',
    price: null,
    bestSeller: true,
    bestSellerOrder: 6,
  },
  {
    id: 'k-burger-hot-hot',
    name: 'K-Burger Hot Hot',
    category: 'burgers-rice-cups',
    sizes: '',
    description: 'Chicken burger with Hot Hot sauce.',
    image: 'images/menu/k-burger-hot-hot.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'rice-cup-teriyaki',
    name: 'Rice Cup Teriyaki',
    category: 'burgers-rice-cups',
    sizes: '',
    description: 'Rice cup topped with chicken and teriyaki sauce.',
    image: 'images/menu/rice-cup-teriyaki.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'rice-cup-hot-hot',
    name: 'Rice Cup Hot Hot',
    category: 'burgers-rice-cups',
    sizes: '',
    description: 'Rice cup topped with chicken and Hot Hot sauce.',
    image: 'images/menu/rice-cup-hot-hot.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'rice-cup-mala',
    name: 'Rice Cup Mala',
    category: 'burgers-rice-cups',
    sizes: '',
    description: 'Rice cup topped with chicken and mala sauce.',
    image: 'images/menu/rice-cup-mala.jpg',
    price: null,
    bestSeller: false,
  },

  /* ----- Sides ----- */
  {
    id: 'cheese-stick',
    name: 'Cheese Stick',
    category: 'sides',
    sizes: '2 pcs · 3 pcs · 5 pcs',
    description: 'Fried cheese sticks.',
    image: 'images/menu/cheese-stick.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'gangnam-sausage',
    name: 'Gangnam Sausage',
    category: 'sides',
    sizes: '',
    description: 'Battered sausage on a stick, topped with sauces.',
    image: 'images/menu/gangnam-sausage.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'mozza-sausage',
    name: 'Mozza Sausage',
    category: 'sides',
    sizes: '',
    description: 'Battered sausage on a stick, topped with sauces.',
    image: 'images/menu/mozza-sausage.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'fries',
    name: 'Fries',
    category: 'sides',
    sizes: '',
    description: 'French fries.',
    image: 'images/menu/fries.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'korean-rice',
    name: 'Korean Rice',
    category: 'sides',
    sizes: '',
    description: 'A side of rice.',
    image: 'images/menu/korean-rice.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'corn-salad',
    name: 'Corn Salad',
    category: 'sides',
    sizes: '',
    description: 'A side of corn salad.',
    image: 'images/menu/corn-salad.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'coleslaw',
    name: 'Coleslaw',
    category: 'sides',
    sizes: '',
    description: 'A side of coleslaw.',
    image: 'images/menu/coleslaw.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'radish',
    name: 'Radish',
    category: 'sides',
    sizes: '',
    description: 'Pickled radish cubes.',
    image: 'images/menu/radish.jpg',
    price: null,
    bestSeller: false,
  },
  {
    id: 'kimchi',
    name: 'Kimchi',
    category: 'sides',
    sizes: '',
    description: 'A side of kimchi.',
    image: 'images/menu/kimchi.jpg',
    price: null,
    bestSeller: false,
  },
];
