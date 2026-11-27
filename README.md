# Intelligent Web Dashboard – Full Stack AI App

A beginner-friendly, full-stack web application built with **React + Vite** (frontend), **Python Flask** (backend), and **MongoDB** (database).

---

## 📁 Project Structure

```
fullstack-ai-app/
├── frontend/          React + Vite app
│   ├── src/
│   │   ├── components/   Reusable UI pieces
│   │   ├── pages/        One file per page/route
│   │   ├── services/     Axios API calls
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/           Flask REST API
│   ├── app.py         Entry point
│   ├── db.py          MongoDB connection
│   ├── routes/        One file per feature
│   ├── services/      Business logic
│   ├── models/        Data schemas
│   └── requirements.txt
├── docker-compose.yml
└── README.md
```

---

## 🚀 Quick Start (Development)

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd fullstack-ai-app
```

### 2. Backend setup
```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env        # then edit .env with your settings
python app.py
```
Backend runs at **http://localhost:5000**

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at **http://localhost:5173**

### 4. MongoDB
Install MongoDB Community Edition locally **or** use [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier).  
Update `MONGO_URI` in `backend/.env`.

---

## 🐳 Docker (all-in-one)

```bash
# Make sure Docker Desktop is running
docker-compose up --build
```
| Service  | URL                    |
|----------|------------------------|
| Frontend | http://localhost       |
| Backend  | http://localhost:5000  |
| MongoDB  | localhost:27017        |

---

## 🔑 Environment Variables

Copy `backend/.env.example` → `backend/.env` and fill in your values.  
**Never commit `.env` to Git.**

---

## 🧪 API Endpoints

| Method | URL                   | Description               |
|--------|-----------------------|---------------------------|
| GET    | /api/health           | Health check              |
| POST   | /api/sentiment        | Analyse text sentiment    |
| POST   | /api/classify         | Classify an image         |
| GET    | /api/predictions      | List all predictions      |
| DELETE | /api/predictions/\<id\> | Delete a prediction      |
| GET    | /api/stats            | Dashboard statistics      |

---

## 📦 Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Frontend  | React 18, Vite, Chart.js      |
| Backend   | Python 3.12, Flask 3          |
| Database  | MongoDB 7, PyMongo            |
| NLP       | VADER Sentiment               |
| Images    | Pillow                        |
| Speech    | Web Speech API (browser)      |
| Container | Docker, Docker Compose        |

---

## 📄 License
MIT

