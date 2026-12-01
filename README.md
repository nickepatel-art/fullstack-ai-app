<div align="center">

# 🧠 IntelliDash — Intelligent Web Dashboard

A full-stack AI analytics web application built with **React + Vite**, **Python + Flask**, and **MongoDB**.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%2F%20Local-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)

</div>

---

## ✨ Features

- **📊 Dashboard Overview** — KPI summary cards (Total, Positive, Negative, Neutral predictions), Chart.js performance trend & distribution charts, and recent predictions table (with clearly labelled sample preview mode when backend stats are pending).
- **💬 Sentiment Analysis** — Text input with character counter, VADER sentiment scoring integration, and **English (India `en-IN`) Speech-to-Text** via the browser Web Speech API with graceful fallback.
- **🖼️ Image Classification** — JPEG/PNG upload (up to 5 MB), live image preview, client-side validation, and a clearly labelled **Demonstration Mode (Model Adapter)** powered by Pillow.
- **🕒 Prediction History** — Searchable and filterable (`All`, `Sentiment`, `Image`) prediction log connected to MongoDB (`GET` / `DELETE /api/predictions`).
- **📈 Reports & Metrics** — Interactive Chart.js Doughnut and Bar charts breaking down sentiment share and category volume.
- **📱 Responsive UI** — Fixed desktop sidebar with a slide-over navigation drawer on tablets and mobile devices.

---

## 📁 Project Structure

```text
fullstack-ai-app/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChartCard.jsx        # Chart.js card wrapper with Sample Data badge
│   │   │   ├── Layout.jsx           # Responsive shell + live /api/health check
│   │   │   ├── Sidebar.jsx          # Desktop sidebar & mobile drawer navigation
│   │   │   ├── StatCard.jsx         # Reusable KPI metric card
│   │   │   ├── StatusMessage.jsx    # Loading, error, success, info & empty banners
│   │   │   └── Topbar.jsx           # Sticky header with API health refresh
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx        # Overview KPIs, Line/Bar charts & recent logs
│   │   │   ├── SentimentAnalysis.jsx# Text + en-IN Web Speech API sentiment UI
│   │   │   ├── ImageClassification.jsx # JPEG/PNG upload, preview & demo adapter UI
│   │   │   ├── History.jsx          # Search, filter & delete prediction records
│   │   │   └── Reports.jsx          # Doughnut & Bar analytics charts
│   │   ├── services/
│   │   │   └── api.js               # Central Axios client (VITE_API_URL)
│   │   ├── App.jsx                  # React Router routes
│   │   ├── App.css                  # Dashboard layout & responsive styles
│   │   ├── index.css                # Design tokens & base CSS
│   │   └── main.jsx                 # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── sentiment.py             # POST /api/sentiment (planned)
│   │   ├── classify.py              # POST /api/classify (planned)
│   │   ├── predictions.py           # GET/POST/DELETE /api/predictions (planned)
│   │   └── stats.py                 # GET /api/stats (planned)
│   ├── services/                    # Business logic layer
│   ├── models/                      # Data schemas
│   ├── app.py                       # Flask entry point + GET /api/health
│   ├── db.py                        # PyMongo connection helper
│   ├── requirements.txt             # Python dependencies
│   ├── .env.example                 # Environment variable template
│   └── Dockerfile                   # Backend container image
│
├── docker-compose.yml               # Multi-container orchestration
├── .gitignore
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, React Router, Axios, Chart.js, `react-chartjs-2`, `react-icons` |
| **Backend** | Python, Flask 3, Flask-CORS, Gunicorn |
| **Database** | MongoDB, PyMongo |
| **AI / Processing** | `vaderSentiment`, Pillow |
| **Speech Input** | Browser Web Speech API (`en-IN`) |
| **Containerization** | Docker, Docker Compose |

---

## 🚀 Local Development Setup

### Prerequisites
- **Node.js** (v18+) & **npm**
- **Python** (3.11+)
- **MongoDB** (Local Community Edition or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### 1. Clone the repository
```bash
git clone https://github.com/nickepatel-art/fullstack-ai-app.git
cd fullstack-ai-app
```

### 2. Start the Backend (Flask)
```bash
cd backend

# Create and activate a virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables (Windows: copy .env.example .env)
cp .env.example .env

# Run the server
python app.py
```
The Flask API runs at **`http://localhost:5000`**. Verify it at **`http://localhost:5000/api/health`**.

### 3. Start the Frontend (React + Vite)
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## 🔑 Environment Variables (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and fill in your values. **Never commit `.env` to Git.**

| Variable | Description | Example |
|---|---|---|
| `FLASK_DEBUG` | Enable debug mode in dev (`false` in prod) | `true` |
| `PORT` | Port for Flask server | `5000` |
| `MONGO_URI` | Local MongoDB or MongoDB Atlas URI | `mongodb://localhost:27017/` |
| `DB_NAME` | MongoDB database name | `ai_fullstack` |
| `CORS_ORIGINS` | Allowed frontend origin(s) | `http://localhost:5173` |

For the frontend, you can optionally set `VITE_API_URL` (defaults to `http://localhost:5000/api`).

---

## 🔌 API Endpoints

| Method | Endpoint | Status | Description |
|---|---|---|---|
| `GET` | `/api/health` | Implemented | Returns backend health status |
| `POST` | `/api/sentiment` | Planned (Phase 5) | Analyze text sentiment with VADER & save to MongoDB |
| `POST` | `/api/classify` | Planned (Phase 6) | Validate & process image with Pillow (Demo Adapter) |
| `GET` | `/api/predictions` | Planned (Phase 4) | Fetch saved predictions from MongoDB |
| `POST` | `/api/predictions` | Planned (Phase 4) | Create a prediction record |
| `DELETE` | `/api/predictions/<id>` | Planned (Phase 4) | Delete a prediction record |
| `GET` | `/api/stats` | Planned (Phase 7) | Aggregated statistics & chart data |

---

## ☁️ Deployment Overview

- **Database:** [MongoDB Atlas](https://www.mongodb.com/atlas) (M0 Free Tier) → copy `MONGO_URI`.
- **Backend:** [Render](https://render.com) → Root Directory: `backend`, Build: `pip install -r requirements.txt`, Start: `gunicorn --bind 0.0.0.0:$PORT app:app`.
- **Frontend:** [Vercel](https://vercel.com) → Root Directory: `frontend`, Framework: `Vite`, Build: `npm run build`, Output: `dist`, Env: `VITE_API_URL=https://<your-render-app>.onrender.com/api`.

---

## 📜 License

This project is open source and available under the **MIT License**.
