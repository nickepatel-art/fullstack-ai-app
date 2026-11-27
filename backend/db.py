# ============================================================
# db.py  –  MongoDB connection helper
# ============================================================
# PyMongo is the official Python driver for MongoDB.
# This file creates ONE shared connection that every route
# can import and reuse — no need to open a new connection
# on every request.
# ============================================================

import os
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure
from dotenv import load_dotenv

load_dotenv()

# Read the connection string from the environment variable.
# Never put the real URI here — keep it in the .env file.
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
DB_NAME   = os.getenv("DB_NAME", "ai_fullstack")

def get_db():
    """
    Returns the MongoDB database object.
    Call this function from any route to get the 'ai_fullstack' database.
    Example:
        from db import get_db
        db = get_db()
        db.predictions.find()
    """
    client = MongoClient(MONGO_URI)
    return client[DB_NAME]

def test_connection():
    """
    Checks whether MongoDB is reachable.
    Returns True on success, False on failure.
    """
    try:
        client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=3000)
        client.admin.command("ping")
        return True
    except ConnectionFailure:
        return False

