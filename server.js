import express from 'express';
import Database from 'better-sqlite3';

const app = express();
const db = new Database('database.sqlite');

app.use(express.json());

// Initialisation de la table
db.exec(`
  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    instructor TEXT NOT NULL,
    date TEXT NOT NULL,
    max_participants INTEGER DEFAULT 10
  )
`);

// Lister toutes les sessions
app.get('/api/sessions', (req, res) => {
  const sessions = db.prepare('SELECT * FROM sessions').all();
  res.json(sessions);
});

// Créer une session (volontairement sans validation)
app.post('/api/sessions', (req, res) => {
  const { title, instructor, date, max_participants } = req.body;
  const stmt = db.prepare(
    'INSERT INTO sessions (title, instructor, date, max_participants) VALUES (?, ?, ?, ?)'
  );
  const info = stmt.run(title, instructor, date, max_participants || 10);
  res.status(201).json({ id: info.lastInsertRowid, title, instructor, date, max_participants });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API démarrée sur http://localhost:${PORT}`);
});
