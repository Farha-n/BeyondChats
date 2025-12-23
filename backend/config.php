<?php

return [
    'APP_NAME' => 'BeyondChats Article API',
    'APP_ENV' => 'local',
    'APP_DEBUG' => true,
    'APP_URL' => 'http://localhost:8000',
    
    'DB_CONNECTION' => 'sqlite',
    'DB_DATABASE' => database_path('articles.sqlite'),
    
    'API_PAGINATION' => 10,
];
