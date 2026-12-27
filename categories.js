/*
  CATALOGUE CATEGORIES
  --------------------
  The menu bar, the "Browse by category" tiles and the category pages are all
  built from this list. A product can appear in as many categories as you like.

  For each category:
    slug       Used in the link, e.g. ?category=wall-statements. No spaces.
    name       Shown in the menu.
    intro      One line shown at the top of the category page.
    inBar      true = shown directly in the menu bar. false = under "More".
    storeCategories  Main-store (WooCommerce) categories to pull in. New products
                     added to these on ranakpurhandicraft.com appear here on their own.
    nameWords  Also include any product whose name contains one of these words.
    add        Product links to add by hand (last part of the product's web address).
    remove     Product links to leave out, even if a rule above matches.
*/
window.CATALOGUE_CATEGORIES = [
  {
    slug: 'wooden-products', name: 'Wooden Products', inBar: true,
    intro: 'Carved and hand-painted wooden décor, furniture, storage and pooja pieces.',
    storeCategories: ['Wooden Handicrafts', 'Wooden Home Decor', 'Wooden Showpieces', 'Wooden Everyday Utility', 'Wooden Wall Art', 'Wooden Clocks'],
    nameWords: ['wooden'],
    add: ['peacock-design-deity-sinhasan'],
    remove: []
  },
  {
    slug: 'metal-products', name: 'Metal Products', inBar: true,
    intro: 'Handcrafted metal wall art, clocks, figurines and everyday pieces.',
    storeCategories: ['Metal Handicrafts', 'Metal Home Decor', 'Metal Showpieces', 'Metal Everyday Utility', 'Metal Wall Art', 'Metal Clocks'],
    nameWords: ['metal'],
    add: ['elephant-tea-light-holder'],
    remove: []
  },
  {
    slug: 'wall-statements', name: 'Wall Statements', inBar: true,
    intro: 'Wall frames, wall art and hanging pieces that give a room its focal point.',
    storeCategories: ['Wall Statement Pieces', 'Wall Frames & Wall Art', 'Metal Wall Art', 'Wooden Wall Art'],
    nameWords: ['wall frame', 'wall art', 'wall clock'],
    add: ['metal-peacock-wall-clock'],
    remove: ['divine-metal-t-light-set-krishna-ganesha']
  },
  {
    slug: 'home-decor', name: 'Home Décor', inBar: true,
    intro: 'Decorative pieces for living rooms, bedrooms, entryways and shelves.',
    storeCategories: ['Home Decor', 'Wooden Home Decor', 'Metal Home Decor', 'Wall Frames & Wall Art', 'Tables & Stools', 'Tabletop & Accent Showpieces'],
    nameWords: ['wall frame', 'wall art', 'figurine', 'showpiece', 'clock'],
    add: [],
    remove: []
  },
  {
    slug: 'festive-decor', name: 'Festive Décor', inBar: true,
    intro: 'T-lights, diyas, sinhasans and hosting pieces for Diwali, weddings and celebrations.',
    storeCategories: ['T-Light & Pooja Essentials', 'Candle & T-Light Holders', 'Deity Sinhasans & Jhulas', 'Devotional Wall Decor', 'Religious & Spiritual', 'Dry Fruit & Storage Boxes'],
    nameWords: ['t-light', 'tea light', 'tea-light', 'diya', 'sinhasan', 'jhula', 'bajot', 'krishna', 'ganesha', 'dry fruit'],
    add: ['wooden-tray-set-set-of-3'],
    remove: ['wooden-brass-tissue-box']
  },
  {
    slug: 'hotel-resort-airbnb-decor', name: 'Hotel, Resort & Airbnb Décor', inBar: true,
    intro: 'Statement walls, accent furniture and guest-room pieces with a Rajasthani character.',
    storeCategories: ['Wall Statement Pieces', 'Wall Frames & Wall Art', 'Accent Furniture & Statement Tables', 'Tables & Stools', 'Clocks & Timepieces', 'Key Holders & Hangers', 'Coasters & Table Accessories', 'Tissue Boxes', 'Flower & Planter Stands'],
    nameWords: ['wall frame', 'wall art', 'stool', 'clock', 'key holder', 'coaster', 'tissue box'],
    add: ['wooden-tray-set-set-of-3', 'wooden-horse-showpiece-set-set-of-2', 'wooden-horse-face-showpiece', 'wooden-elephant-with-hanging-bells', 'wooden-flamingo-figurine-set-set-of-2', 'metal-flamingo-figurine-set-set-of-2', 'rajasthani-musician-figurine-set-set-of-3', 'metal-peacock-musician-figurine-set-set-of-2'],
    remove: ['divine-metal-t-light-set-krishna-ganesha']
  },
  {
    slug: 'pooja-devotional', name: 'Pooja & Devotional', inBar: false,
    intro: 'Sinhasans, jhulas, deity wall art and lights for the home temple.',
    storeCategories: ['Religious & Spiritual', 'Deity Figurines', 'Deity Sinhasans & Jhulas', 'Devotional Wall Decor', 'T-Light & Pooja Essentials'],
    nameWords: ['sinhasan', 'jhula', 'krishna', 'ganesha', 'bajot', 'diya', 'pooja'],
    add: [], remove: []
  },
  {
    slug: 't-lights-candle-holders', name: 'T-Lights & Candle Holders', inBar: false,
    intro: 'Hand-painted and metal holders for tea lights and diyas.',
    storeCategories: ['Candle & T-Light Holders'],
    nameWords: ['t-light', 'tea light', 'tea-light', 'diya'],
    add: [], remove: []
  },
  {
    slug: 'clocks', name: 'Clocks', inBar: false,
    intro: 'Decorative metal clocks with working quartz movements.',
    storeCategories: ['Clocks & Timepieces', 'Decor Clocks Collection', 'Metal Clocks', 'Wooden Clocks'],
    nameWords: ['clock'],
    add: [], remove: []
  },
  {
    slug: 'figurines-showpieces', name: 'Figurines & Showpieces', inBar: false,
    intro: 'Musicians, couples, animals and folk characters for shelves and tabletops.',
    storeCategories: ['Showpieces & Figurines', 'Couple & Theme Figurines', 'Cultural Miniatures', 'Metal Showpieces', 'Wooden Showpieces'],
    nameWords: ['figurine', 'showpiece'],
    add: [],
    remove: ['metal-gujarati-couple-wall-frame', 'metal-flower-stand', 'wooden-jhopadi-jhula']
  },
  {
    slug: 'stools-tables-furniture', name: 'Stools, Tables & Furniture', inBar: false,
    intro: 'Accent stools, nesting sets, bajots and bedside pieces.',
    storeCategories: ['Accent Furniture & Statement Tables', 'Tables & Stools'],
    nameWords: ['stool', 'accent table', 'bedside', 'bajot'],
    add: [], remove: []
  },
  {
    slug: 'trays-boxes-coasters', name: 'Trays, Boxes & Coasters', inBar: false,
    intro: 'Serving trays, dry fruit boxes, organisers, tissue boxes and coasters.',
    storeCategories: ['Trays & Serving Sets', 'Dry Fruit & Storage Boxes', 'Drawers & Organizers', 'Tissue Boxes', 'Coasters & Table Accessories'],
    nameWords: ['tray', 'dry fruit', 'coaster', 'tissue box', 'organizer'],
    add: [], remove: []
  },
  {
    slug: 'key-holders-pen-stands', name: 'Key Holders & Pen Stands', inBar: false,
    intro: 'Useful pieces for entryways, desks and reception counters.',
    storeCategories: ['Key Holders & Hangers', 'Pen Stands'],
    nameWords: ['key holder', 'pen stand'],
    add: [], remove: []
  },
  {
    slug: 'corporate-gifts', name: 'Corporate Gifts', inBar: false,
    intro: 'Pieces suited to client, employee and event gifting in quantity.',
    storeCategories: ['Corporate Giftables'],
    nameWords: [],
    add: [], remove: []
  },
  {
    slug: 'rajasthani-heritage', name: 'Rajasthani Heritage', inBar: false,
    intro: 'Folk musicians, village scenes, elephants and peacocks from Rajasthan’s craft tradition.',
    storeCategories: ['Royal Rajasthani Heritage'],
    nameWords: ['rajasthani'],
    add: [], remove: ['vintage-metal-bike-decorative-clock']
  }
];
