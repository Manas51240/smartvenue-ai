# Deployment Guide

This guide covers deploying the backend to Google Cloud Run and the frontend to Vercel/Firebase Hosting.

## Prerequisites
- Google Cloud CLI (`gcloud`) installed and configured.
- Docker installed locally.
- Google Cloud project with billing enabled.

## Deploying Backend to Cloud Run

The backend is built with FastAPI and containerized using Docker.

1. **Authenticate gcloud**:
   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```

2. **Enable Required APIs**:
   ```bash
   gcloud services enable run.googleapis.com
   gcloud services enable artifactregistry.googleapis.com
   ```

3. **Deploy from Source**:
   Run this in the `backend/` directory:
   ```bash
   gcloud run deploy smartvenue-api \
     --source . \
     --region us-central1 \
     --allow-unauthenticated \
     --set-env-vars="GEMINI_API_KEY=your_key_here"
   ```

4. **Verify**:
   Wait for the deployment to finish. `gcloud` will output a Service URL. Access `$SERVICE_URL/docs` to see the Swagger API documentation.

## Deploying Frontend

You can deploy the Vite React frontend to Firebase Hosting.

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   firebase login
   ```

2. **Initialize Firebase in `frontend/`**:
   ```bash
   cd frontend
   firebase init hosting
   ```
   *   Select your Firebase project.
   *   Use `dist` as the public directory.
   *   Configure as a single-page app (Yes).
   *   Do not overwrite `index.html`.

3. **Build and Deploy**:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```
