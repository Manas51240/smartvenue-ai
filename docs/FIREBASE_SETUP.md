# Firebase Setup Guide

SmartVenue AI uses Firebase for authentication and real-time data syncs (e.g., Push Notifications, queue updates in production).

## Step 1: Create a Project
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add project** and name it `SmartVenue AI`.
3. Follow the steps; Google Analytics is optional but recommended.

## Step 2: Enable Services
1. **Firestore Database**: Go to Build -> Firestore Database -> Create database. Start in Test mode for development.
2. **Authentication**: Go to Build -> Authentication -> Get Started. Enable "Email/Password" provider.
3. **Cloud Messaging**: Used for broadcasting emergency alerts. Enabled by default with the project.

## Step 3: Get API Keys
1. Go to Project Settings (gear icon) -> General.
2. Under "Your apps", click the Web `</>` icon.
3. Register the app (e.g., "SmartVenue Web").
4. Copy the `firebaseConfig` object. Keep this secure.

## Step 4: Add to Environment
If extending the frontend to use real Firebase Auth:
Create a `.env` in `frontend/` and add:
```env
VITE_FIREBASE_API_KEY="..."
VITE_FIREBASE_AUTH_DOMAIN="..."
VITE_FIREBASE_PROJECT_ID="..."
```

For the backend (to broadcast alerts):
1. Go to Project Settings -> Service Accounts.
2. Click **Generate new private key**.
3. Save the JSON file securely and set `GOOGLE_APPLICATION_CREDENTIALS=/path/to/key.json` in your backend environment.
