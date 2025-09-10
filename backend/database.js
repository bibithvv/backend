const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conecta ao banco (cria o arquivo se não existir)
const db = new sqlite3.Database('./todos.db');

// Cria a tabela se não existir
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS todos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            text TEXT NOT NULL,
            completed BOOLEAN DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
});

module.exports = db;
