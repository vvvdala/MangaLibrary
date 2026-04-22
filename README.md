# MangaLibrary

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![MobX](https://img.shields.io/badge/MobX-6-FF7A00)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql)
![Status](https://img.shields.io/badge/Status-Active-success)

A full-stack manga reading platform with support for translator teams, chapter management, user lists, and a built-in comment system.

## Screenshots

## Tech Stack

### Frontend
- **Framework:** React 18
- **State Management:** MobX + mobx-react-lite
- **Routing:** React Router v6
- **Drag & Drop:** @dnd-kit/core, @dnd-kit/sortable
- **Styling:** CSS Modules
- **UI:** react-select, framer-motion, react-hot-toast

### Backend
- **Runtime:** Node.js
- **Framework:** Express
- **ORM:** Objection.js (Knex)
- **Database:** PostgreSQL
- **Auth:** JWT tokens + Google OAuth

## Features
 
- Manga catalog with filters by genre, tag, type, status
- Chapter reader with page-by-page navigation
- Nested comment system with ratings
- Translator teams — create, manage members, publish chapters
- User reading lists — add titles, move between lists
- Authentication via email/password and Google OAuth
- Admin panel — approve/reject manga and team creation requests
- Manga creation form with cover upload
- Chapter creation with drag-and-drop page reordering

## Getting Started
 
### Prerequisites
- Node.js (LTS)
- PostgreSQL

### Installation
 
```bash
git clone https://github.com/vvvdala/MangaLibrary.git
cd MangaLibrary
```

#### Backend
```bash
cd backend
npm install
cp .env.example .env   # fill in your values
npm run migrate        # run knex migrations
npm start
```

#### Frontend
```bash
cd client
npm install
npm run dev
```

### Environment Variables
 
Create a `.env` file in `/server`:
 
```ini
PORT=5000
 
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mangaverse
DB_USER=postgres
DB_PASSWORD=your_password
 
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
 
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
 
CLIENT_URL=http://localhost:5173
```