# Deployment Guide - Netlify

## Option 1: Deploy via GitHub (Recommended)

### Step 1: Push to GitHub
1. Create a new repository on GitHub
2. Initialize git in your project (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

### Step 2: Connect to Netlify
1. Go to [Netlify](https://www.netlify.com/) and sign up/login
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" and authorize Netlify
4. Select your repository
5. Netlify will auto-detect the build settings from `netlify.toml`

### Step 3: Add Environment Variables
1. In Netlify dashboard, go to Site settings → Environment variables
2. Add your Firebase config variables:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_FIREBASE_MEASUREMENT_ID` (optional)

3. Click "Deploy site"

### Step 4: Update Firebase Auth Domain
1. After deployment, copy your Netlify URL (e.g., `your-site.netlify.app`)
2. Go to Firebase Console → Authentication → Settings → Authorized domains
3. Add your Netlify domain

---

## Option 2: Deploy via Netlify CLI (Without GitHub)

### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

### Step 2: Build and Deploy
```bash
# Build the project
npm run build

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Step 3: Set Environment Variables
```bash
netlify env:set VITE_FIREBASE_API_KEY "your-api-key"
netlify env:set VITE_FIREBASE_AUTH_DOMAIN "your-auth-domain"
netlify env:set VITE_FIREBASE_PROJECT_ID "your-project-id"
netlify env:set VITE_FIREBASE_STORAGE_BUCKET "your-storage-bucket"
netlify env:set VITE_FIREBASE_MESSAGING_SENDER_ID "your-sender-id"
netlify env:set VITE_FIREBASE_APP_ID "your-app-id"
```

Then redeploy:
```bash
netlify deploy --prod
```

---

## Important Notes

1. **Firebase Security Rules**: Make sure your Firestore security rules are set up correctly in Firebase Console
2. **CORS**: Netlify handles CORS automatically, but ensure Firebase allows your Netlify domain
3. **Environment Variables**: Never commit `.env` files to GitHub. Use Netlify's environment variables instead
4. **Build Settings**: The `netlify.toml` file is already configured with the correct build command and publish directory

---

## Troubleshooting

- **Build fails**: Check that all dependencies are in `package.json`
- **Firebase errors**: Verify environment variables are set correctly in Netlify
- **Routing issues**: The `netlify.toml` includes a redirect rule for React Router

