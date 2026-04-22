# MangaLibrary

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![MobX](https://img.shields.io/badge/MobX-6-FF7A00)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql)
![Status](https://img.shields.io/badge/Status-Active-success)

A full-stack manga reading platform with support for translator teams, chapter management, user lists, and a built-in comment system.

## Screenshots

![Login Page](./docs/LoginPage.png)
![Main Page](./docs/MainPage.png)
![Title Page](./docs/TitlePage-main.png)

<details>
  <summary><h2>Other screenshots</h2></summary>
  
  <h3>Search</h3>
  <img src="./docs/Search.png" width="800">

  <h3>Apply filters</h3>
  <img src="/docs/Filters.png" width="800">

  <h3>Title Page chapters</h3>
  <img src="/docs/TitlePage-chapters.png" width="800">

  <h3>Title Page comments</h3>
  <img src="/docs/TitlePage-comments.png" width="800">

  <h3>Profile Page</h3>
  <img src="./docs/ProfilePage.png" width="800">

  <h3>Team Page</h3>
  <img src="./docs/TeamPage.png" width="800">
  
  <h3>User's Teams Page</h3>
  <img src="./docs/UserTeamsPage.png" width="800">

  <h3>Create Manga Page</h3>
  <img src="./docs/CreateMangaPage.png" width="800">

  <h3>Create Chapter Page</h3>
  <img src="./docs/CreateChapter.png" width="800">

  <h3>Chapter Reader Page</h3>
  <img src="./docs/ChapterReader.png" width="800">

  <h3>Admin Panel</h3>
  <img src="./docs/AdminPanel.png" width="800">
  
</details>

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

Create a `.env` file in `/backend`:

```ini
PORT=5000

DB_URL=localhost
DB_NAME=your_name
DB_USER=postgres
DB_PASSWORD=your_password
JWT_ACCESS_SECRET=your_secret_access_jwt
JWT_REFRESH_SECRET=your_refresh_access_jwt

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

PROJECT_ID=your_project_id
BUCKET_NAME=your_bucket_name
KEYFILENAME=your_keyfile_name

API_URL=http://localhost:5000
CLIENT_URL=http://localhost:5173
```

## API Overview

### Auth & Users

| Method | Endpoint                | Auth | Description                       |
| ------ | ----------------------- | ---- | --------------------------------- |
| POST   | `/registration`         | —    | Register with email/password      |
| POST   | `/login`                | —    | Login                             |
| POST   | `/logout`               | —    | Logout                            |
| GET    | `/activate/:link`       | —    | Activate account via email        |
| GET    | `/refresh`              | —    | Refresh JWT token                 |
| GET    | `/google`               | —    | Google OAuth redirect             |
| GET    | `/google/callback`      | —    | Google OAuth callback             |
| GET    | `/users`                | +    | Get all users                     |
| POST   | `/user/:id`             | +    | Edit user profile (avatar upload) |
| PATCH  | `/users/:id/make-admin` | —    | Grant admin role                  |
| GET    | `/roles`                | +    | Get user roles                    |

### Manga

| Method | Endpoint                 | Auth     | Description                       |
| ------ | ------------------------ | -------- | --------------------------------- |
| GET    | `/get-mangas`            | optional | Get manga catalog with filters    |
| GET    | `/get-filters`           | —        | Get available filter options      |
| GET    | `/manga-characteristics` | +        | Get genres, tags, types, statuses |
| GET    | `/manga/:id`             | optional | Get manga details                 |
| PUT    | `/rate-manga/:id`        | +        | Rate a manga                      |

### Moderation Requests

| Method | Endpoint                  | Auth    | Description                     |
| ------ | ------------------------- | ------- | ------------------------------- |
| POST   | `/manga`                  | +       | Request to create manga         |
| POST   | `/manga/:id`              | +       | Request to edit manga           |
| POST   | `/translator-team/attach` | +       | Request to attach team to manga |
| GET    | `/request`                | + admin | Get all requests                |
| PATCH  | `/request/approve/:id`    | + admin | Approve request                 |
| PATCH  | `/request/reject/:id`     | + admin | Reject request                  |

### Reading Lists

| Method | Endpoint                        | Auth | Description            |
| ------ | ------------------------------- | ---- | ---------------------- |
| GET    | `/lists`                        | +    | Get user's lists       |
| POST   | `/lists`                        | +    | Create a list          |
| PATCH  | `/lists/:id`                    | +    | Rename a list          |
| DELETE | `/lists/:id`                    | +    | Delete a list          |
| GET    | `/lists/:id/manga`              | +    | Get list contents      |
| POST   | `/lists/:listId/manga`          | +    | Add manga to list      |
| DELETE | `/lists/:listId/manga/:mangaId` | +    | Remove manga from list |

### Comments

| Method | Endpoint             | Auth | Description    |
| ------ | -------------------- | ---- | -------------- |
| GET    | `/comments`          | —    | Get comments   |
| POST   | `/comments`          | +    | Add comment    |
| PATCH  | `/comments/:id`      | +    | Edit comment   |
| DELETE | `/comments/:id`      | +    | Delete comment |
| POST   | `/comments/:id/rate` | +    | Rate a comment |

### Translator Teams

| Method | Endpoint                                      | Auth   | Description                     |
| ------ | --------------------------------------------- | ------ | ------------------------------- |
| GET    | `/translator-team`                            | +      | Get current user's teams        |
| GET    | `/translator-team/all`                        | +      | Get all teams                   |
| GET    | `/translator-team/:teamId`                    | —      | Get team details                |
| POST   | `/translator-team`                            | +      | Create translator team          |
| POST   | `/translator-team/:teamId`                    | +      | Edit team (avatar upload)       |
| GET    | `/translator-team/:teamId/users/role`         | +      | Get current user's role in team |
| POST   | `/translator-team/:teamId/users`              | + team | Add user to team                |
| DELETE | `/translator-team/:teamId/users/:userId`      | + team | Remove member                   |
| PATCH  | `/translator-team/:teamId/users/:userId/role` | + team | Edit member role                |

### Chapters

| Method | Endpoint              | Auth | Description                 |
| ------ | --------------------- | ---- | --------------------------- |
| GET    | `/manga/:id/chapters` | —    | Get chapters list for manga |
| GET    | `/chapter/:id`        | —    | Get chapter pages           |
| POST   | `/chapter`            | +    | Upload chapter with pages   |
| DELETE | `/chapter/:id`        | +    | Delete chapter              |

## Workflow: Chapter Upload

```mermaid
sequenceDiagram
    actor User as Client (React)
    participant API as Express API
    participant DB as PostgreSQL

    User->>API: POST /api/chapters (formData)
    Note over API: Saves pages to disk/storage
    API->>DB: Insert chapter + pages metadata
    API-->>User: Chapter created

    User->>API: GET /api/chapters/:id/pages
    API->>DB: Query pages by chapter
    API-->>User: Returns ordered pages
```

## Workflow: Manga Moderation

```mermaid
sequenceDiagram
    actor User as Client (React)
    participant API as Express API
    participant DB as PostgreSQL
    actor Admin as Admin

    User->>API: POST /api/manga (create request)
    API->>DB: Insert request (status: pending)
    API-->>User: Request submitted

    Admin->>API: GET /api/admin/requests
    API-->>Admin: List of pending requests
    Admin->>API: POST /api/admin/requests/:id/approve
    API->>DB: Update status + create manga entry
    API-->>Admin: Approved
```
