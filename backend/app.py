# ============================================================
# app.py  –  Flask application entry point
# ============================================================
# This is the heart of the backend.
# It creates the Flask app, enables CORS so the React frontend
# can call it, registers all route blueprints, and exposes a
# simple /api/health endpoint so we can verify the server is up.
# ============================================================

import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables from the .env file
load_dotenv()

# ---- Create the Flask application ----
app = Flask(__name__)

# ---- CORS configuration -------------------------------------------------------
# During development we allow requests from the Vite dev server (port 5173).
# In production you would restrict this to your real domain.
# -------------------------------------------------------------------------------
CORS(app, origins=os.getenv("CORS_ORIGINS", "http://localhost:5173"))

# ---- Register route blueprints ------------------------------------------------
# Each feature lives in its own file inside the routes/ folder.
# We import them here and attach them to the main app.
# -------------------------------------------------------------------------------
from routes.sentiment import sentiment_bp
from routes.classify import classify_bp
from routes.predictions import predictions_bp
from routes.stats import stats_bp

app.register_blueprint(sentiment_bp,   url_prefix="/api")
app.register_blueprint(classify_bp,    url_prefix="/api")
app.register_blueprint(predictions_bp, url_prefix="/api")
app.register_blueprint(stats_bp,       url_prefix="/api")

# ---- Health-check endpoint ----------------------------------------------------
# GET /api/health  →  returns {"status": "ok"}
# Used by the frontend and Docker health checks to verify the backend is running.
# -------------------------------------------------------------------------------
@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "message": "Flask backend is running!"})

# ---- Run the development server -----------------------------------------------
if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    debug = os.getenv("FLASK_DEBUG", "true").lower() == "true"
    app.run(host="0.0.0.0", port=port, debug=debug)

