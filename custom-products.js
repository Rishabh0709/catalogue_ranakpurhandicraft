// Add locally managed catalogue items here when they are not yet listed on
// ranakpurhandicraft.com. Copy each product's photos into website/images/ first,
// then reference them as ./images/folder-name/photo-name.jpg.
// This array is merged with the live shop products; prices are never read/rendered.
window.CUSTOM_PRODUCTS = [
  // Example — replace with real product details and remove this comment:
  // {
  //   id: 'my-new-product',
  //   name: 'Product name',
  //   category: 'Wood', // Wood, Metal, Devotional, Utility, or Decor
  //   catalogueCategories: ['wooden-products', 'home-decor'], // slugs from categories.js
  //   material: 'Wood',
  //   dimensions: 'Not specified — ask us',
  //   description: 'Short product description.',
  //   features: ['Feature one', 'Feature two'],
  //   uses: ['Living room', 'Gift giving'],
  //   images: [
  //     './images/my-new-product/main.jpg',
  //     './images/my-new-product/detail.jpg'
  //   ],
  //   source: 'https://ranakpurhandicraft.com/product/product-slug/',
  //   tags: ['wood', 'decor']
  // }
];

// Shop products that the catalogue shows differently. Each entry is the last part
// of the product's shop address, with one item per product to show instead. Anything
// left out (SKU, categories, shop link) comes from the shop. photos lists part of each
// photo's file name, in the order to show them.
window.SHOP_PRODUCT_CHANGES = {
  'wooden-train-shaped-dry-fruit-holder': [
    {
      key: 'wooden-train-shaped-dry-fruit-holder-2-box',
      name: 'Wooden Train-Shaped Dry Fruit Holder – 2 Box',
      description: 'A hand-painted wooden train that carries 2 lidded boxes for dry fruits, nuts and sweets.',
      dimensions: 'Holder: 5″W × 12″L × 4.5″H; each box: 3 × 3 × 3 in',
      features: ['Train-shaped holder with 2 removable boxes', 'Each box has its own lid', 'Hand-painted wood'],
      photos: ['holder-2-box-9', 'holder-2-box-1', 'holder-2-box-3', 'holder-2-box-8', 'holder-2-box-7', 'holder-2-box-6', 'holder-2-box-5', 'holder-2-box-4']
    },
    {
      key: 'wooden-train-shaped-dry-fruit-holder-4-box',
      name: 'Wooden Train-Shaped Dry Fruit Holder – 4 Box',
      description: 'A hand-painted wooden train that carries 4 lidded boxes for dry fruits, nuts and sweets.',
      dimensions: 'Holder: 5″W × 16″L × 4.5″H; each box: 3 × 3 × 3 in',
      features: ['Train-shaped holder with 4 removable boxes', 'Each box has its own lid', 'Hand-painted wood'],
      photos: ['holder-4-box-4', 'holder-4-box-3', 'holder-4-box-1', 'holder-4-box-5', 'holder-4-box-6', 'holder-4-box-2']
    }
  ],
  // The elephant and cup designs have their own folders in products/.
  'handcrafted-wooden-tea-coasters-with-elephant-cup-camel-designs': [
    {
      name: 'Camel-Shaped Wooden Coaster Set – Set of 4',
      description: 'Set of 4 round wooden coasters with one camel-shaped stand. The stand and coasters are hand-painted, and the coasters come in different colours, each with its own painted pattern.',
      dimensions: '2.5″W × 6″L × 6″H',
      features: ['4 coasters and 1 camel-shaped stand in each set', 'Hand-painted patterns on the stand and coasters', 'Coasters in different colours', 'Protects tables from cups and glasses'],
      photos: ['camel-Tea-coaster-4', 'camel-Tea-coaster-1', 'camel-Tea-coaster-5', 'camel-Tea-coaster-3']
    }
  ]
};
