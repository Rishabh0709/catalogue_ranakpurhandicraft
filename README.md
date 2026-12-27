# Ranakpur Handicraft catalogue

Source for https://catalogue.ranakpurhandicraft.com, a browse-and-enquire catalogue. Orders are not taken here.

| File | Purpose |
| --- | --- |
| `index.html` | Page content and enquiry form |
| `styles.css` | Main design |
| `menu.css` | Menu bar, category tiles and category pages |
| `catalog.js` | Product grid, search, product view, menu and enquiry form |
| `categories.js` | Category list, and the rules for which products go in each |
| `custom-products.js` | Products that are not on the main store |
| `products.php` | Runs on the hosting and supplies the live product list from the main store |

After changing a CSS or JS file, raise its `?v=` number in `index.html` so visitors get the new version.

## Adding a product

Make a folder in `products/` with the photos and a `product.json` (copy `products/_TEMPLATE/product.json`). `folder-products.php` reads these folders; open `folder-products.php?check=1` to see what is shown.

## Category pages

Each category has its own page, e.g. `/wall-statements`. `.htaccess` sends it to `category.php`, which adds the title, description and preview picture from `categories.js`.
