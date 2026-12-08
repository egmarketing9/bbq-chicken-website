/* =====================================================
   OUTLETS DATA
   -----------------------------------------------------
   HOW TO EDIT
   - Replace each "[PLACEHOLDER: ...]" text with the real,
     confirmed details. Keep the quotes ' ' around text.
   - phone: once a real number is entered (e.g. '+60 85-123 456'),
     it automatically becomes a tap-to-call link.
   - mapsUrl: paste the verified Google Maps link for the outlet
     (must start with https://). While it is empty '', the
     "Get Directions" button opens a Google Maps search instead.
   - The order here is the order shown on the website.

   FIELDS
   - id:           unique name, lowercase, dashes instead of spaces
   - name:         outlet name
   - shortName:    short name for the phone list in the footer and on
                   the Contact page (e.g. 'Centre Point KK')
   - city / state: location
   - address:      full street address
   - openingHours: e.g. 'Daily, 10:00 am – 10:00 pm'
   - phone:        outlet phone number
   - mapsUrl:      Google Maps link ('' if not available yet)
   - image:        outlet photo, used in the Our Outlets page banner and the homepage
                   Welcome slideshow, e.g. 'images/outlets/<id>.jpg' (4:3, 800×600 JPG,
                   under 150 KB). Use '' while there is no photo: the banner shows a dark
                   tile and the slideshow skips that outlet.
   ===================================================== */

export const outlets = [
  {
    id: 'bintang-megamall-miri',
    name: 'Bintang Megamall Miri',
    shortName: 'Bintang Megamall',
    city: 'Miri',
    state: 'Sarawak',
    address: 'G.48A, Ground Floor, Bintang Megamall, Bintang Jaya, 98000 Miri, Sarawak',
    openingHours: 'Daily, 10:00 AM – 10:00 PM',
    phone: '+60 11-5588 1657',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=BBQ%20Chicken%20Bintang%20Megamall&query_place_id=ChIJ2zlCVMdPHzIRkBoz2pyDQi4',
    image: 'images/outlets/bintang-megamall-miri.jpg',
  },
  {
    id: 'miri-times-square',
    name: 'Miri Times Square',
    shortName: 'Miri Times Square',
    city: 'Miri',
    state: 'Sarawak',
    address: 'Lot A-1-27, First Floor, Marina Times Square, Marina Park City, 98000 Miri, Sarawak',
    openingHours: 'Daily, 10:00 AM – 10:00 PM',
    phone: '+60 11-1076 8633',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=BBQ%20Chicken%20Miri%20Times%20Square&query_place_id=ChIJRY8WOttJHzIRWs2pXapHVzI',
    image: 'images/outlets/miri-times-square.jpg',
  },
  {
    id: 'center-point-sabah',
    name: 'Center Point Sabah',
    shortName: 'Centre Point KK',
    city: 'Kota Kinabalu',
    state: 'Sabah',
    address: 'Lot A2, 5th Floor, Centre Point Sabah, 1 Lorong Centre Point, 88000 Kota Kinabalu, Sabah',
    openingHours: 'Daily, 11:00 AM – 9:00 PM',
    phone: '+60 11-1070 3995',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=bb.q%20Chicken%20Center%20Point%20Sabah&query_place_id=ChIJ2wFOLTxpOzIRr79yv_Xh3x0',
    image: 'images/outlets/center-point-sabah.jpg',
  },
  {
    id: 'eg-mall-inanam',
    name: 'EG Mall Inanam',
    shortName: 'EG Mall Inanam',
    city: 'Kota Kinabalu',
    state: 'Sabah',
    address: 'Lot 3C, Ground Floor, EG Mall, Servay Inanam, 88400 Kota Kinabalu, Sabah',
    openingHours: 'Daily, 11:00 AM – 8:00 PM',
    phone: '+60 11-1091 1866',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=bbq%20Chicken%20EG%20Mall%20Inanam&query_place_id=ChIJGYSPdQBtOzIRbQOQHt0tWpg',
    image: 'images/outlets/eg-mall-inanam.jpg',
  },
];
