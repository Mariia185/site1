import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';

const app = express();
app.use(cors());
app.use(express.json());

// Создаем или открываем файл базы данных database.sqlite
const db = new sqlite3.Database('./database.sqlite');

// 1. SQL-команда CREATE TABLE (создаем таблицу users при запуске)
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT,
    email TEXT UNIQUE,
    password TEXT
  )
`);

// Маршрут для РЕГИСТРАЦИИ (SQL-команда INSERT)
app.post('/api/register', (req, res) => {
  const { fullName, email, password } = req.body;
  
  const sql = `INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)`;
  db.run(sql, [fullName, email, password], function(err) {
    if (err) {
      return res.status(400).json({ message: 'Ошибка: такой email уже зарегистрирован!' });
    }
    res.json({ message: 'Регистрация успешна! Данные записаны в SQL.' });
  });
});

// Маршрут для ВХОДА / ПРОВЕРКИ (SQL-команда SELECT)
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  const sql = `SELECT * FROM users WHERE email = ? AND password = ?`;
  db.get(sql, [email, password], (err, row) => {
    if (row) {
      res.json({ message: `Добро пожаловать, ${row.full_name || row.email}!` });
    } else {
      res.status(401).json({ message: 'Неверный логин или пароль!' });
    }
  });
});

app.listen(3001, () => {
  console.log('Сервер и база данных SQL запущены на порту 3001');
});
