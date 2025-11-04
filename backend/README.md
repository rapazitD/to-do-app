# Todo List Backend API

Backend API pentru aplicația Todo List, construit cu Node.js, Express și PostgreSQL.

## Tehnologii Utilizate

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **PostgreSQL** - Bază de date relațională
- **pg** - Client PostgreSQL pentru Node.js
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Gestionare variabile de mediu

## Instalare

### 1. Instalare Dependențe

```bash
cd backend
npm install
```

### 2. Configurare PostgreSQL

Asigură-te că PostgreSQL este instalat și rulează pe sistemul tău.

**Windows:**
- Descarcă PostgreSQL de la: https://www.postgresql.org/download/windows/
- Instalează și pornește serviciul PostgreSQL

**Creează baza de date:**

```sql
CREATE DATABASE todo_db;
```

### 3. Configurare Variabile de Mediu

Copiază fișierul `.env.example` în `.env`:

```bash
copy .env.example .env
```

Editează `.env` și completează cu datele tale:

```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_db
DB_USER=postgres
DB_PASSWORD=parola_ta_aici
```

### 4. Rulare Migrații

Creează tabelele necesare în baza de date:

```bash
npm run migrate
```

### 5. Pornire Server

**Modul dezvoltare (cu auto-reload):**
```bash
npm run dev
```

**Modul producție:**
```bash
npm start
```

Serverul va rula pe `http://localhost:5000`

## API Endpoints

### Todos

| Method | Endpoint | Descriere |
|--------|----------|-----------|
| GET | `/api/todos` | Obține toate todo-urile |
| GET | `/api/todos/:id` | Obține un todo specific |
| POST | `/api/todos` | Creează un todo nou |
| PUT | `/api/todos/:id` | Actualizează un todo |
| DELETE | `/api/todos/:id` | Șterge un todo |
| PATCH | `/api/todos/:id/toggle` | Schimbă starea de completare |

### Exemple de Request

**Creare Todo:**
```json
POST /api/todos
{
  "title": "Cumpără lapte",
  "description": "De la magazinul din colț",
  "priority": "high"
}
```

**Actualizare Todo:**
```json
PUT /api/todos/1
{
  "title": "Cumpără lapte și pâine",
  "completed": true
}
```

### Health Check

- `GET /health` - Verifică dacă serverul rulează
- `GET /api/db-test` - Testează conexiunea la baza de date

## Structura Proiectului

```
backend/
├── config/
│   └── database.js          # Configurare conexiune PostgreSQL
├── controllers/
│   └── todoController.js    # Logica de business pentru todos
├── migrations/
│   └── migrate.js           # Script pentru crearea tabelelor
├── routes/
│   └── todoRoutes.js        # Definirea rutelor API
├── .env.example             # Template variabile de mediu
├── .gitignore              # Fișiere ignorate de Git
├── package.json            # Dependențe și scripturi
├── server.js               # Entry point al aplicației
└── README.md               # Documentație
```

## Schema Bazei de Date

### Tabel: todos

| Coloană | Tip | Descriere |
|---------|-----|-----------|
| id | SERIAL | Primary key |
| title | VARCHAR(255) | Titlul todo-ului |
| description | TEXT | Descriere detaliată |
| completed | BOOLEAN | Status de completare |
| priority | VARCHAR(20) | Prioritate (low/medium/high) |
| created_at | TIMESTAMP | Data creării |
| updated_at | TIMESTAMP | Data ultimei actualizări |

## Troubleshooting

### Eroare de conexiune la PostgreSQL

1. Verifică dacă PostgreSQL rulează
2. Verifică credențialele din `.env`
3. Asigură-te că baza de date `todo_db` există

### Port deja utilizat

Schimbă portul în `.env`:
```
PORT=5001
```

## Dezvoltare Viitoare

- [ ] Autentificare utilizatori
- [ ] Categorii pentru todos
- [ ] Date limită (deadlines)
- [ ] Atașamente fișiere
- [ ] Notificări
