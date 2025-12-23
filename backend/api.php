<?php

require_once __DIR__ . '/src/Framework.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$db = new Database(__DIR__ . '/storage/articles.json');
$article = new Article($db);

// Get request details
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = str_replace('/api', '', $path);

// API Routes
if ($path === '/articles' && $method === 'GET') {
    $page = getQueryParam('page', 1);
    $limit = getQueryParam('limit', 10);
    $type = getQueryParam('type', 'original'); // original or updated
    
    if ($type === 'updated') {
        $articles = $article->getUpdatedArticles($page, $limit);
    } else {
        $articles = $article->getAll($page, $limit);
    }
    
    response($articles);
}

elseif ($path === '/articles' && $method === 'POST') {
    $data = getJsonInput();
    $result = $article->create($data);
    response(['data' => $result, 'message' => 'Article created successfully'], 201);
}

elseif (preg_match('#^/articles/(\d+)$#', $path, $matches) && $method === 'GET') {
    $id = $matches[1];
    $result = $article->getById($id);
    
    if (!$result) {
        response(['error' => 'Article not found'], 404);
    }
    
    response(['data' => $result]);
}

elseif (preg_match('#^/articles/(\d+)$#', $path, $matches) && $method === 'PUT') {
    $id = $matches[1];
    $data = getJsonInput();
    $result = $article->update($id, $data);
    
    if (!$result) {
        response(['error' => 'Article not found'], 404);
    }
    
    response(['data' => $result, 'message' => 'Article updated successfully']);
}

elseif (preg_match('#^/articles/(\d+)$#', $path, $matches) && $method === 'DELETE') {
    $id = $matches[1];
    $article->delete($id);
    response(['message' => 'Article deleted successfully']);
}

elseif ($path === '/articles/latest' && $method === 'GET') {
    $result = $article->getLatest();
    
    if (!$result) {
        response(['error' => 'No articles found'], 404);
    }
    
    response(['data' => $result]);
}

else {
    response(['error' => 'Route not found'], 404);
}
