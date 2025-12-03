# Rise Journal - Setup Guide

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Email/Password provider
4. Create Firestore Database:
   - Go to Firestore Database
   - Create database in production mode (or test mode for development)
   - Set up security rules (see below)
5. Get your Firebase config:
   - Go to Project Settings > General
   - Scroll down to "Your apps" and click the web icon
   - Copy the config values

## Environment Variables

Create a `.env` file in the root directory with your Firebase config:

```
VITE_FIREBASE_API_KEY=your-api-key-here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id
```

## Firestore Security Rules

Add these rules to your Firestore database:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Features

- **Authentication**: Sign up/Sign in with email and password
- **Dashboard**: View stats, streaks, missed days, and recent entries
- **Daily Entry**: Morning setup and night reflection
- **Weekly Review**: Reflect on the week
- **Monthly Reset**: Plan for the month ahead
- **Timeline**: Visual timeline of all your entries
- **Databank**: Search and browse all entries

## Running the App

```bash
npm install
npm run dev
```

Then open the app in your browser and sign up for an account!

