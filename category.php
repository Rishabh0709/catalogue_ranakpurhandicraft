<?php
/*
  One page per category, e.g. /wall-statements (.htaccess sends those here).
  It serves index.html with that category's title, description and picture, so
  a shared link shows the right preview on WhatsApp, email and social media.
  The categories are read from categories.js, so there is nothing to edit here.
  /all-products and /enquiry are served the same way.
*/
$slug = $_GET['category'] ?? '';
$slug = is_string($slug) ? $slug : '';
$html = file_get_contents(__DIR__ . '/index.html');
$js = file_get_contents(__DIR__ . '/categories.js');

$pages = [
    'all-products' => ['name' => 'All products', 'intro' => 'Every wooden and metal handicraft in the Ranakpur Handicraft catalogue, with sizes, materials and SKUs.'],
    'enquiry' => ['name' => 'Your enquiry list', 'intro' => 'Send one wholesale enquiry for several products. Minimum order ₹10,000 within India, ₹50,000 international.'],
];
$category = null;
$position = 0;
if (isset($pages[$slug])) {
    $category = $pages[$slug] + ['store' => [], 'words' => [], 'add' => [], 'remove' => []];
}
$blocks = preg_split('/(?=\bslug:\s*\')/', $js);
foreach ($category ? [] : $blocks as $position => $block) {
    if ($slug === '' || !preg_match('/^slug:\s*\'' . preg_quote($slug, '/') . '\',\s*name:\s*\'([^\']+)\'/', $block, $m)) continue;
    $quoted = function ($key, $from = null) use ($block) {
        $block = $from ?? $block;
        if (!preg_match('/\b' . $key . ':\s*\[(.*?)\]/s', $block, $list)) return [];
        preg_match_all('/\'([^\']*)\'/', $list[1], $items);
        return $items[1];
    };
    preg_match('/\bintro:\s*\'([^\']*)\'/', $block, $intro);
    $category = [
        'name' => $m[1], 'intro' => $intro[1] ?? '',
        'store' => $quoted('storeCategories'), 'words' => $quoted('nameWords'),
        'add' => $quoted('add'), 'remove' => $quoted('remove'), 'notStore' => [], 'notWords' => [],
    ];
    // notIn: products of that other category are left out.
    if (preg_match('/\bnotIn:\s*\'([a-z0-9-]+)\'/', $block, $not)) {
        foreach ($blocks as $other) {
            if (strpos($other, "slug: '" . $not[1] . "'") !== 0) continue;
            $category['notStore'] = $quoted('storeCategories', $other);
            $category['notWords'] = $quoted('nameWords', $other);
        }
    }
    break;
}

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');
if ($category === null) {
    http_response_code(404);
    echo $html;
    exit;
}

// Preview picture: a shop product in this category, from products.php's saved copy.
// Starting at the category's place in the list gives neighbouring categories different pictures.
$images = [];
$cache = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'ranakpur-catalogue-products.json';
$products = is_file($cache) ? json_decode(file_get_contents($cache), true) : null;
foreach (is_array($products) ? $products : [] as $product) {
    $src = $product['images'][0]['src'] ?? '';
    $id = $product['slug'] ?? '';
    if ($src === '' || in_array($id, $category['remove'], true)) continue;
    $names = array_map(function ($c) { return html_entity_decode($c['name'] ?? '', ENT_QUOTES | ENT_HTML5, 'UTF-8'); }, $product['categories'] ?? []);
    $match = isset($pages[$slug]) || in_array($id, $category['add'], true) || array_intersect($names, $category['store']);
    foreach ($category['words'] as $word) {
        if (stripos($product['name'] ?? '', $word) !== false) $match = true;
    }
    if (!in_array($id, $category['add'], true)) {
        if (array_intersect($names, $category['notStore'] ?? [])) $match = false;
        foreach ($category['notWords'] ?? [] as $word) {
            if (stripos($product['name'] ?? '', $word) !== false) $match = false;
        }
    }
    if ($match) $images[] = $src;
}
$image = $images ? $images[$position % count($images)] : '';

$esc = function ($value) { return htmlspecialchars($value, ENT_QUOTES, 'UTF-8'); };
$host = preg_match('/^[a-z0-9.-]+(:\d+)?$/i', $_SERVER['HTTP_HOST'] ?? '') ? $_SERVER['HTTP_HOST'] : 'catalogue.ranakpurhandicraft.com';
$folder = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/');
$url = 'https://' . $host . $folder . '/' . $slug;
$title = $category['name'] . ' — Ranakpur Handicraft';

$tags = [
    '<link rel="canonical" href="' . $esc($url) . '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Ranakpur Handicraft">',
    '<meta property="og:title" content="' . $esc($title) . '">',
    '<meta property="og:description" content="' . $esc($category['intro']) . '">',
    '<meta property="og:url" content="' . $esc($url) . '">',
];
if ($image !== '') {
    $tags[] = '<meta property="og:image" content="' . $esc($image) . '">';
    $tags[] = '<meta name="twitter:card" content="summary_large_image">';
}

$html = preg_replace_callback('/<title>.*?<\/title>/s', function () use ($esc, $title, $tags) {
    return '<title>' . $esc($title) . "</title>\n  " . implode("\n  ", $tags);
}, $html, 1);
$html = preg_replace_callback('/<meta name="description" content="[^"]*">/', function () use ($esc, $category) {
    return '<meta name="description" content="' . $esc($category['intro']) . '">';
}, $html, 1);
// Start on the right page view, so the home page never flashes first.
$html = str_replace('<body class="view-home">', '<body class="' . ($slug === 'enquiry' ? 'view-enquiry' : 'view-products') . '">', $html);
echo $html;
