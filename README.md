# Gemproject API

Mini API REST (Express + SQLite) pour gérer des sessions de cours.

## Installation & Lancement
```bash
npm install
npm start
```

## Endpoints

- `GET /api/sessions` — Liste toutes les sessions
- `POST /api/sessions` — Crée une session (`title`, `instructor`, `date`, `max_participants`)

