const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Наша база данных (пока в памяти сервера)
let players = {}; 

// Проверка, что сервер жив
app.get('/', (req, res) => res.send('Сервер игры работает!'));

// Обновление данных игрока (деньги и инвентарь)
app.post('/api/update-user', (req, res) => {
    const { name, score, inventory } = req.body;
    
    if (!name) return res.status(400).json({ error: 'Нет имени' });

    if (!players[name]) {
        players[name] = { name: name, money: score || 0, inventory: inventory || [] };
    } else {
        players[name].money = score; 
        players[name].inventory = inventory;
    }
    res.json({ success: true });
});

// Получение таблицы лидеров (Топ-10)
app.get('/api/leaderboard', (req, res) => {
    let sorted = Object.values(players).sort((a, b) => b.money - a.money).slice(0, 10);
    res.json(sorted);
});

// Запуск сервера (Render сам подставит нужный порт)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));