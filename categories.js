/*
  CATALOGUE CATEGORIES
  --------------------
  The menu bar, the "Browse by category" tiles and the category pages are all
  built from this list. A product can appear in as many categories as you like.

  For each category:
    slug       Used in the link, e.g. /wall-statements. No spaces.
    name       Shown in the menu.
    intro      One line shown at the top of the category page.
    inBar      true = shown directly in the menu bar. false = under "More".
    cover      Home page photo: its address after /wp-content/uploads/ on the main
               store. Use a different product for each category. Without one, a
               product photo is picked automatically.
    storeCategories  Main-store (WooCommerce) categories to pull in. New products
                     added to these on ranakpurhandicraft.com appear here on their own.
    nameWords  Also include any product whose name contains one of these words.
    add        Product links to add by hand (last part of the product's web address).
    remove     Product links to leave out, even if a rule above matches.
    notIn      Optional. Another category's slug: leave out everything that is in that one too,
               unless it is listed under add.
*/
window.CATALOGUE_CATEGORIES = [
  {
    slug: 'wooden-products', name: 'Wooden Products', inBar: true,
    cover: '2025/10/wooden-painting-jewellery-drawer-1-scaled.jpg',
    intro: 'Carved and hand-painted wooden décor, furniture, storage and pooja pieces.',
    storeCategories: ['Wooden Handicrafts'],
    nameWords: ['wooden'],
    add: ['peacock-design-deity-sinhasan', 'elephant-tea-light-holder', 'rajasthani-musician-figurine-set-set-of-3'],
    remove: []
  },
  {
    slug: 'metal-products', name: 'Metal Products', inBar: true,
    cover: '2025/10/metal-Gujarati-man-woman-1-scaled.jpg',
    intro: 'Handcrafted metal wall art, clocks, figurines and everyday pieces.',
    storeCategories: ['Metal Handicrafts'],
    nameWords: ['metal'],
    add: [],
    remove: []
  },
  {
    slug: 'wall-statements', name: 'Wall Statements', inBar: true,
    cover: '2026/09/WhatsApp-Image-2026-09-23-at-16.48.11.jpeg',
    intro: 'Wall frames, wall art and hanging pieces that give a room its focal point.',
    storeCategories: ['Wall Art', 'Devotional Wall Art'],
    nameWords: ['wall frame', 'wall art', 'wall clock'],
    add: ['metal-peacock-wall-clock'],
    remove: ['divine-metal-t-light-set-krishna-ganesha']
  },
  {
    slug: 'home-decor', name: 'Home Décor', inBar: true,
    cover: '2025/10/matel-flamingo-2x1-1-scaled.jpg',
    intro: 'Decorative pieces for living rooms, bedrooms, entryways and shelves.',
    storeCategories: ['Home Decor'],
    nameWords: ['wall frame', 'wall art', 'figurine', 'showpiece', 'clock'],
    add: [],
    remove: []
  },
  {
    slug: 'festive-decor', name: 'Festive Décor', inBar: true,
    cover: '2025/09/MG_3324-scaled.jpg',
    intro: 'T-lights, diyas, sinhasans and hosting pieces for Diwali, weddings and celebrations.',
    storeCategories: ['Indian Festive & Gifting Specials', 'T-Light & Candle Holders', 'Pooja Chowkis, Sinhasans & Jhulas', 'Dry Fruit Boxes'],
    nameWords: ['t-light', 'tea light', 'tea-light', 'diya', 'sinhasan', 'jhula', 'bajot', 'krishna', 'ganesha', 'dry fruit'],
    add: ['wooden-tray-set-set-of-3'],
    remove: ['wooden-brass-tissue-box']
  },
  {
    slug: 'hotel-resort-airbnb-decor', name: 'Hotel, Resort & Airbnb Décor', inBar: true,
    cover: '2025/10/wooden-4elephant-table-2-scaled.jpg',
    intro: 'Statement walls, accent furniture and guest-room pieces with a Rajasthani character.',
    storeCategories: ['Wall Art', 'Tables & Stools', 'Clocks', 'Key Holders', 'Coasters & Trays'],
    nameWords: ['wall frame', 'wall art', 'stool', 'clock', 'key holder', 'coaster', 'tissue box'],
    add: ['wooden-tray-set-set-of-3', 'wooden-horse-showpiece-set-set-of-2', 'wooden-horse-face-showpiece', 'wooden-elephant-with-hanging-bells', 'wooden-flamingo-figurine-set-set-of-2', 'metal-flamingo-figurine-set-set-of-2', 'rajasthani-musician-figurine-set-set-of-3', 'metal-peacock-musician-figurine-set-set-of-2'],
    remove: ['divine-metal-t-light-set-krishna-ganesha']
  },
  {
    slug: 'animals-birds', name: 'Animals & Birds', inBar: false,
    cover: '2025/10/wooden-painting-elephant-stool-2-scaled.jpg',
    intro: 'Elephants, peacocks, horses, camels and more, as clocks, stools, wall art, showpieces and everyday pieces.',
    storeCategories: [],
    nameWords: ['elephant', 'peacock', 'horse', 'camel', 'flamingo', 'deer', 'cow ', 'cow-', 'bullock', 'ram head', 'bird', 'parrot', 'crane', 'duck', 'owl pair', 'cat trio', 'butterfly', 'tiger'],
    add: ['peacock-design-wooden-t-light-holder-red-blue', 'metal-peacock-tea-light-holder'],
    remove: ['rh-1101', 'rh-1208', 'rh-1209'], // musicians in peacock skirts; cows painted with deities
    notIn: 'pooja-devotional'
  },
  {
    slug: 'pooja-devotional', name: 'Pooja & Devotional', inBar: false,
    cover: '2025/10/wooden-jhopadi-jhula-2-scaled.jpg',
    intro: 'Sinhasans, jhulas, deity wall art and lights for the home temple.',
    storeCategories: ['Pooja & Spiritual', 'Pooja Chowkis, Sinhasans & Jhulas', 'Devotional Wall Art'],
    nameWords: ['sinhasan', 'jhula', 'krishna', 'ganesha', 'bajot', 'diya', 'pooja'],
    add: [], remove: []
  },
  {
    slug: 't-lights-candle-holders', name: 'T-Lights & Candle Holders', inBar: false,
    cover: '2025/10/metal-peacock-tea-light-5-scaled.jpg',
    intro: 'Hand-painted and metal holders for tea lights and diyas.',
    storeCategories: ['T-Light & Candle Holders'],
    nameWords: ['t-light', 'tea light', 'tea-light', 'diya'],
    add: [], remove: []
  },
  {
    slug: 'clocks', name: 'Clocks', inBar: false,
    cover: '2025/10/metal-train-engine-clock-small-and-big-1-scaled.jpg',
    intro: 'Decorative metal clocks with working quartz movements.',
    storeCategories: ['Clocks'],
    nameWords: ['clock'],
    add: [], remove: []
  },
  {
    slug: 'figurines-showpieces', name: 'Figurines & Showpieces', inBar: false,
    cover: '2025/10/wooden-rajasthani-musician-1-scaled.jpg',
    intro: 'Musicians, couples, animals and folk characters for shelves and tabletops.',
    storeCategories: ['Figurines & Showpieces'],
    nameWords: ['figurine', 'showpiece'],
    add: [],
    remove: ['metal-gujarati-couple-wall-frame', 'metal-flower-stand', 'wooden-jhopadi-jhula']
  },
  {
    slug: 'stools-tables-furniture', name: 'Stools, Tables & Furniture', inBar: false,
    cover: '2025/10/wooden-panting-nesting-stool-set-of-3-1-scaled.jpg',
    intro: 'Accent stools, nesting sets, bajots, bedside pieces, cabinets and chests.',
    storeCategories: ['Tables & Stools'],
    nameWords: ['stool', 'accent table', 'bedside', 'bajot'],
    add: [], remove: []
  },
  {
    slug: 'trays-boxes-coasters', name: 'Trays, Boxes & Coasters', inBar: false,
    cover: '2025/10/wooden-tray-set-of-3-1-scaled.jpg',
    intro: 'Serving trays, dry fruit boxes, organisers, tissue boxes and coasters.',
    storeCategories: ['Coasters & Trays', 'Dry Fruit Boxes', 'Organisers & Tissue Boxes'],
    nameWords: ['tray', 'dry fruit', 'coaster', 'tissue box', 'organizer'],
    add: [], remove: []
  },
  {
    slug: 'key-holders-pen-stands', name: 'Key Holders & Pen Stands', inBar: false,
    cover: '2025/10/metal-ganesha-key-hanger-1-scaled.jpg',
    intro: 'Useful pieces for entryways, desks and reception counters.',
    storeCategories: ['Key Holders', 'Pen Stands'],
    nameWords: ['key holder', 'pen stand'],
    add: [], remove: []
  },
  {
    slug: 'corporate-gifts', name: 'Corporate Gifts', inBar: false,
    cover: '2025/10/tea-coster-red-1-scaled.jpg',
    intro: 'Pieces suited to client, employee and event gifting in quantity.',
    storeCategories: ['Corporate & Bulk Gifts'],
    nameWords: [],
    add: [], remove: []
  },
  {
    slug: 'rajasthani-heritage', name: 'Rajasthani Heritage', inBar: false,
    cover: '2025/10/metal-Rajasthani-village-frame-4-scaled.jpg',
    intro: 'Folk musicians, village scenes, elephants and peacocks from Rajasthan’s craft tradition.',
    storeCategories: ['Royal Rajasthani Heritage'],
    nameWords: ['rajasthani'],
    add: [], remove: ['vintage-metal-bike-decorative-clock']
  }
];
