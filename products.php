<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=300');

$cacheFile = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'ranakpur-catalogue-products.json';
$cacheTtl = 600;

if (is_file($cacheFile) && (time() - filemtime($cacheFile)) < $cacheTtl) {
    readfile($cacheFile);
    exit;
}

$url = 'https://ranakpurhandicraft.com/wp-json/wc/store/v1/products?per_page=100&page=1';
$response = false;

if (function_exists('curl_init')) {
    $curl = curl_init($url);
    curl_setopt_array($curl, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_HTTPHEADER => ['Accept: application/json'],
        CURLOPT_USERAGENT => 'Ranakpur Catalogue/1.0'
    ]);
    $response = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    curl_close($curl);
    if ($response === false || $status < 200 || $status >= 300) {
        $response = false;
    }
} else {
    $context = stream_context_create([
        'http' => [
            'timeout' => 20,
            'header' => "Accept: application/json\r\nUser-Agent: Ranakpur Catalogue/1.0\r\n"
        ],
        'ssl' => ['verify_peer' => true, 'verify_peer_name' => true]
    ]);
    $response = @file_get_contents($url, false, $context);
}

$products = is_string($response) ? json_decode($response, true) : null;
if (!is_array($products)) {
    http_response_code(502);
    echo json_encode(['error' => 'The product source is temporarily unavailable.']);
    exit;
}

// Return only catalogue fields; intentionally omit all price and purchase data.
$catalogue = array_map(static function ($product) {
    return [
        'id' => $product['id'] ?? null,
        'name' => $product['name'] ?? '',
        'slug' => $product['slug'] ?? '',
        'sku' => $product['sku'] ?? '',
        'permalink' => $product['permalink'] ?? '',
        'short_description' => $product['short_description'] ?? '',
        'description' => $product['description'] ?? '',
        'images' => array_map(static function ($image) {
            return [
                'src' => $image['src'] ?? '',
                'alt' => $image['alt'] ?? ''
            ];
        }, $product['images'] ?? []),
        'categories' => array_map(static function ($category) {
            return ['name' => $category['name'] ?? ''];
        }, $product['categories'] ?? []),
        'attributes' => $product['attributes'] ?? [],
        'formatted_dimensions' => $product['formatted_dimensions'] ?? ''
    ];
}, $products);

$json = json_encode($catalogue, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
if ($json === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Could not encode the product catalogue.']);
    exit;
}

@file_put_contents($cacheFile, $json, LOCK_EX);
echo $json;
