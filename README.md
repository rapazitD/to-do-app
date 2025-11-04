# 📝 Todo List Application

Aplicație full-stack modernă pentru gestionarea sarcinilor, construită cu React, Node.js, Express și PostgreSQL.

## 🚀 Structura Proiectului

```
alex/
├── frontend/          # Aplicația React
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/           # API Node.js/Express
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── migrations/
│   └── package.json
└── README.md
```

## 📋 Cerințe Preliminare

Asigură-te că ai instalate următoarele:

- **Node.js** (v14 sau mai nou) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 sau mai nou) - [Download](https://www.postgresql.org/download/)
- **npm** sau **yarn** - Vine cu Node.js

## 🛠️ Instalare Completă

### 1. Instalare PostgreSQL

**Windows:**
1. Descarcă PostgreSQL de la https://www.postgresql.org/download/windows/
2. Rulează installer-ul și urmează pașii
3. Reține parola pentru utilizatorul `postgres`
4. Pornește serviciul PostgreSQL

**Creează baza de date:**

Deschide **pgAdmin** sau **psql** și rulează:

```sql
CREATE DATABASE todo_db;
```

### 2. Setup Backend

```bash
# Navighează în directorul backend
cd backend

# Instalează dependențele
npm install

# Copiază fișierul de configurare
copy .env.example .env

# Editează .env cu datele tale PostgreSQL
# DB_PASSWORD=parola_ta_aici

# Rulează migrațiile pentru a crea tabelele
npm run migrate

# Pornește serverul
npm run dev
```

Backend-ul va rula pe `http://localhost:5000`

### 3. Setup Frontend

Deschide un nou terminal:

```bash
# Navighează în directorul frontend
cd frontend

# Instalează dependențele
npm install

# Pornește aplicația React
npm start
```

Frontend-ul va rula pe `http://localhost:3000` și se va deschide automat în browser.

## 🎯 Utilizare

### Adăugare Sarcină
1. Introdu titlul sarcinii în câmpul de input
2. (Opțional) Adaugă o descriere detaliată
3. Selectează prioritatea (Scăzută, Medie, Înaltă)
4. Click pe butonul "Adaugă"

### Editare Sarcină
1. Click pe iconița de edit (creion) de lângă sarcină
2. Modifică titlul, descrierea sau prioritatea
3. Click pe butonul de salvare (✓)

### Completare Sarcină
- Click pe checkbox-ul din stânga sarcinii

### Ștergere Sarcină
- Click pe iconița de delete (coș de gunoi)

## 🏗️ Arhitectură

### Frontend (React)
- **Components**: TodoForm, TodoList, TodoItem, TodoStats
- **Services**: API client cu Axios
- **Styling**: CSS modern cu animații și gradients
- **Icons**: Lucide React

### Backend (Node.js/Express)
- **Routes**: RESTful API endpoints
- **Controllers**: Business logic pentru CRUD operations
- **Database**: PostgreSQL cu pg client
- **Middleware**: CORS, Body Parser

### Database (PostgreSQL)
- **Tabel todos**:
  - id (SERIAL PRIMARY KEY)
  - title (VARCHAR)
  - description (TEXT)
  - completed (BOOLEAN)
  - priority (VARCHAR)
  - created_at (TIMESTAMP)
  - updated_at (TIMESTAMP)

## 📡 API Endpoints

| Method | Endpoint | Descriere |
|--------|----------|-----------|
| GET | `/api/todos` | Obține toate sarcinile |
| GET | `/api/todos/:id` | Obține o sarcină specifică |
| POST | `/api/todos` | Creează sarcină nouă |
| PUT | `/api/todos/:id` | Actualizează sarcină |
| DELETE | `/api/todos/:id` | Șterge sarcină |
| PATCH | `/api/todos/:id/toggle` | Toggle completare |

## 🎨 Features

- ✅ CRUD complet pentru sarcini
- ✅ Prioritizare sarcini (Low, Medium, High)
- ✅ Descrieri detaliate opționale
- ✅ Statistici în timp real
- ✅ Design modern și responsive
- ✅ Animații fluide
- ✅ Filtrare automată (Active/Completate)
- ✅ Editare inline
- ✅ Validare date

## 🐛 Troubleshooting

### Backend nu pornește
- Verifică dacă PostgreSQL rulează
- Verifică credențialele din `.env`
- Asigură-te că baza de date `todo_db` există
- Rulează `npm run migrate` pentru a crea tabelele

### Frontend nu se conectează la backend
- Verifică dacă backend-ul rulează pe port 5000
- Verifică console-ul browser-ului pentru erori
- Asigură-te că CORS este activat pe backend

### Erori la instalare dependențe
```bash
# Șterge node_modules și reinstalează
rm -rf node_modules
npm install
```

## 📚 Tehnologii Utilizate

### Frontend
- React 18
- Axios
- Lucide React (icons)
- CSS3 (animations, gradients)

### Backend
- Node.js
- Express.js
- PostgreSQL
- pg (PostgreSQL client)
- CORS
- dotenv

## 🔐 Securitate

- Variabile de mediu pentru credențiale
- Validare input pe backend
- Prepared statements pentru SQL (protecție SQL injection)
- CORS configurat

## 📈 Dezvoltare Viitoare

- [ ] Autentificare utilizatori
- [ ] Categorii pentru sarcini
- [ ] Date limită (deadlines)
- [ ] Notificări
- [ ] Dark mode
- [ ] Export/Import date
- [ ] Drag & drop reordonare
- [ ] Atașamente fișiere

## 📄 License

MIT

## 👨‍💻 Autor

Creat cu ❤️ pentru gestionarea eficientă a sarcinilor

---

**Notă**: Asigură-te că ambele servere (frontend și backend) rulează simultan pentru funcționalitate completă.
