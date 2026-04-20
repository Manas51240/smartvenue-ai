# SmartVenue AI

A modern, production-ready AI-powered system designed to optimize the physical event experience at large-scale venues (stadiums, arenas). By utilizing real-time crowd intelligence and AI assistance, SmartVenue AI reduces wait times, streamlines navigation, and improves safety.

## Problem Statement
Large events often suffer from crowd congestion at entry gates, food stalls, and washrooms. Attendees struggle to find the fastest routes, and coordination during emergencies is challenging. 

## Solution Overview
SmartVenue AI provides a unified dashboard that tracks live crowd density, intelligent queue wait time predictions, and features a Gemini-powered AI Assistant capable of answering contextual spatial questions.

### Key Features
1. **Real-Time Crowd Intelligence**: Heatmaps of crowd density in stadium zones.
2. **Smart Queue Management**: Live waiting times and AI recommendations.
3. **AI Assistant**: A Gemini-powered contextual widget for visitor queries.
4. **Indoor Navigation System**: Heatmap overlays to avoid congested zones.
5. **Emergency Alerts**: Rapid broadcast endpoints.

## Tech Stack
* **Frontend**: React (TypeScript) + Vite
* **Backend**: FastAPI (Python)
* **Design**: Premium Vanilla CSS (Glassmorphism, Dark Mode)
* **Mapping**: Leaflet.js
* **AI/ML**: Google Gemini API

## Setup Instructions

### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# Unix: source venv/bin/activate
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --reload --port 8000
```
*   View the API documentation at `http://localhost:8000/docs`

### 2. Frontend (React)
```bash
cd frontend
npm install
npm run dev
```
*   Open `http://localhost:5173` in your browser.

## Deployment Steps
* [Cloud Run Deployment Guide](docs/DEPLOYMENT.md)
* [Firebase Setup Guide](docs/FIREBASE_SETUP.md)

## Future Scope
* **Computer Vision Edge Nodes**: Deploy YOLO models at gates to stream exact visitor counts to Firestore.
* **Digital Twin**: Expand the Leaflet 2D setup into a 3D WebGL (Three.js) digital twin of the stadium.
* **Seat-based Ordering**: Live food delivery to assigned seats based on Auth claims.