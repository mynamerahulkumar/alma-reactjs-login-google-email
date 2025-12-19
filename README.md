# React Firebase Authentication App

A complete React authentication system with **Email/Password** and **Google Sign-In** using Firebase Authentication and Firestore.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Firebase Configuration](#firebase-configuration)
4. [Firestore Database Setup](#firestore-database-setup)
5. [Security Rules](#security-rules)
6. [Running the App](#running-the-app)
7. [Troubleshooting](#troubleshooting)

---

## 🛠 Prerequisites

Before starting, make sure you have:

- **Node.js** installed (v14 or higher) - [Download here](https://nodejs.org/)
- A **Google Account** for Firebase
- A code editor like **VS Code**

---

## 📦 Project Setup

### Step 1: Install Dependencies

Open terminal in the project folder and run:

```bash
npm install
```

### Step 2: Install Firebase SDK

```bash
npm install firebase
```

---

## 🔥 Firebase Configuration

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Create a project"** (or "Add project")
3. Enter a project name and click **Continue**
4. Disable Google Analytics (optional) and click **Create Project**
5. Wait for the project to be created, then click **Continue**

### Step 2: Register Your Web App

1. In the Firebase Console, click the **Web icon** (`</>`) to add a web app
2. Enter an app nickname (e.g., "React Auth App")
3. Click **Register app**
4. Copy the `firebaseConfig` object

### Step 3: Update Firebase Config in Your Project

Open `src/components/firebase.js` and replace the config with your own:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### Step 4: Enable Authentication Methods

1. In Firebase Console → **Authentication** → **Get Started**
2. Go to **Sign-in method** tab
3. Enable **Email/Password**:
   - Click on Email/Password → Toggle **Enable** → Click **Save**
4. Enable **Google**:
   - Click on Google → Toggle **Enable**
   - Select a support email → Click **Save**

---

## 💾 Firestore Database Setup

### Step 1: Create Firestore Database

1. In Firebase Console → **Firestore Database** → **Create database**
2. Select **Start in test mode** (we'll add proper rules later)
3. Choose a location closest to your users
4. Click **Enable**

### Step 2: Verify Collection Structure

When users register or sign in, a `Users` collection will be created automatically with documents containing:

```
Users (collection)
  └── {userId} (document)
        ├── email: "user@example.com"
        ├── firstName: "John"
        ├── lastName: "Doe"
        └── photo: "https://..."
```

---

## 🔒 Security Rules

**Important:** Update your Firestore security rules for proper security.

1. Go to Firebase Console → **Firestore Database** → **Rules** tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /Users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **Publish**

> ⚠️ This rule ensures users can only read/write their own data.

---

## 🚀 Running the App

Start the development server:

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Available Routes

| Route | Description |
|-------|-------------|
| `/` | Home - redirects to profile if logged in |
| `/login` | Login page |
| `/register` | Registration page |
| `/profile` | User profile (requires login) |

---

## ❓ Troubleshooting

### Google Sign-In Not Working

1. **Enable Google Auth**: Firebase Console → Authentication → Sign-in method → Enable Google
2. **Check Authorized Domains**: Firebase Console → Authentication → Settings → Authorized domains → Ensure `localhost` is listed
3. **Popup Blocked**: Check if your browser blocked the popup window

### "Missing or insufficient permissions" Error

Your Firestore security rules are blocking the request. Update the rules as shown in the [Security Rules](#security-rules) section.

### Stuck on "Loading..." in Profile Page

- Open browser console (F12) to check for errors
- Verify you're logged in
- Check if user document exists in Firestore

### Firebase Config Errors

- Make sure you copied the entire `firebaseConfig` object correctly
- Check there are no extra spaces or missing quotes

---

## 📁 Project Structure

```
src/
├── components/
│   ├── firebase.js      # Firebase configuration
│   ├── login.js         # Login component
│   ├── register.js      # Registration component
│   ├── profile.js       # User profile component
│   └── signInWIthGoogle.js  # Google Sign-In button
├── App.js               # Main app with routing
├── App.css              # Styles
└── index.js             # Entry point
```

---

## 📚 Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)

---

## ✅ Quick Checklist

Before running the app, ensure:

- [ ] `npm install` completed successfully
- [ ] Firebase project created
- [ ] Web app registered in Firebase
- [ ] `firebaseConfig` updated in `src/components/firebase.js`
- [ ] Email/Password authentication enabled
- [ ] Google authentication enabled
- [ ] Firestore database created
- [ ] Security rules updated and published

---

**Happy Coding! 🎉**
