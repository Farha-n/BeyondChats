# BeyondChats Assignment (Full Stack)

End-to-end delivery of the BeyondChats take-home: scrape real blogs, expose CRUD APIs, enhance via Node/LLM, and ship a React UI. Current data: 9 total articles (6 original, 3 enhanced) with real content and timestamps.

## What’s Implemented
- **Backend (PHP, JSON store)**: REST-style API for articles, with filtering for original/enhanced, latest, and full CRUD. Runs on PHP’s built-in server at `http://localhost:8000/api`.
- **LLM Service (Node.js)**: Orchestrates fetch-latest → mock Google search → mock scrape → mock LLM enhance → publish back with references.
- **Frontend (React + Vite)**: Responsive UI with tabs for Original/Enhanced, cards, detail modal, reference links, and updated dark/glass theme.

## Data Status
- Source: scraped from https://beyondchats.com/blogs/
- Stored in backend/storage/articles.json
- Counts: 6 originals, 3 enhanced (with references)
- Dates: created_at/updated_at are populated so no “Invalid Date” in the UI.

## Architecture (local dev)
```
React (Vite, dev port auto) ──> PHP API (localhost:8000/api, JSON DB) ──> Node LLM service (manual run)
```

## Quick Start

### Prereqs
- PHP 8.1+ (for API) 
- Node.js 16+ (for frontend and LLM service)
- npm

### 1) Backend (PHP API)
```
cd backend
php seed.php          # load articles.json
php -S localhost:8000 api.php
```
API base: http://localhost:8000/api

Key endpoints:
- GET /api/articles               (original by default)
- GET /api/articles?type=updated  (enhanced)
- GET /api/articles/{id}
- POST /api/articles
- PUT /api/articles/{id}
- DELETE /api/articles/{id}
- GET /api/articles/latest

### 2) Frontend (React + Vite)
```
cd frontend
npm install
npm run dev
```
Set API base (if you change it) via env: create `frontend/.env` with `VITE_API_BASE_URL=http://localhost:8000/api`.

### 3) LLM Service (Node)
```
cd llm-service
npm install
cp .env.example .env
node index.js
```
Notes: Google search and LLM calls are mocked; real keys can be wired in by replacing the mock calls.

## Data Flow (phases)
- Phase 1: Scrape BeyondChats blogs → scraper/scraped_articles.json → seed backend/storage/articles.json → serve via PHP API.
- Phase 2: Node service fetches latest original → mock search + mock scrape + mock LLM → updates article with enhanced body + references via API.
- Phase 3: React UI fetches originals/enhanced, shows cards, detail modal, badges, references, and blog links.

## Deployment Notes
- Frontend: build with `npm run build` in `frontend`; deploy `dist/` to Netlify/Vercel. Set `VITE_API_BASE_URL` to a reachable API URL.
- Backend: host `backend/` on any PHP host; ensure `backend/storage/` is writable. Update frontend env to point to that host.
- LLM service: optional to host; currently mocks external calls.

## Known Constraints / Decisions
- Used a lightweight PHP implementation with JSON storage due to Composer/SSL limits; endpoints mirror CRUD expected by the assignment.
- No live deployment is wired yet; needs a reachable API endpoint for a production frontend.
- Enhancements and search are mocked; plug real APIs with keys in `llm-service/.env` and code.

## Cleanup / Unused
- No extra sample apps or boilerplate remain. If you see unused sample envs or placeholder code, they can be safely ignored; core paths are `backend/`, `frontend/`, `llm-service/`, `scraper/`.

## Contact
support@beyondchats.com
