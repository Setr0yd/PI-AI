const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware для статических файлов
app.use(express.static('.'));

// Middleware для логгирования запросов
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Основной маршрут - отдаем index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API маршруты для работы с задачами (если нужно REST API)
app.get('/api/tasks', (req, res) => {
    // В будущем можно добавить чтение из файла или базы данных
    res.json({ 
        message: 'API для работы с задачами',
        endpoints: {
            'GET /api/tasks': 'Получить список задач',
            'POST /api/tasks': 'Добавить задачу',
            'PUT /api/tasks/:id': 'Обновить задачу',
            'DELETE /api/tasks/:id': 'Удалить задачу'
        }
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Обработка 404
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Страница не найдена',
        path: req.url 
    });
});

// Обработка ошибок
app.use((err, req, res, next) => {
    console.error('Ошибка сервера:', err);
    res.status(500).json({ 
        error: 'Внутренняя ошибка сервера' 
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log('🚀 Vue To-Do Server запущен!');
    console.log(`📡 Сервер доступен по адресу: http://localhost:${PORT}`);
    console.log(`🏠 Главная страница: http://localhost:${PORT}/`);
    console.log(`❤️  Health check: http://localhost:${PORT}/health`);
    console.log(`📋 API tasks: http://localhost:${PORT}/api/tasks`);
    console.log('---');
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Остановка сервера...');
    process.exit(0);
});