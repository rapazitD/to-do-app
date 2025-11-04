# Todo List Frontend

Frontend modern pentru aplicația Todo List, construit cu React și design modern.

## Tehnologii Utilizate

- **React** - Library JavaScript pentru UI
- **Axios** - Client HTTP pentru API requests
- **Lucide React** - Iconițe moderne
- **CSS3** - Styling modern cu animații

## Instalare

### 1. Instalare Dependențe

```bash
cd frontend
npm install
```

### 2. Configurare

Aplicația este configurată să comunice cu backend-ul pe `http://localhost:5000`.

Dacă backend-ul rulează pe alt port, creează un fișier `.env` în directorul `frontend`:

```
REACT_APP_API_URL=http://localhost:PORTUL_TAU/api
```

### 3. Pornire Aplicație

```bash
npm start
```

Aplicația va rula pe `http://localhost:3000` și se va deschide automat în browser.

## Funcționalități

### ✨ Caracteristici Principale

- **Adăugare sarcini** - Creează sarcini noi cu titlu, descriere și prioritate
- **Editare sarcini** - Modifică sarcinile existente
- **Marcare completare** - Bifează sarcinile completate
- **Ștergere sarcini** - Elimină sarcinile nedorite
- **Filtrare automată** - Sarcini active și completate separate
- **Statistici live** - Vizualizează progresul în timp real
- **Design responsive** - Funcționează perfect pe mobile și desktop

### 🎨 Design Features

- Interfață modernă și intuitivă
- Animații fluide
- Gradient backgrounds
- Iconițe Lucide React
- Culori pentru priorități (Înaltă, Medie, Scăzută)
- Dark mode pentru sarcini completate

## Structura Proiectului

```
frontend/
├── public/
│   └── index.html           # HTML template
├── src/
│   ├── components/
│   │   ├── TodoForm.js      # Formular adăugare sarcini
│   │   ├── TodoForm.css
│   │   ├── TodoList.js      # Lista de sarcini
│   │   ├── TodoList.css
│   │   ├── TodoItem.js      # Item individual sarcină
│   │   ├── TodoItem.css
│   │   ├── TodoStats.js     # Statistici
│   │   └── TodoStats.css
│   ├── services/
│   │   └── api.js           # API client (Axios)
│   ├── App.js               # Componenta principală
│   ├── App.css
│   ├── index.js             # Entry point
│   └── index.css            # Stiluri globale
├── package.json
└── README.md
```

## Componente

### TodoForm
Formular pentru adăugarea de sarcini noi cu:
- Input pentru titlu
- Textarea pentru descriere (opțional)
- Select pentru prioritate
- Validare

### TodoList
Afișează lista de sarcini:
- Secțiune pentru sarcini active
- Secțiune pentru sarcini completate
- Empty state când nu există sarcini

### TodoItem
Card individual pentru fiecare sarcină:
- Checkbox pentru completare
- Badge pentru prioritate
- Butoane pentru editare și ștergere
- Mod editare inline

### TodoStats
Dashboard cu statistici:
- Total sarcini
- Sarcini active
- Sarcini completate
- Rata de completare cu progress bar

## API Integration

Aplicația comunică cu backend-ul prin următoarele endpoint-uri:

- `GET /api/todos` - Obține toate sarcinile
- `POST /api/todos` - Creează sarcină nouă
- `PUT /api/todos/:id` - Actualizează sarcină
- `DELETE /api/todos/:id` - Șterge sarcină
- `PATCH /api/todos/:id/toggle` - Toggle completare

## Comenzi Disponibile

### `npm start`
Rulează aplicația în modul dezvoltare.

### `npm run build`
Construiește aplicația pentru producție în folderul `build`.

### `npm test`
Lansează test runner-ul.

## Troubleshooting

### Eroare de conexiune la API

1. Verifică dacă backend-ul rulează pe `http://localhost:5000`
2. Verifică console-ul browser-ului pentru erori
3. Asigură-te că CORS este activat pe backend

### Aplicația nu pornește

1. Șterge `node_modules` și reinstalează:
```bash
rm -rf node_modules
npm install
```

2. Verifică dacă portul 3000 este liber

## Dezvoltare Viitoare

- [ ] Dark mode complet
- [ ] Drag & drop pentru reordonare
- [ ] Filtre avansate
- [ ] Export/Import sarcini
- [ ] Notificări push
- [ ] Sincronizare cloud

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
