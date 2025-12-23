<?php

require_once __DIR__ . '/src/Framework.php';

// Load articles from JSON
$articlesJson = file_get_contents(__DIR__ . '/../scraper/scraped_articles.json');
$articlesData = json_decode($articlesJson, true);

// Seed database
$db = new Database(__DIR__ . '/storage/articles.json');
$article = new Article($db);

// Seed new articles
$article->seedArticles($articlesData);

echo "✓ Database seeded successfully with " . count($articlesData) . " articles\n";

