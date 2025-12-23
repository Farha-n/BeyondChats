# BeyondChats Article Management System

A full-stack application for scraping, enhancing, and displaying blog articles using AI/LLM.

## 📋 Project Overview

This project consists of three main components:

1. **Backend (PHP)** - REST API for article CRUD operations
2. **LLM Service (Node.js)** - AI-powered article enhancement pipeline
3. **Frontend (React)** - Responsive web interface for browsing articles

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     React Frontend (Port 5173)               │
│              Displays Original & Enhanced Articles            │
└──────────────────────────┬──────────────────────────────────┘
                           │ (HTTP Requests)
┌──────────────────────────▼──────────────────────────────────┐
│              PHP REST API (Port 8000)                        │
│  ┌──────────────┐  ┌──────────┐  ┌──────────┐              │
│  │ GET /latest  │  │ GET /all │  │ PUT /{id}│              │
│  │ POST /create │  │ DELETE   │  │ CRUD Ops │              │
│  └──────────────┘  └──────────┘  └──────────┘              │
│                    articles.json (Data Store)               │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│           Node.js LLM Service (Enhancement)                  │
│  ┌─────────┐  ┌────────┐  ┌────────┐  ┌──────┐            │
│  │ Fetch   │→ │ Google │→ │ Scrape │→ │ LLM  │→ Publish │
│  │ Latest  │  │ Search │  │ 2 Refs │  │Call  │            │
│  └─────────┘  └────────┘  └────────┘  └──────┘            │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ (for frontend and LLM service)
- PHP 8.1+ (for backend)
- npm or yarn

### 1. Backend Setup (PHP API)

```bash
cd backend

# Seed database with articles
php seed.php

# Start PHP development server
php -S localhost:8000
```

The API will be available at `http://localhost:8000/api`

**Available Endpoints:**
- `GET /api/articles` - Get all original articles
- `GET /api/articles?type=updated` - Get enhanced articles
- `GET /api/articles/{id}` - Get single article
- `POST /api/articles` - Create new article
- `PUT /api/articles/{id}` - Update article
- `DELETE /api/articles/{id}` - Delete article
- `GET /api/articles/latest` - Get latest article

### 2. Frontend Setup (React)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at `http://localhost:5173`

### 3. LLM Service Setup (Node.js)

```bash
cd llm-service

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Edit .env with your API keys if you want to use real LLM/Google Search
# For now, mock implementation is used

# Run enhancement service
node index.js
```

## 📊 Data Flow

### Phase 1: Article Scraping & Storage
1. Articles are scraped from beyondchats.com/blogs
2. Stored in `scraper/scraped_articles.json`
3. Database seeded via `backend/seed.php`
4. Accessible via REST API

### Phase 2: Article Enhancement
1. LLM service fetches latest article from API
2. Searches article title on Google
3. Scrapes top 2 relevant articles
4. Calls LLM to enhance content
5. Updates article with new content & citations
6. Published back via API

### Phase 3: Frontend Display
1. React frontend fetches articles from API
2. Displays two tabs: "Original" and "Enhanced"
3. Shows article cards with preview
4. Detailed view with full content and references

## 📁 Project Structure

```
beyondchats/
├── backend/
│   ├── src/
│   │   └── Framework.php       # Core PHP framework classes
│   ├── storage/
│   │   └── articles.json       # Data store
│   ├── api.php                 # REST API routes
│   ├── seed.php                # Database seeder
│   └── composer.json
│
├── scraper/
│   ├── scrape_articles.py      # Web scraper
│   ├── scraped_articles.json   # Scraped data
│   └── requirements.txt
│
├── llm-service/
│   ├── index.js                # Main service
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── styles/             # CSS styling
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🔌 API Reference

### Get All Articles
```bash
curl http://localhost:8000/api/articles
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "title": "Article Title",
      "content": "Article content...",
      "description": "Short description",
      "link": "https://...",
      "author": "BeyondChats",
      "is_updated": 0,
      "created_at": "2024-12-23T10:00:00",
      "updated_at": "2024-12-23T10:00:00"
    }
  ],
  "total": 5,
  "per_page": 10,
  "current_page": 1,
  "last_page": 1
}
```

### Get Enhanced Articles
```bash
curl "http://localhost:8000/api/articles?type=updated"
```

### Get Latest Article
```bash
curl http://localhost:8000/api/articles/latest
```

### Create Article
```bash
curl -X POST http://localhost:8000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Article",
    "content": "Article content",
    "description": "Description",
    "link": "https://...",
    "author": "Author Name"
  }'
```

### Update Article
```bash
curl -X PUT http://localhost:8000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Updated content",
    "is_updated": 1,
    "references": "1. [Source](url)\n2. [Source2](url2)"
  }'
```

### Delete Article
```bash
curl -X DELETE http://localhost:8000/api/articles/1
```

## ⚙️ Configuration

### Backend Configuration
Edit `backend/config.php`:
- `APP_URL` - Application URL
- `DB_DATABASE` - Database file path
- `API_PAGINATION` - Items per page

### Frontend Configuration
Environment variables (in `.env`):
- `REACT_APP_API_URL` - Backend API URL (default: `http://localhost:8000/api`)

### LLM Service Configuration
Environment variables in `llm-service/.env`:
- `API_BASE_URL` - Backend API URL
- `OPENROUTER_API_KEY` - OpenRouter API key (for real LLM)
- `GOOGLE_API_KEY` - Google Search API key (for real searches)

## 🎨 Frontend Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Two-Tab Interface** - Toggle between original and enhanced articles
- **Article Cards** - Preview with title, date, and description
- **Detail View** - Full content with references
- **Enhanced Badge** - Visual indicator for AI-enhanced articles
- **Reference Links** - Direct links to source articles

## 🔄 Enhancement Process

The LLM service performs these steps:

1. **Fetch Latest** → Get newest non-enhanced article from API
2. **Search** → Search article title on Google
3. **Scrape** → Extract content from top 2 results
4. **Enhance** → Use LLM to improve and format content
5. **Citation** → Add references from scraped sources
6. **Publish** → Update article in database via API

## 📝 Notes

- **Mock Implementation**: Google search and LLM calls are mocked for demonstration
- **To Use Real Services**: 
  - Configure API keys in `.env`
  - Implement actual HTTP requests in `llm-service/index.js`
  - Use libraries like `serpapi` for Google search
  - Call real LLM APIs (OpenRouter, OpenAI, Anthropic)

- **Database**: Uses JSON file for simplicity (no SQL database required)
- **Frontend Deployment**: Can be deployed to Vercel, Netlify, or any static host
- **Backend Deployment**: Can run on any PHP hosting

## 🚀 Deployment

### Frontend to Vercel
```bash
cd frontend
npm run build
# Deploy dist folder to Vercel
```

### Backend to Production
- Upload `backend/` to PHP hosting
- Ensure `storage/` directory is writable
- Update API_URL in frontend

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Support

For questions or issues, contact: support@beyondchats.com

---

**Built with ❤️ for BeyondChats**
