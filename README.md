# Ranakpur Handicraft catalogue

Source for https://catalogue.ranakpurhandicraft.com, a browse-and-enquire catalogue. Orders are not taken here.

| File | Purpose |
| --- | --- |
| `index.html` | Content of every page: home, products and enquiry |
| `styles.css` | Main design |
| `menu.css` | Menu bar and category tiles |
| `pages.css` | Which parts show on each page, "Add to enquiry" and the enquiry page |
| `catalog.js` | Product grid, search, product view, menu, page switching and enquiry list |
| `categories.js` | Category list, and the rules for which products go in each |
| `custom-products.js` | Products that are not on the main store |
| `products.php` | Runs on the hosting and supplies the live product list from the main store |

After changing a CSS or JS file, raise its `?v=` number in `index.html` so visitors get the new version.

## Adding a product

Make a folder in `products/` with the photos and a `product.json` (copy `products/_TEMPLATE/product.json`). `folder-products.php` reads these folders; open `folder-products.php?check=1` to see what is shown.

## Pages

| Address | Page |
| --- | --- |
| `/` | Home: intro, search and category tiles |
| `/all-products` | Full range with search. `?q=clock` opens a search |
| `/wall-statements` etc. | One page per category |
| `/enquiry` | The buyer's enquiry list, sent through WhatsApp |

The enquiry list is saved only in the buyer's own browser until they send it.

Each category has its own page, e.g. `/wall-statements`. `.htaccess` sends it to `category.php`, which adds the title, description and preview picture from `categories.js`.
