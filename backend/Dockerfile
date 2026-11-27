# ============================================================
# Dockerfile  –  Backend container
# ============================================================
# This file tells Docker how to package the Flask backend
# into a self-contained container image.
# ============================================================

# Start from the official Python 3.12 slim image
FROM python:3.12-slim

# Set the working directory inside the container
WORKDIR /app

# Copy only requirements first (lets Docker cache the layer)
COPY requirements.txt .

# Install Python packages
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the backend code
COPY . .

# Expose the port Flask listens on
EXPOSE 5000

# Start the app with Gunicorn (production WSGI server)
# --workers 2 : two worker processes
# app:app     : the 'app' object inside app.py
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "2", "app:app"]

