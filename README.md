# Markdown Notes App

A full-stack Markdown-based Notes Application featuring real-time split-screen preview, full CRUD operations, and an elegant responsive UI.

## Features
- **Real-Time Split-Screen Preview**: Edit raw markdown on the left, see beautiful HTML rendering on the right.
- **Auto-Save**: Changes are saved automatically after typing using a debounced API request.
- **Robust Markdown Parsing**: Supports headings, lists, links, inline code, fenced code blocks, tables, and more (uses `react-markdown` + `remark-gfm`).
- **Dark Mode**: Switch seamlessly between light and dark themes. Your preference is persisted.
- **Search & Filter**: Quickly find notes based on their title or contents.
- **Fully Responsive**: Optimized for desktop and mobile, with an off-canvas drawer on smaller screens.

## Quick Start (Local Setup)

This project consists of two different servers: a React frontend built with Vite, and a Node.js Express backend communicating with a local SQLite database.

### Prerequisites
- Node.js (v14 or higher)

### 1. Setup Backend
Open a terminal and navigate to the backend directory:
```bash
cd backend
npm install
node src/server.js
```
The Express server will initialize a local `database.sqlite` file and start running on http://localhost:3001.

*Note: Database migrations run automatically on server start via `database.js`.*

### 2. Setup Frontend
In a separate terminal, navigate to the frontend directory:
```bash
cd frontend
npm install
npm run dev
```
The React frontend will spin up (usually on http://localhost:5173). Open the provided URL in your browser to start writing notes!

## Architecture

- **Frontend**: React (Vite), vanilla CSS (for zero compilation overhead and highly maintainable styles), `lucide-react` (icons), `axios` (API fetching), `react-markdown` (parser).
- **Backend**: Node.js + Express
- **Database**: SQLite. Data is persisted automatically in `backend/database.sqlite`.

If deploying to a platform like Vercel, it is recommended to swap the SQLite provider with a PostgreSQL/MySQL connection string and deploy the Express server independently (e.g. on Render or Railway).

Enjoy!
