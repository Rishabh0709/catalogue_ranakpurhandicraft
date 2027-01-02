const OFFICIAL = 'https://ranakpurhandicraft.com';
const products = [
  {
    id: 'deity-sinhasan', name: 'Traditional Wooden Deity Sinhasan', category: 'Devotional', material: 'Wood', dimensions: 'Ask us for current size options',
    description: 'A traditional wooden seat for a home mandir or devotional corner. Available in more than one size.',
    features: ['Traditional sinhasan form', 'Choice of sizes'],
    uses: ['Home mandir', 'Pooja room', 'Devotional gifting'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/11/wooden-sinhasan-diety-big-and-small-1.jpg',
    source: `${OFFICIAL}/product/traditional-wooden-deity-sinhasan/`, tags: ['wood', 'mandir', 'temple', 'pooja']
  },
  {
    id: 'wooden-deity-jhula', name: 'Wooden Handcrafted Deity Jhula', category: 'Devotional', sku: 'JHULA-002', material: 'Natural wood', dimensions: '10 × 7 × 10 in',
    description: 'A handcrafted village-hut-inspired deity swing created for traditional pooja décor.',
    features: ['Rustic jhopadi (hut) design', 'Handcrafted wooden piece', 'Lightweight and easy to hang'],
    uses: ['Home temple and pooja room', 'Krishna devotional corner', 'Janmashtami and housewarming gifts'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/10/wooden-jhopadi-jhula-1-scaled.jpg',
    source: `${OFFICIAL}/product/wooden-jhopadi-jhula/`, tags: ['wood', 'jhula', 'swing', 'temple', 'pooja']
  },
  {
    id: 'metal-peacock-clock', name: 'Metal Peacock Design Clock', category: 'Metal', material: 'Metal', dimensions: 'Ask us for dimensions',
    description: 'A decorative peacock-themed metal timepiece.',
    features: ['Peacock-inspired decorative design', 'Wall clock format'],
    uses: ['Living room wall', 'Entryway', 'Housewarming gift'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/10/metal-peacock-clock-1-scaled.jpg',
    source: `${OFFICIAL}/product/metal-peacock-wall-clock/`, tags: ['metal', 'clock', 'peacock', 'wall decor']
  },
  {
    id: 'wooden-coasters', name: 'Handcrafted Wooden Tea Coasters', category: 'Utility', sku: 'COASTER-001', material: 'Wood', dimensions: '4.5 × 4.5 × 1.5 in',
    description: 'A reusable handcrafted coaster set combining a decorative design with everyday table protection.',
    features: ['Helps protect surfaces from heat and moisture', 'Reusable and easy to clean', 'Handcrafted by Indian artisans'],
    uses: ['Dining and coffee tables', 'Kitchen counters', 'Office desks', 'Housewarming and corporate gifting'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/10/tea-coster-red-1-scaled.jpg',
    source: `${OFFICIAL}/product/handcrafted-wooden-tea-coasters/`, tags: ['wood', 'coaster', 'table', 'gift']
  },
  {
    id: 'wooden-coaster-designs', name: 'Wooden Tea Coasters — Elephant, Cup & Camel', category: 'Utility', sku: 'COASTER-002', material: 'Wood', dimensions: 'Elephant & camel: 2.5″W × 6″L × 6″H; cup: 3″W × 6″L × 6″H',
    description: 'Wooden coasters with traditional Indian motifs, available in elephant, cup and camel designs and combinations.',
    features: ['Hand-carved traditional designs', 'Natural wood finish', 'Designs can be combined'],
    uses: ['Dining and coffee tables', 'Kitchen counters', 'Office desks', 'Housewarming and festival gifts'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/10/wooden-camel-Tea-coaster-1-scaled.jpg',
    source: `${OFFICIAL}/product/handcrafted-wooden-tea-coasters-with-elephant-cup-camel-designs/`, tags: ['wood', 'coaster', 'camel', 'elephant', 'cup', 'gifting']
  },
  {
    id: 'wooden-peacock-tealight', name: 'Peacock Design Wooden T-Light Holder', category: 'Devotional', sku: 'TEALIGHT-003', material: 'Wood', dimensions: '7.5 × 3 × 4.5 in',
    description: 'A hand-painted wooden peacock motif holder for tea lights and small diyas. Available in red and blue, as singles and sets.',
    features: ['Peacock motif', 'Hand-painted red and blue colour options', 'Available as singles and sets', 'Creates patterns when lit'],
    uses: ['Puja room and temple décor', 'Festive lighting', 'Dining table centrepiece', 'Housewarming and spiritual gifts'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/10/wooden-Peacock-t-light-blue-7-scaled.jpg',
    source: `${OFFICIAL}/product/peacock-design-wooden-t-light-holder-red-blue/`, tags: ['wood', 'peacock', 'tea light', 'diya', 'festive']
  },
  {
    id: 'krishna-metal-frame', name: 'Double Round Krishna Metal Wall Frame', category: 'Devotional', material: 'Metal', dimensions: '1 × 20 × 20 in',
    description: 'A handcrafted double-ring wall frame featuring flute-playing Krishna, with hand-painted details and stone accents.',
    features: ['Hand-painted turban, earrings and hands', 'Perforated metal face', 'Slim 1-inch profile', 'Ready-to-hang wall piece'],
    uses: ['Entrance and foyer walls', 'Living room', 'Puja room', 'Janmashtami, housewarming and festive gifting'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-23-at-16.48.11.jpeg',
    source: `${OFFICIAL}/product/metal-flute-krishna-wall-frame/`, tags: ['metal', 'krishna', 'wall art', 'spiritual', 'frame']
  },
  {
    id: 'metal-peacock-tealight', name: 'Metal Peacock Tea Light Holder', category: 'Metal', material: 'Metal', dimensions: 'Ask us for dimensions',
    description: 'A peacock-inspired metal candle and tea-light holder for pooja and festive décor.',
    features: ['Peacock motif', 'Designed for tea-light use'],
    uses: ['Puja and festive décor', 'Tabletop accent', 'Gift giving'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/10/metal-peacock-tea-light-1-scaled.jpg',
    source: `${OFFICIAL}/product/metal-peacock-tea-light-holder/`, tags: ['metal', 'peacock', 'tea light', 'diya']
  },
  {
    id: 'wooden-dry-fruit-box', name: 'Wooden Peacock Dry Fruit Box', category: 'Utility', material: 'Wood', dimensions: 'Ask us for dimensions',
    description: 'A decorative peacock-themed wooden box for serving or storing dry fruits.',
    features: ['Peacock-inspired form', 'Decorative serving and storage piece'],
    uses: ['Festive hosting', 'Dining table', 'Celebration and housewarming gifts'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/10/wooden-Peacock-dry-fruit-box-1-scaled.jpg',
    source: `${OFFICIAL}/product/wooden-peacock-dry-fruit-box/`, tags: ['wood', 'peacock', 'box', 'dry fruit', 'storage', 'gift']
  },
  {
    id: 'metal-ganesha-frame', name: 'Handcrafted Metal Flute Ganesha Wall Frame', category: 'Devotional', material: 'Metal', dimensions: 'Ask us for dimensions',
    description: 'A handcrafted devotional metal wall frame for entrance and spiritual décor.',
    features: ['Ganesha-inspired wall art', 'Handcrafted metal décor'],
    uses: ['Entrance and living room walls', 'Puja room', 'Housewarming and festive gifts'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-23-at-16.48.10.jpeg',
    source: `${OFFICIAL}/product/metal-flute-ganesha-wall-frame/`, tags: ['metal', 'ganesha', 'wall art', 'spiritual']
  },
  {
    id: 'rajasthani-musicians', name: 'Rajasthani Musician Figurine Set — Set of 3', category: 'Wood', material: '', dimensions: 'Ask us for dimensions',
    description: 'A set of three musician figurines inspired by Rajasthan’s folk traditions.',
    features: ['Set of three figures', 'Rajasthani musician theme'],
    uses: ['Tabletop display', 'Cultural gifting', 'Living room or office accent'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/10/Rajasthani-musician-3-in-1-1-scaled.jpg',
    source: `${OFFICIAL}/product/rajasthani-musician-figurine-set-set-of-3/`, tags: ['figurine', 'rajasthani', 'musician', 'gift']
  },
  {
    id: 'metal-elephant-key-holder', name: 'Metal Elephant Key Holder', category: 'Metal', material: 'Metal', dimensions: 'Ask us for dimensions',
    description: 'A functional wall-mounted key holder with a decorative elephant motif.',
    features: ['Decorative elephant design', 'Everyday key storage'],
    uses: ['Entryway organization', 'Hallway wall', 'Housewarming gift'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2025/10/metal-elephant-key-hanger-1.jpg',
    source: `${OFFICIAL}/product/metal-elephant-key-holder/`, tags: ['metal', 'elephant', 'key holder', 'utility']
  },
  {
    id: 'metal-double-peacock-frame', name: 'Metal Double Peacock Wall Frame', category: 'Metal', material: 'Metal', dimensions: 'Ask us for dimensions',
    description: 'A decorative double-peacock metal wall piece from the wall-art collection.',
    features: ['Double peacock motif', 'Statement wall décor'],
    uses: ['Living room and foyer', 'Feature wall', 'Cultural gifting'],
    image: 'https://ranakpurhandicraft.com/wp-content/uploads/2026/09/double-peacock-wall-frame-1.webp',
    source: `${OFFICIAL}/product/metal-double-peacock-wall-frame/`, tags: ['metal', 'peacock', 'wall frame', 'wall decor']
  }
];
const customProducts = Array.isArray(window.CUSTOM_PRODUCTS) ? window.CUSTOM_PRODUCTS : [];

const grid = document.querySelector('#product-grid');
const searchInput = document.querySelector('#search');
const status = document.querySelector('#catalog-status');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#product-dialog');
let allProducts = [];
let activeFilter = 'All';
let activeType = ''; // the sub-category button chosen on a category page
const typeChips = document.querySelector('#type-chips');
const typeRules = [...(window.PRODUCT_TYPES || [])].sort((a, b) => a.rank - b.rank);
const typeOf = (product) => product.type || typeRules.find((rule) => rule.words.test(cleanText(product.name)))?.slug || '';
// The page's own address, keeping the search words and the chosen sub-category.
const currentAddress = () => {
  const query = new URLSearchParams();
  if (searchInput.value.trim()) query.set('q', searchInput.value.trim());
  if (activeType) query.set('type', activeType);
  return pageHref(page) + (String(query) ? `?${query}` : '');
};

// Pages: '' is the home page, 'all-products' the full range, 'enquiry' the enquiry
// list, and every category in categories.js has its own (/wall-statements).
// They all share index.html; the address decides which parts show.
const ALL = 'all-products';
const ENQUIRY = 'enquiry';
const HOME_TITLE = 'Ranakpur Handicraft — Product Catalogue & Wholesale Enquiries';
const categories = Array.isArray(window.CATALOGUE_CATEGORIES) ? window.CATALOGUE_CATEGORIES : [];
const findCategory = (slug) => categories.find((item) => item.slug === slug) || null;
const pageFromUrl = () => {
  // Links to sections of the old single page still work, as do ?category= links.
  const moved = { '#catalog': ALL, '#wholesale': ENQUIRY }[window.location.hash];
  const slug = new URLSearchParams(window.location.search).get('category') || window.location.pathname.split('/').pop();
  if (slug === ALL || slug === ENQUIRY || findCategory(slug)) return slug;
  return moved || '';
};
let page = pageFromUrl();
let activeCategory = findCategory(page);
let shownAddress = '';

const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const cleanText = (html = '') => {
  const node = document.createElement('div');
  node.innerHTML = html;
  return (node.textContent || node.innerText || '').replace(/\s+/g, ' ').trim();
};
const bulletItems = (html = '') => {
  const node = document.createElement('div');
  node.innerHTML = html;
  return [...node.querySelectorAll('li')].map((item) => cleanText(item.innerHTML)).filter(Boolean);
};
const sectionItems = (html = '', heading) => {
  const node = document.createElement('div');
  node.innerHTML = html;
  const children = [...node.children];
  const index = children.findIndex((item) => item.textContent.toLowerCase().includes(heading.toLowerCase()));
  if (index < 0) return [];
  const section = children[index];
  const lines = section.textContent.split(/\n+/);
  if (/gifting/i.test(heading) && children[index + 1]?.tagName === 'UL') {
    lines.push(...[...children[index + 1].querySelectorAll('li')].map((item) => item.textContent));
  }
  return lines.map((line) => line.replace(/^[\s✔✅•⭐★📍✨]+/u, '').trim()).filter((line) => line && !line.toLowerCase().includes(heading.toLowerCase()) && !/^(great choice|perfect for)(\s+for)?:?$/i.test(line));
};
const summaryText = (html = '', name = '') => {
  const node = document.createElement('div');
  node.innerHTML = html;
  const paragraphs = [...node.querySelectorAll('p')].map((item) => cleanText(item.innerHTML)).filter(Boolean);
  return paragraphs.find((text) => text !== name && !/^(why you|where to use|perfect for gifting|adds meaning)/i.test(text)) || '';
};
// Sizes written in a shop description as "★ Size for Small – 8″H x 6″W" lines.
const describedSizes = (html = '') => html.replace(/<(br|\/p|\/li)[^>]*>/gi, '\n').split('\n').map(cleanText)
  .filter((line) => /^★/.test(line) && /\d[″WLH]*\s*x\s*[WLH]?\d/.test(line))
  .map((line) => line.replace(/^★\s*/, '').replace(/^(Size for|All Holders –|Available in .*?(?=Small))\s*/, '').replace(/([\d″WLH])\s*x\s*(?=[WLH]?\d)/g, '$1 × ').replace(' – ', ': ').replace(/\.$/, ''))
  .join('; ');
const searchText = (value) => cleanText(String(value)).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\b(tea|t)[\s-]*lights?\b/g, 'tealight');
const hasWords = (text, words) => { const parts = text.split(/[^a-z0-9]+/); return words.every((word) => parts.some((part) => part.startsWith(word))); };
const categoryFor = (product) => {
  if (product.fromFolder) return /wood/i.test(product.material) ? 'Wood' : /metal/i.test(product.material) ? 'Metal' : 'Decor';
  const text = `${product.name} ${(product.categories || []).map((item) => item.name).join(' ')} ${product.category || ''}`.toLowerCase();
  if (/pooja|krishna|ganesha|ganesh|deity|sinhasan|jhula|temple|spiritual|diya|t-light|religious/.test(text)) return 'Devotional';
  if (/coaster|storage|box|organizer|pen stand|key holder|tissue|utility|tray/.test(text)) return 'Utility';
  if (/metal/.test(text)) return 'Metal';
  if (/wood/.test(text)) return 'Wood';
  return product.category || 'Decor';
};
const shopSlug = (product) => (product.source || product.permalink || '').match(/\/product\/([^/]+)/)?.[1] || String(product.id);
// One shop product can be shown as several (see SHOP_PRODUCT_CHANGES), each with its own key.
const slugOf = (product) => product.key || shopSlug(product);
const withChanges = (product) => {
  const changes = window.SHOP_PRODUCT_CHANGES?.[shopSlug(product)];
  if (!changes) return [product];
  return changes.map(({ photos = [], ...change }) => {
    const chosen = photos.map((part) => galleryImages(product).find((image) => new RegExp(`${part}(?!\\d)`).test(image.src))).filter(Boolean);
    return { ...product, ...change, id: change.key || product.id, images: chosen.length ? chosen : product.images, image: chosen[0]?.src || product.image };
  });
};
const inCategory = (product, category) => {
  const slug = shopSlug(product);
  if ((category.remove || []).includes(slug)) return false;
  if ((category.add || []).includes(slug)) return true;
  if (category.notIn && findCategory(category.notIn) && inCategory(product, findCategory(category.notIn))) return false;
  // Products added in custom-products.js can name their categories directly.
  // A category can be written as its menu name or its slug. Accents and "&"/"and" do not matter.
  const plain = (value) => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
  if ((product.catalogueCategories || []).some((value) => [plain(category.slug), plain(category.name)].includes(plain(value)))) return true;
  // Folder products join Wooden / Metal from the material written in product.json.
  if (product.fromFolder && category.slug === 'wooden-products' && /wood/i.test(product.material)) return true;
  if (product.fromFolder && category.slug === 'metal-products' && /metal/i.test(product.material)) return true;
  const storeNames = (product.categories || []).map((item) => cleanText(item.name));
  if ((category.storeCategories || []).some((name) => storeNames.includes(name))) return true;
  const name = cleanText(product.name).toLowerCase();
  return (category.nameWords || []).some((word) => name.includes(word));
};
const isMaterial = (product, material) => {
  const category = categories.find((item) => item.slug === (material === 'Wood' ? 'wooden-products' : 'metal-products'));
  return category ? inCategory(product, category) : new RegExp(material, 'i').test(`${product.material || ''} ${product.name}`);
};
const photoUrl = (product) => {
  return galleryImages(product)[0]?.src || '';
};
const galleryImages = (product) => {
  const images = (product.images || []).map((image) => typeof image === 'string' ? { src: image, alt: '' } : image).filter((image) => image?.src);
  if (!images.length && product.image) images.push({ src: product.image, alt: product.name || '' });
  return images.filter((image, index) => images.findIndex((other) => other.src === image.src) === index);
};
const materialOf = (product) => product.material || (/wood/i.test(product.name || '') && /metal/i.test(product.name || '') ? 'Wood & metal' : /metal/i.test(product.name || '') ? 'Metal' : /wood/i.test(product.name || '') ? 'Wood' : isMaterial(product, 'Wood') ? 'Wood' : isMaterial(product, 'Metal') ? 'Metal' : 'Ask us');
const finishOf = (product) => product.finish || product.attributes?.filter((attribute) => /finish|colour|color/i.test(attribute.name)).map((attribute) => attribute.terms?.map((term) => term.name).join(', ')).filter(Boolean).join(', ') || 'Ask us';

allProducts = [...products.flatMap(withChanges), ...customProducts];

const enquiryLink = (name) => `https://wa.me/919166871978?text=${encodeURIComponent(`Hi, please share details for ${name}`)}`;

function render() {
  if (page === '' || page === ENQUIRY) return; // no product grid on these pages
  const words = searchText(searchInput.value).split(/[^a-z0-9]+/).filter(Boolean).map((word) => (word.length > 3 ? word.replace(/s$/, '') : word));
  const inPage = allProducts.filter((product) => (!activeCategory || inCategory(product, activeCategory)) && (activeFilter === 'All' || isMaterial(product, activeFilter)));
  renderTypes(inPage);
  const visible = allProducts.filter((product) => {
    if (activeType && typeOf(product) !== activeType) return false;
    const category = categoryFor(product);
    const matchesCategory = (!activeCategory || inCategory(product, activeCategory)) && (activeFilter === 'All' || isMaterial(product, activeFilter));
    const searchable = searchText(`${product.name} ${product.sku || ''} ${product.description || ''} ${category} ${(product.tags || []).join(' ')} ${product.material || ''}`);
    return matchesCategory && hasWords(searchable, words);
  });
  if (words.length) visible.sort((a, b) => hasWords(searchText(b.name), words) - hasWords(searchText(a.name), words)); // name matches first
  grid.innerHTML = visible.map((product, index) => {
    const image = photoUrl(product);
    const title = escapeHtml(product.name);
    return `<article class="product-card" style="--card-index:${index}">
      <button class="product-image-button" type="button" data-open="${escapeHtml(product.id)}" aria-label="View details for ${title}">
        ${image ? `<img src="${escapeHtml(image)}" alt="${title}" loading="lazy" onerror="this.closest('.product-card').classList.add('image-missing');this.remove()">` : '<span class="image-placeholder">✳</span>'}
        <span class="image-overlay">View piece <b>↗</b></span>
      </button>
      <div class="product-meta"><span>${escapeHtml(categoryFor(product))}</span><span class="product-dot">✳</span></div>
      <h3><button class="product-title" type="button" data-open="${escapeHtml(product.id)}">${title}</button></h3>
      <p class="product-material">${escapeHtml(materialOf(product))}</p>
      <p class="product-size">${escapeHtml(product.dimensions || 'Size on request')}</p>
      ${addButton(product)}
    </article>`;
  }).join('');
  document.querySelector('#total-count').textContent = activeCategory ? allProducts.filter((product) => inCategory(product, activeCategory)).length : allProducts.length;
  status.textContent = `${visible.length} ${visible.length === 1 ? 'piece' : 'pieces'} shown.`;
  emptyState.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
  syncAddButtons();
}

function renderTypes(items) {
  const counts = items.reduce((all, product) => ({ ...all, [typeOf(product)]: (all[typeOf(product)] || 0) + 1 }), {});
  const types = (window.PRODUCT_TYPES || []).filter((type) => counts[type.slug]);
  // Buttons only help where there is something to narrow down.
  const useful = types.length > 1 && items.length > 12;
  const chip = (slug, name, count) => `<button class="type-chip${slug === activeType ? ' is-active' : ''}" type="button" data-type="${slug}" aria-pressed="${slug === activeType}">${escapeHtml(name)} <span>${count}</span></button>`;
  typeChips.hidden = !useful;
  typeChips.innerHTML = useful ? chip('', 'Everything', items.length) + types.map((type) => chip(type.slug, type.name, counts[type.slug])).join('') : '';
  // On a phone the buttons scroll sideways, so bring the chosen one into sight.
  const active = typeChips.querySelector('.is-active');
  if (!active) return;
  const row = typeChips.getBoundingClientRect();
  const spot = active.getBoundingClientRect();
  if (spot.left < row.left || spot.right > row.right) typeChips.scrollLeft += spot.left - row.left - 18;
}
typeChips.addEventListener('click', (event) => {
  const button = event.target.closest('[data-type]');
  if (!button) return;
  activeType = button.dataset.type;
  window.history.replaceState(null, '', currentAddress());
  shownAddress = window.location.pathname + window.location.search;
  render();
  typeChips.querySelector('.is-active')?.focus({ preventScroll: true });
});

function list(items = []) {
  if (!items?.length) return '<p class="not-listed">Ask us for details.</p>';
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
}

function openProduct(id) {
  const product = allProducts.find((item) => String(item.id) === String(id));
  if (!product) return;
  const name = product.name || 'Handcrafted piece';
  const category = categoryFor(product);
  const images = galleryImages(product);
  const image = images[0]?.src || '';
  const description = product.description ? cleanText(product.description) : product.fromFolder ? 'Ask us for details and availability.' : 'Ask us for details and availability.';
  const features = product.features || product.short_description ? (product.features || [cleanText(product.short_description)]) : [];
  const uses = product.uses || [];
  const material = materialOf(product);
  const dimensions = product.dimensions || 'Not specified — ask us';
  const sku = product.sku || 'Ask us';
  const finish = finishOf(product);
  const options = product.options || '';
  const permalink = product.source || product.permalink || `${OFFICIAL}/shop-2/`;
  document.querySelector('#dialog-content').innerHTML = `<div class="dialog-gallery"><div class="dialog-image">${image ? `<img id="main-product-image" src="${escapeHtml(image)}" alt="${escapeHtml(name)}">` : '<span class="image-placeholder">✳</span>'}</div>
    ${images.length > 1 ? `<div class="gallery-thumbnails" aria-label="All product images">${images.map((item, index) => `<button class="gallery-thumb${index === 0 ? ' is-selected' : ''}" type="button" data-gallery-src="${escapeHtml(item.src)}" data-gallery-alt="${escapeHtml(item.alt || name)}" aria-label="Show image ${index + 1} of ${images.length} for ${escapeHtml(name)}" aria-pressed="${index === 0}"><img src="${escapeHtml(item.src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>
    <div class="dialog-details"><p class="eyebrow">${escapeHtml(category)} · Ranakpur Handicraft</p><h2 id="dialog-title">${escapeHtml(name)}</h2>
    <p class="dialog-description">${escapeHtml(description)}</p>
    <p class="product-sku"><span>SKU</span> ${escapeHtml(sku)}</p>
    <div class="spec-list"><div><span>Material</span><strong>${escapeHtml(material)}</strong></div><div><span>Dimensions</span><strong>${escapeHtml(dimensions)}</strong></div><div><span>Finish / colour</span><strong>${escapeHtml(finish)}</strong></div></div>
    ${options ? `<p class="product-options"><strong>Options:</strong> ${escapeHtml(options)}</p>` : ''}
    <div class="detail-columns"><section><h3>Product features</h3>${list(features)}</section><section><h3>Where it belongs</h3>${list(uses)}</section></div>
    <p class="detail-note">Handmade pieces may have small variations in colour and finish. For exact measurements, current options and availability, please ask us.</p>
    <div class="dialog-actions">${addButton(product)}<a class="text-link" href="${escapeHtml(enquiryLink(name))}" target="_blank" rel="noreferrer">Ask on WhatsApp ↗</a>${product.fromFolder && !product.source ? '' : `<a class="text-link" href="${escapeHtml(permalink)}" target="_blank" rel="noreferrer">View in our online shop ↗</a>`}</div></div>`;
  syncAddButtons();
  dialog.showModal();
}

document.querySelectorAll('.filter-chip').forEach((button) => button.addEventListener('click', () => {
  document.querySelector('.filter-chip.is-active')?.classList.remove('is-active');
  button.classList.add('is-active');
  activeFilter = button.dataset.filter;
  activeType = ''; // the sub-categories differ between wood and metal
  render();
}));
searchInput.addEventListener('input', render);
// Keep the search in the address, so a refresh or a shared link shows the same results.
const saveSearch = () => {
  window.history.replaceState(null, '', currentAddress());
  shownAddress = window.location.pathname + window.location.search;
};
searchInput.addEventListener('change', saveSearch);
document.querySelector('#reset-filters').addEventListener('click', () => openPage(ALL));
grid.addEventListener('click', (event) => {
  const target = event.target.closest('[data-open]');
  if (target) openProduct(target.dataset.open);
});
document.querySelector('#dialog-content').addEventListener('click', (event) => {
  const thumbnail = event.target.closest('[data-gallery-src]');
  if (!thumbnail) return;
  const mainImage = document.querySelector('#main-product-image');
  if (!mainImage) return;
  mainImage.src = thumbnail.dataset.gallerySrc;
  mainImage.alt = thumbnail.dataset.galleryAlt;
  document.querySelectorAll('.gallery-thumb').forEach((button) => {
    const selected = button === thumbnail;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
document.querySelector('#year').textContent = new Date().getFullYear();

// Menu bar, category tiles and category pages
const menuBar = document.querySelector('#menu-bar');
const menuInner = document.querySelector('#menu-inner');
const menuToggle = document.querySelector('#menu-toggle');
const pageHref = (slug) => `./${slug}`;

function renderShare() {
  const box = document.querySelector('#category-share');
  box.hidden = !activeCategory;
  if (!activeCategory) return;
  const url = new URL(pageHref(activeCategory.slug), window.location.href).href;
  document.querySelector('#share-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(`${activeCategory.name} from Ranakpur Handicraft: ${url}`)}`;
  const copy = document.querySelector('#copy-link');
  copy.textContent = 'Copy page link';
  copy.onclick = () => navigator.clipboard.writeText(url).then(() => { copy.textContent = 'Link copied'; }, () => window.prompt('Copy this link:', url));
}

function renderMenu() {
  const link = (category) => {
    const count = category ? allProducts.filter((product) => inCategory(product, category)).length : allProducts.length;
    const slug = category ? category.slug : ALL;
    return `<a href="${pageHref(slug)}" data-page="${escapeHtml(slug)}"${page === slug ? ' aria-current="page"' : ''}>${escapeHtml(category ? category.name : 'All Products')}<span class="menu-count">${count}</span></a>`;
  };
  const more = categories.filter((category) => !category.inBar);
  const moreIsCurrent = Boolean(activeCategory) && !activeCategory.inBar;
  menuInner.innerHTML = link(null) + categories.filter((category) => category.inBar).map(link).join('')
    + (more.length ? `<div class="menu-more${moreIsCurrent ? ' has-current' : ''}"><button type="button" aria-expanded="false" aria-controls="menu-panel">More</button><div class="menu-panel" id="menu-panel" hidden>${more.map(link).join('')}</div></div>` : '')
    + '<div class="menu-site-links"><a href="./enquiry" data-page="enquiry">Wholesale enquiry</a><a href="./#story">Our craft</a></div>';
  document.querySelector('#menu-current').textContent = activeCategory ? activeCategory.name : { [ALL]: 'All Products', [ENQUIRY]: 'Your enquiry' }[page] || '';
}

function renderTiles() {
  const used = new Set();
  document.querySelector('#category-tiles').innerHTML = categories.map((category) => {
    const items = allProducts.filter((product) => inCategory(product, category));
    if (!items.length) return '';
    // The cover set in categories.js, or else a photo that no earlier tile has used.
    const pick = items.find((product) => photoUrl(product) && !used.has(photoUrl(product))) || items[0];
    const spare = photoUrl(pick);
    const image = category.cover ? `${OFFICIAL}/wp-content/uploads/${category.cover}` : spare;
    used.add(image);
    return `<a class="category-tile" href="${pageHref(category.slug)}" data-page="${escapeHtml(category.slug)}"><span class="category-tile-image">${image ? `<img src="${escapeHtml(image)}" alt="" loading="lazy" data-spare="${escapeHtml(spare)}" onerror="this.onerror=null;this.src=this.dataset.spare">` : ''}</span><strong>${escapeHtml(category.name)}</strong><small>${items.length} ${items.length === 1 ? 'product' : 'products'}</small></a>`;
  }).join('');
}

function closeMenus() {
  menuBar.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  const panel = document.querySelector('#menu-panel');
  if (panel) panel.hidden = true;
  menuInner.querySelector('.menu-more button')?.setAttribute('aria-expanded', 'false');
}

function showPage() {
  activeCategory = findCategory(page);
  document.body.className = page === '' ? 'view-home' : page === ENQUIRY ? 'view-enquiry' : 'view-products';
  document.querySelector('#catalog-title').textContent = activeCategory ? activeCategory.name : 'All products';
  document.querySelector('#catalog-intro').textContent = activeCategory ? activeCategory.intro || '' : 'Every wooden and metal piece we currently make.';
  document.querySelector('#crumb-all').hidden = !activeCategory;
  document.title = page === '' ? HOME_TITLE : `${activeCategory ? activeCategory.name : page === ENQUIRY ? 'Your enquiry list' : 'All products'} — Ranakpur Handicraft`;
  // The Wood / Metal buttons add nothing inside the Wooden and Metal categories.
  document.querySelector('.filters').hidden = /^(wooden|metal)-products$/.test(page);
  activeFilter = 'All';
  document.querySelector('.filter-chip.is-active')?.classList.remove('is-active');
  document.querySelector('[data-filter="All"]').classList.add('is-active');
  searchInput.value = new URLSearchParams(window.location.search).get('q') || '';
  activeType = new URLSearchParams(window.location.search).get('type') || '';
  searchInput.placeholder = activeCategory ? 'Search this category' : 'Search by name or SKU';
  renderShare();
  renderMenu();
  render();
  renderEnquiry();
  shownAddress = window.location.pathname + window.location.search;
}

function openPage(slug, query = '') {
  page = slug;
  window.history.pushState(null, '', pageHref(slug) + (query ? `?q=${encodeURIComponent(query)}` : ''));
  if (dialog.open) dialog.close();
  showPage();
  closeMenus();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.querySelector('#home-search').addEventListener('submit', (event) => {
  event.preventDefault();
  openPage(ALL, event.target.elements.q.value.trim());
});
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-page]');
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    event.preventDefault();
    openPage(link.dataset.page);
    return;
  }
  const add = event.target.closest('[data-add]');
  if (add) {
    if (inEnquiry(add.dataset.add)) openPage(ENQUIRY);
    else addToEnquiry(add.dataset.add);
    return;
  }
  const moreButton = event.target.closest('.menu-more > button');
  if (moreButton) {
    const panel = document.querySelector('#menu-panel');
    panel.hidden = !panel.hidden;
    moreButton.setAttribute('aria-expanded', String(!panel.hidden));
    return;
  }
  if (event.target.closest('#menu-toggle')) {
    const open = menuBar.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    return;
  }
  if (!event.target.closest('#menu-bar') || event.target.closest('.menu-site-links a')) closeMenus();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const focusTarget = menuBar.classList.contains('is-open') ? menuToggle : (document.querySelector('#menu-panel')?.hidden === false ? menuInner.querySelector('.menu-more button') : null);
  closeMenus();
  focusTarget?.focus();
});
window.addEventListener('popstate', () => {
  if (shownAddress === window.location.pathname + window.location.search) return; // only the #section changed
  page = pageFromUrl();
  if (dialog.open) dialog.close();
  showPage();
  closeMenus();
});

// Enquiry list. Kept in this browser, so it survives moving between pages and coming back later.
const ENQUIRY_KEY = 'ranakpur-enquiry';
const ENQUIRY_LIMIT = 20;
const enquiryLines = document.querySelector('#enquiry-lines');
const enquirySelect = document.querySelector('#enquiry-select');
const enquiryForm = document.querySelector('#bulk-enquiry-form');
const enquiryStatus = document.querySelector('#bulk-form-status');
const enquiryLive = document.querySelector('#enquiry-live');
const readEnquiry = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(ENQUIRY_KEY));
    return Array.isArray(saved) ? saved.filter((line) => line?.key && line.name) : [];
  } catch (error) { return []; }
};
let enquiry = readEnquiry();
const inEnquiry = (key) => enquiry.some((line) => line.key === key);
const productByKey = (key) => allProducts.find((product) => slugOf(product) === key);
const addButton = (product) => `<button class="button add-button" type="button" data-add="${escapeHtml(slugOf(product))}" data-name="${escapeHtml(product.name)}"></button>`;

function saveEnquiry() {
  try { window.localStorage.setItem(ENQUIRY_KEY, JSON.stringify(enquiry)); } catch (error) { /* private browsing: the list lasts until the tab closes */ }
}

function syncAddButtons() {
  document.querySelectorAll('[data-add]').forEach((button) => {
    const added = inEnquiry(button.dataset.add);
    button.classList.toggle('is-added', added);
    button.textContent = added ? 'Added ✓ View list' : 'Add to enquiry';
    button.setAttribute('aria-label', added ? `${button.dataset.name} is in your enquiry list. View list` : `Add to enquiry: ${button.dataset.name}`);
  });
  const float = document.querySelector('#enquiry-float');
  float.hidden = !enquiry.length || page === ENQUIRY;
  float.querySelector('b').textContent = enquiry.length;
}

function addToEnquiry(key) {
  const product = productByKey(key);
  if (!product || inEnquiry(key)) return false;
  if (enquiry.length >= ENQUIRY_LIMIT) {
    const message = `Your list already has ${ENQUIRY_LIMIT} products. Send it first, or remove one.`;
    enquiryLive.textContent = message;
    enquiryStatus.textContent = message;
    document.querySelectorAll('[data-add]').forEach((button) => { if (button.dataset.add === key) button.textContent = `List full (${ENQUIRY_LIMIT})`; });
    return false;
  }
  enquiry.push({ key, name: cleanText(product.name), sku: product.sku || '', image: photoUrl(product), quantity: '', notes: '' });
  saveEnquiry();
  syncAddButtons();
  enquiryLive.textContent = `Added. ${enquiry.length} in your enquiry list.`;
  return true;
}

function renderEnquiry() {
  syncAddButtons();
  if (page !== ENQUIRY) return;
  // Pick up any change to a product's name, SKU or photo since it was added.
  enquiry.forEach((line) => {
    const product = productByKey(line.key);
    if (product) Object.assign(line, { name: cleanText(product.name), sku: product.sku || line.sku, image: photoUrl(product) || line.image });
  });
  enquiryLines.innerHTML = enquiry.map((line) => {
    const product = productByKey(line.key);
    const name = escapeHtml(line.name);
    const size = product?.dimensions;
    return `<li class="enquiry-line" data-key="${escapeHtml(line.key)}">
      <span class="enquiry-photo">${line.image ? `<img src="${escapeHtml(line.image)}" alt="" loading="lazy">` : ''}</span>
      <div class="enquiry-name"><button type="button" data-view="${escapeHtml(line.key)}">${name}</button><small>${line.sku ? `SKU ${escapeHtml(line.sku)}` : ''}${line.sku && size ? '<br>' : ''}${size ? `Size: ${escapeHtml(size)}` : ''}</small></div>
      <label class="enquiry-qty">Quantity<input type="number" name="quantity" min="1" step="1" inputmode="numeric" required value="${escapeHtml(line.quantity)}" aria-label="Quantity of ${name}"></label>
      <label class="enquiry-notes">Size, finish or notes<input type="text" name="notes" maxlength="200" placeholder="Optional" value="${escapeHtml(line.notes)}" aria-label="Size, finish or notes for ${name}"></label>
      <button class="enquiry-remove" type="button" data-remove="${escapeHtml(line.key)}" aria-label="Remove ${name}">Remove</button>
    </li>`;
  }).join('');
  document.querySelector('#enquiry-empty').hidden = enquiry.length > 0;
  document.querySelector('#clear-enquiry').hidden = enquiry.length === 0;
  document.querySelector('#enquiry-count').textContent = enquiry.length ? `(${enquiry.length} of up to ${ENQUIRY_LIMIT})` : '';
  enquiryForm.querySelector('[type="submit"]').disabled = enquiry.length === 0;
  const chosen = enquirySelect.value;
  enquirySelect.innerHTML = '<option value="">Choose a product</option>' + allProducts.filter((product) => !inEnquiry(slugOf(product)))
    .map((product) => `<option value="${escapeHtml(slugOf(product))}">${escapeHtml(`${cleanText(product.name)}${product.sku ? ` (${product.sku})` : ''}`)}</option>`).join('');
  enquirySelect.value = chosen;
  if (enquirySelect.selectedIndex < 0) enquirySelect.value = '';
}

// New product data arrived. Redraw the list, but keep the cursor where it was.
function refreshEnquiry() {
  const active = document.activeElement;
  const key = active?.closest?.('.enquiry-line')?.dataset.key;
  renderEnquiry();
  if (key && active.name) enquiryLines.querySelector(`[data-key="${CSS.escape(key)}"] [name="${active.name}"]`)?.focus({ preventScroll: true });
}

enquiryLines.addEventListener('input', (event) => {
  const line = enquiry.find((item) => item.key === event.target.closest('.enquiry-line')?.dataset.key);
  if (!line) return;
  line[event.target.name] = event.target.value;
  saveEnquiry();
});
enquiryLines.addEventListener('click', (event) => {
  const view = event.target.closest('[data-view]');
  if (view) openProduct(productByKey(view.dataset.view)?.id);
  const remove = event.target.closest('[data-remove]');
  if (!remove) return;
  enquiry = enquiry.filter((line) => line.key !== remove.dataset.remove);
  saveEnquiry();
  renderEnquiry();
  enquiryStatus.textContent = '';
  enquiryLive.textContent = `Removed. ${enquiry.length} in your enquiry list.`;
  (enquiryLines.querySelector('[data-remove]') || enquirySelect).focus({ preventScroll: true });
});
document.querySelector('#enquiry-add').addEventListener('click', () => {
  const key = enquirySelect.value;
  if (!key) { enquirySelect.focus(); return; }
  if (!addToEnquiry(key)) return;
  renderEnquiry();
  enquiryLines.lastElementChild.querySelector('[name="quantity"]').focus();
});
document.querySelector('#clear-enquiry').addEventListener('click', () => {
  if (!window.confirm('Remove all products from your enquiry list?')) return;
  enquiry = [];
  saveEnquiry();
  renderEnquiry();
  enquiryStatus.textContent = '';
});
// Keep two open tabs in step.
window.addEventListener('storage', (event) => {
  if (event.key !== ENQUIRY_KEY) return;
  enquiry = readEnquiry();
  renderEnquiry();
});
enquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!enquiry.length) return;
  const formData = new FormData(enquiryForm);
  const rows = enquiry.map((line, index) => `${index + 1}. ${line.sku ? `SKU ${line.sku} — ` : ''}${line.name} | Qty: ${line.quantity}${line.notes.trim() ? ` | Request: ${line.notes.trim()}` : ''}`);
  const message = [
    'Hello Ranakpur Handicraft, I would like a wholesale / multi-product quotation.',
    `Name: ${formData.get('buyerName')}`,
    `Business: ${formData.get('business') || 'Not provided'}`,
    `Reply contact: ${formData.get('contact')}`,
    `Delivery destination: ${formData.get('destination')}`,
    `Approximate order value: ${formData.get('orderBand')}`,
    `Required by: ${formData.get('requiredBy') || 'Flexible / please advise'}`,
    'Requested items:', ...rows,
    'Please confirm wholesale pricing, specifications and the achievable production/dispatch schedule for this mix.'
  ].join('\n');
  window.open(`https://wa.me/919166871978?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  enquiryStatus.textContent = 'WhatsApp opened with your enquiry. Review it there and press Send. Your list stays here until you clear it.';
});

if (['#catalog', '#wholesale'].includes(window.location.hash) && page) window.history.replaceState(null, '', pageHref(page));
showPage();
renderTiles();

// Products kept in the products/ folder come first. One whose "link" points to a
// shop product replaces that shop entry, so it is never listed twice.
let shopProducts = allProducts;
let folderProducts = [];
let rangeProducts = []; // the bulk range in range/range.json, listed after the other pieces
function showProducts() {
  const replaced = new Set(folderProducts.filter((product) => product.source).map(shopSlug));
  allProducts = [...folderProducts, ...shopProducts.filter((product) => !replaced.has(shopSlug(product))), ...rangeProducts];
  renderMenu();
  renderTiles();
  render();
  refreshEnquiry();
}

async function loadFolderProducts() {
  try {
    const response = await fetch('./folder-products.php', { headers: { Accept: 'application/json' }, cache: 'no-store' });
    const items = response.ok ? await response.json() : [];
    if (!Array.isArray(items) || !items.length) return;
    folderProducts = items;
    showProducts();
  } catch (error) {
    console.info('No folder products could be loaded.', error);
  }
}

async function loadRangeProducts() {
  try {
    const response = await fetch('./range/range.json', { headers: { Accept: 'application/json' }, cache: 'no-cache' });
    const items = response.ok ? await response.json() : [];
    if (!Array.isArray(items) || !items.length) return;
    rangeProducts = items;
    showProducts();
  } catch (error) {
    console.info('The wider range could not be loaded.', error);
  }
}

// Local-file preview uses the public store endpoint. On the hosted subdomain,
// products.php serves a same-origin, price-free cached catalogue response.
async function loadLiveCatalogue() {
  const collected = [];
  try {
    if (window.location.protocol === 'file:') {
      for (let page = 1; page <= 10; page += 1) {
        const response = await fetch(`${OFFICIAL}/wp-json/wc/store/v1/products?per_page=100&page=${page}`, { headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error('Store API unavailable');
        const pageItems = await response.json();
        if (!Array.isArray(pageItems)) throw new Error('Unexpected Store API response');
        collected.push(...pageItems);
        if (pageItems.length < 100) break;
      }
    } else {
      const response = await fetch('./products.php', { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Store API unavailable');
      const pageItems = await response.json();
      if (!Array.isArray(pageItems)) throw new Error('Unexpected Store API response');
      collected.push(...pageItems);
    }
    if (!collected.length) return;
    const live = collected.map((item) => {
      const seeded = products.find((candidate) => candidate.source?.endsWith(`/product/${item.slug}/`));
      const attrs = item.attributes || [];
      const sizeAttribute = attrs.find((attribute) => /dimension|size/i.test(attribute.name));
      const optionAttributes = attrs.filter((attribute) => !/dimension|size|material/i.test(attribute.name));
      const extractedFeatures = bulletItems(item.short_description);
      const extractedUses = [...sectionItems(item.description, 'Where to Use'), ...sectionItems(item.description, 'Perfect for Gifting')];
      return {
        ...seeded,
        id: String(item.id), name: cleanText(item.name || seeded?.name),
        sku: item.sku || seeded?.sku || '',
        description: seeded?.description || summaryText(item.description, cleanText(item.name)) || cleanText(item.short_description || ''),
        short_description: cleanText(item.short_description || ''),
        features: seeded?.features?.length ? seeded.features : extractedFeatures.length ? extractedFeatures : sectionItems(item.description, 'Why You’ll Love It'),
        uses: seeded?.uses?.length ? seeded.uses : extractedUses,
        categories: item.categories || [], category: seeded?.category || categoryFor(item),
        images: item.images || [], permalink: item.permalink,
        source: item.permalink || seeded?.source,
        material: seeded?.material || attrs.find((attribute) => /material/i.test(attribute.name))?.terms?.map((term) => term.name).join(', ') || '',
        attributes: attrs,
        dimensions: (item.formatted_dimensions && item.formatted_dimensions !== 'N/A' ? item.formatted_dimensions : '') || (/\d/.test(seeded?.dimensions || '') ? seeded.dimensions : '') || describedSizes(`${item.short_description || ''}\n${item.description || ''}`) || sizeAttribute?.terms?.map((term) => term.name).join(', ') || '',
        options: optionAttributes.map((attribute) => `${attribute.name}: ${attribute.terms?.map((term) => term.name).join(', ')}`).filter(Boolean).join(' · '),
        tags: [...(seeded?.tags || []), ...(item.categories || []).map((category) => category.name)]
      };
    });
    const liveSlugs = new Set(collected.map((item) => item.slug).filter(Boolean));
    const localOnly = customProducts.filter((product) => {
      const sourceSlug = product.source?.match(/\/product\/([^/]+)/)?.[1];
      return !sourceSlug || !liveSlugs.has(sourceSlug);
    });
    shopProducts = [...live.flatMap(withChanges), ...localOnly];
    showProducts();
  } catch (error) {
    console.info('Showing curated catalogue because the live shop API could not be reached.', error);
  }
}
loadLiveCatalogue();
loadFolderProducts();
loadRangeProducts();
