# Glossarick

Glossarick is a flashcard app for learning the **Yoruba** language by practicing the vocabulary. You can make cards with Yoruba phrases and their English meanings, browse and edit your deck, and quiz yourself. Each card has a retention score that goes up as you get it right.

## Features

- **Card Maker**: type a Yoruba word or phrase and get an English translation suggested as you type (uses Google Translate, with a 500 ms debounce). You can turn translation off with the checkbox and type the English yourself, as Google Translate may not always give accurate translations
- **Card List**: browse, edit and delete your cards. The English side is struck through by default, so you can test yourself. Press **Translate** to show it.
- **Quiz**: go through your deck one card at a time. Click a card to flip it between Yoruba and English, then mark yourself right or wrong. A correct answer raises the card's retention score, up to a maximum of 5. At the end you see the cards you got right, each with a retention progress bar.

## Tech stack

| Layer    | Tech                                  |
| -------- | ------------------------------------- |
| Frontend | React 19, Vite 7                      |
| Backend  | Node.js, Express 5 (`index.cjs`)      |
| Database | PostgreSQL via `pg` (`src/db.cjs`)    |

## Project structure

```
glossarick/
├── index.cjs              # Express API server (port 3001)
├── index.html             # Vite entry HTML
├── vite.config.js
└── src/
    ├── main.jsx           # React entry point
    ├── App.jsx            # View switching (home / maker / list / quiz)
    ├── HomePage.jsx       # Landing page
    ├── CardMaker.jsx      # Create and edit cards, with live translation
    ├── CardList.jsx       # List of all cards
    ├── Flashcard.jsx      # One card (list row or flippable quiz card)
    ├── Quiz.jsx           # Quiz flow and retention updates
    ├── db.cjs             # PostgreSQL queries
    ├── db/VocabCards.json # Sample vocabulary data
    └── utils/             # fetch / add / update / delete API helpers
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [PostgreSQL](https://www.postgresql.org/), installed locally or running in Docker

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the database

The server connects with these settings (hard-coded in `src/db.cjs`):

| Setting  | Value         |
| -------- | ------------- |
| host     | `localhost`   |
| port     | `5432`        |
| user     | `my_user`     |
| password | `root`        |
| database | `my_database` |

Create the database and the `flashcards` table:

```sql
CREATE TABLE flashcards (
    id        TEXT PRIMARY KEY,
    english   TEXT NOT NULL,
    yoruba    TEXT NOT NULL,
    retention INTEGER NOT NULL DEFAULT 0
);
```

If you use Docker instead, this command starts a matching Postgres container:

```bash
docker run --name glossarick-db -e POSTGRES_USER=my_user -e POSTGRES_PASSWORD=root \
  -e POSTGRES_DB=my_database -p 5432:5432 -d postgres
```

Sample cards are in `src/db/VocabCards.json` if you want to seed the table.

### 3. Start the API server

```bash
node index.cjs
```

The server runs at `http://localhost:3001`.

### 4. Start the frontend

The server only accepts requests from `http://localhost:5173`, so start Vite on that port:

```bash
npm run dev -- --port 5173
```

Then open <http://localhost:5173>.

## API

| Method | Endpoint           | Description                                           |
| ------ | ------------------ | ----------------------------------------------------- |
| GET    | `/`                | Get all cards                                         |
| POST   | `/flashcards`      | Create a card. Body: `{ id, english, yoruba, retention }` |
| PUT    | `/flashcards/:id`  | Update a card. Body: `{ english, yoruba, retention }`  |
| DELETE | `/flashcards/:id`  | Delete a card                                         |

## Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the Vite dev server        |
| `npm run build`   | Build the frontend for production |
| `npm run preview` | Preview the production build     |
| `npm run lint`    | Run ESLint                       |
