<?php

class Database {
    private $dataPath;
    private $data = [];
    
    public function __construct($path = 'articles.json') {
        $this->dataPath = $path;
        $this->load();
    }
    
    private function load() {
        if (file_exists($this->dataPath)) {
            $content = file_get_contents($this->dataPath);
            $this->data = json_decode($content, true) ?? [];
        } else {
            $this->data = ['articles' => []];
            $this->save();
        }
    }
    
    private function save() {
        file_put_contents($this->dataPath, json_encode($this->data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    }
    
    public function insert($table, $articleData) {
        if (!isset($this->data[$table])) {
            $this->data[$table] = [];
        }
        
        $id = count($this->data[$table]) + 1;
        $articleData['id'] = $id;
        $articleData['created_at'] = $articleData['created_at'] ?? date('Y-m-d H:i:s');
        $articleData['updated_at'] = $articleData['updated_at'] ?? date('Y-m-d H:i:s');
        $articleData['is_updated'] = $articleData['is_updated'] ?? 0;
        
        $this->data[$table][$id] = $articleData;
        $this->save();
        
        return $id;
    }
    
    public function update($id, $articleData) {
        if (isset($this->data['articles'][$id])) {
            $this->data['articles'][$id] = array_merge($this->data['articles'][$id], $articleData);
            $this->data['articles'][$id]['updated_at'] = date('Y-m-d H:i:s');
            $this->save();
            return true;
        }
        return false;
    }
    
    public function delete($id) {
        if (isset($this->data['articles'][$id])) {
            unset($this->data['articles'][$id]);
            $this->save();
            return true;
        }
        return false;
    }
    
    public function getAll() {
        return $this->data['articles'] ?? [];
    }
    
    public function getById($id) {
        return $this->data['articles'][$id] ?? null;
    }
    
    public function getData() {
        return $this->data;
    }
}

class Article {
    private $db;
    
    public function __construct(Database $db) {
        $this->db = $db;
    }
    
    public function create($data) {
        $insertData = [
            'title' => $data['title'] ?? '',
            'content' => $data['content'] ?? '',
            'description' => $data['description'] ?? '',
            'link' => $data['link'] ?? '',
            'author' => $data['author'] ?? 'Unknown'
        ];
        
        $id = $this->db->insert('articles', $insertData);
        return $this->getById($id);
    }
    
    public function getAll($page = 1, $limit = 10) {
        $all = $this->db->getAll();
        $articles = array_filter($all, fn($a) => !($a['is_updated'] ?? false));
        $articles = array_values(array_reverse($articles));
        
        $offset = ($page - 1) * $limit;
        $paginated = array_slice($articles, $offset, $limit);
        
        return [
            'data' => $paginated,
            'total' => count($articles),
            'per_page' => $limit,
            'current_page' => $page,
            'last_page' => ceil(count($articles) / $limit)
        ];
    }
    
    public function getUpdatedArticles($page = 1, $limit = 10) {
        $all = $this->db->getAll();
        $articles = array_filter($all, fn($a) => ($a['is_updated'] ?? false));
        $articles = array_values(array_reverse($articles));
        
        $offset = ($page - 1) * $limit;
        $paginated = array_slice($articles, $offset, $limit);
        
        return [
            'data' => $paginated,
            'total' => count($articles),
            'per_page' => $limit,
            'current_page' => $page,
            'last_page' => ceil(count($articles) / $limit)
        ];
    }
    
    public function getById($id) {
        return $this->db->getById($id);
    }
    
    public function getLatest() {
        $all = $this->db->getAll();
        $articles = array_filter($all, fn($a) => !($a['is_updated'] ?? false));
        $articles = array_values(array_reverse($articles));
        return $articles[0] ?? null;
    }
    
    public function update($id, $data) {
        $updateData = [];
        if (isset($data['title'])) $updateData['title'] = $data['title'];
        if (isset($data['content'])) $updateData['content'] = $data['content'];
        if (isset($data['description'])) $updateData['description'] = $data['description'];
        if (isset($data['is_updated'])) $updateData['is_updated'] = $data['is_updated'];
        if (isset($data['references'])) $updateData['references'] = $data['references'];
        
        $this->db->update($id, $updateData);
        return $this->getById($id);
    }
    
    public function delete($id) {
        return $this->db->delete($id);
    }
    
    public function seedArticles($articlesData) {
        foreach ($articlesData as $article) {
            $this->create([
                'title' => $article['title'],
                'content' => $article['content'],
                'description' => $article['description'],
                'link' => $article['link'],
                'author' => 'BeyondChats'
            ]);
        }
    }
}

class Router {
    private $routes = [];
    private $db;
    private $article;
    
    public function __construct(Database $db) {
        $this->db = $db;
        $this->article = new Article($db);
    }
    
    public function get($path, $callback) {
        $this->routes['GET'][$path] = $callback;
    }
    
    public function post($path, $callback) {
        $this->routes['POST'][$path] = $callback;
    }
    
    public function put($path, $callback) {
        $this->routes['PUT'][$path] = $callback;
    }
    
    public function delete($path, $callback) {
        $this->routes['DELETE'][$path] = $callback;
    }
    
    public function dispatch() {
        $method = $_SERVER['REQUEST_METHOD'];
        $path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
        $path = str_replace('/api', '', $path);
        
        foreach ($this->routes[$method] ?? [] as $route => $callback) {
            if (preg_match($this->pathToRegex($route), $path, $matches)) {
                array_shift($matches);
                return $callback(...array_values($matches));
            }
        }
        
        $this->jsonResponse(['error' => 'Route not found'], 404);
    }
    
    private function pathToRegex($path) {
        return '#^' . preg_replace('#\{(\w+)\}#', '(\d+)', $path) . '$#';
    }
    
    public function getArticle() {
        return $this->article;
    }
    
    protected function jsonResponse($data, $statusCode = 200) {
        http_response_code($statusCode);
        header('Content-Type: application/json');
        echo json_encode($data);
        exit;
    }
}

function response($data, $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

function getJsonInput() {
    $input = file_get_contents('php://input');
    return json_decode($input, true) ?? [];
}

function getQueryParam($key, $default = null) {
    return $_GET[$key] ?? $default;
}
