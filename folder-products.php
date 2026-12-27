<?php
/*
  Lists the products kept in the products/ folder, one sub-folder per product:
    products/<folder>/product.json  + photos (jpg, jpeg, png, webp)
  Open folder-products.php?check=1 in a browser to see what is shown and why
  anything is left out. Folders starting with "_" or "." are ignored.
*/
$root = __DIR__ . '/products';
$check = isset($_GET['check']);
$products = [];
$report = [];

$folders = is_dir($root) ? scandir($root) : [];
natcasesort($folders);

foreach ($folders as $folder) {
    if ($folder[0] === '.' || $folder[0] === '_' || !is_dir("$root/$folder")) continue;

    $files = scandir("$root/$folder");
    natcasesort($files);
    $photos = [];
    $notes = [];
    $jsonFile = null;
    foreach ($files as $file) {
        $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
        if ($file[0] === '.') continue;
        if (strtolower($file) === 'product.json') $jsonFile = $file;
        elseif (in_array($ext, ['jpg', 'jpeg', 'png', 'webp'], true)) {
            $photos[] = $file;
            $size = filesize("$root/$folder/$file");
            if ($size > 700 * 1024) $notes[] = "$file is " . round($size / 1048576, 1) . " MB. Make it smaller so the page loads fast.";
        } elseif (in_array($ext, ['heic', 'heif'], true)) {
            $notes[] = "$file is an iPhone HEIC photo, which browsers cannot show. Save it as JPG.";
        }
    }

    if ($jsonFile === null) {
        $report[] = "NOT SHOWN  $folder: there is no product.json file.";
        continue;
    }
    // Windows Notepad can add an invisible mark at the start of the file.
    $text = preg_replace('/^\xEF\xBB\xBF/', '', file_get_contents("$root/$folder/$jsonFile"));
    $data = json_decode($text, true);
    if (!is_array($data)) {
        $report[] = "NOT SHOWN  $folder: product.json has a typing mistake (" . json_last_error_msg() . "). Look for a missing comma or quote, or an extra comma after the last line.";
        continue;
    }

    $text_of = function ($key) use ($data) {
        $value = $data[$key] ?? '';
        if (is_array($value)) $value = implode(', ', array_filter($value, 'is_scalar'));
        return is_scalar($value) ? trim((string) $value) : '';
    };
    $list_of = function ($key) use ($data) {
        $value = $data[$key] ?? [];
        if (is_string($value)) $value = explode(',', $value);
        if (!is_array($value)) return [];
        return array_values(array_filter(array_map(function ($item) {
            return is_scalar($item) ? trim((string) $item) : '';
        }, $value), 'strlen'));
    };

    if (!empty($data['hidden'])) {
        $report[] = "HIDDEN     $folder: \"hidden\" is set to true.";
        continue;
    }
    $name = $text_of('name');
    if ($name === '') {
        $report[] = "NOT SHOWN  $folder: \"name\" is empty.";
        continue;
    }
    if (!$photos) $notes[] = 'There is no photo yet.';

    $link = $text_of('link');
    if (!preg_match('#^https?://#i', $link)) $link = '';

    $products[] = [
        'id' => 'folder-' . $folder,
        'fromFolder' => true,
        'name' => $name,
        'description' => $text_of('description'),
        'material' => $text_of('material'),
        'dimensions' => $text_of('dimensions'),
        'finish' => $text_of('finish'),
        'sku' => $text_of('sku'),
        'options' => $text_of('options'),
        'features' => $list_of('features'),
        'uses' => $list_of('uses'),
        'tags' => $list_of('tags'),
        'catalogueCategories' => $list_of('categories'),
        'source' => $link,
        'images' => array_map(function ($file) use ($folder, $name) {
            return ['src' => './products/' . rawurlencode($folder) . '/' . rawurlencode($file), 'alt' => $name];
        }, $photos),
    ];
    $report[] = "SHOWN      $folder: $name (" . count($photos) . " photo" . (count($photos) === 1 ? '' : 's') . ")"
        . ($notes ? "\n             - " . implode("\n             - ", $notes) : '');
}

header('Cache-Control: no-store');
header('X-LiteSpeed-Cache-Control: no-cache');
if ($check) {
    header('Content-Type: text/plain; charset=utf-8');
    echo count($products) . " product(s) from folders are on the catalogue.\n\n" . implode("\n", $report) . "\n";
} else {
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($products, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
}
