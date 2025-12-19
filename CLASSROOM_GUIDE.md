# 📚 React Firebase Authentication - Classroom Guide

A comprehensive guide explaining the project architecture and code for classroom teaching.

---

## 🎯 Learning Objectives

By the end of this lesson, students will understand:

1. How React components work together
2. Firebase Authentication (Email/Password & Google)
3. Firestore database operations (CRUD)
4. React Router for navigation
5. React Hooks (`useState`, `useEffect`)
6. Protected routes and user sessions

---

## 🏗 Project Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐        │
│   │   Login     │    │  Register   │    │   Profile   │        │
│   │  Component  │    │  Component  │    │  Component  │        │
│   └──────┬──────┘    └──────┬──────┘    └──────┬──────┘        │
│          │                  │                  │                │
│          └──────────────────┼──────────────────┘                │
│                             │                                   │
│                    ┌────────▼────────┐                          │
│                    │     App.js      │                          │
│                    │  (React Router) │                          │
│                    └────────┬────────┘                          │
│                             │                                   │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      FIREBASE SERVICES                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌─────────────────────┐      ┌─────────────────────┐         │
│   │   Authentication    │      │   Firestore DB      │         │
│   │  ─────────────────  │      │  ─────────────────  │         │
│   │  • Email/Password   │      │  • Users Collection │         │
│   │  • Google Sign-In   │      │  • User Documents   │         │
│   └─────────────────────┘      └─────────────────────┘         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📂 File Structure Explained

```
src/
├── index.js              # 🚀 Entry point - starts the app
├── App.js                # 🧭 Main component with routing
├── App.css               # 🎨 Styles
│
└── components/
    ├── firebase.js       # 🔥 Firebase configuration
    ├── login.js          # 🔐 Login form
    ├── register.js       # 📝 Registration form
    ├── profile.js        # 👤 User profile display
    └── signInWIthGoogle.js  # 🔵 Google sign-in button
```

---

## 📖 Code Walkthrough

---

### 1️⃣ Firebase Configuration (`firebase.js`)

**Purpose:** Connects your React app to Firebase services.

```javascript
// Import Firebase functions
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
```

**📝 Explanation:**
- `initializeApp` - Initializes Firebase with your project config
- `getAuth` - Gets the Authentication service
- `getFirestore` - Gets the Firestore database service

```javascript
// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",           // API key for your project
  authDomain: "xxx.firebaseapp.com", // Domain for authentication
  projectId: "your-project-id",      // Unique project identifier
  storageBucket: "xxx.appspot.com",  // Cloud storage bucket
  messagingSenderId: "123456789",    // For push notifications
  appId: "1:123:web:abc123"          // Unique app identifier
};
```

**📝 Explanation:**
- This object contains credentials from Firebase Console
- **Never commit real API keys to public repositories!**

```javascript
// Initialize and export Firebase services
const app = initializeApp(firebaseConfig);
export const auth = getAuth();      // For authentication
export const db = getFirestore(app); // For database
export default app;
```

**📝 Explanation:**
- `export` makes these available to other files
- Other components import `auth` and `db` to use Firebase

**🎓 Teaching Point:** This is the "bridge" between React and Firebase. Every other file imports from here.

---

### 2️⃣ Main App with Routing (`App.js`)

**Purpose:** Sets up navigation and determines which component to show.

```javascript
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
```

**📝 Explanation:**
- `Router` - Wraps the app to enable routing
- `Routes` - Container for all route definitions
- `Route` - Defines a single route (URL → Component)
- `Navigate` - Redirects to another route

```javascript
function App() {
  const [user, setUser] = useState();  // Store logged-in user
  
  useEffect(() => {
    auth.onAuthStateChanged((user) => {
      setUser(user);  // Update state when auth changes
    });
  });
```

**📝 Explanation:**
- `useState` - Creates a state variable to track the current user
- `useEffect` - Runs code when component mounts
- `onAuthStateChanged` - Firebase listener that fires when user logs in/out

**🔄 Flow Diagram:**

```
User logs in → Firebase Auth detects → onAuthStateChanged fires → setUser(user) → App re-renders
```

```javascript
  return (
    <Router>
      <Routes>
        {/* Home route - redirect to profile if logged in */}
        <Route
          path="/"
          element={user ? <Navigate to="/profile" /> : <Login />}
        />
        
        {/* Login page */}
        <Route path="/login" element={<Login />} />
        
        {/* Registration page */}
        <Route path="/register" element={<SignUp />} />
        
        {/* Profile page */}
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}
```

**📝 Explanation:**
- Each `<Route>` maps a URL path to a component
- `element={user ? <Navigate to="/profile" /> : <Login />}` - Conditional rendering
  - If user exists → redirect to profile
  - If no user → show login page

**🎓 Teaching Point:** This is called "Conditional Routing" or "Protected Routes"

---

### 3️⃣ Registration Component (`register.js`)

**Purpose:** Allows new users to create an account.

```javascript
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
```

**📝 Explanation:**
- `createUserWithEmailAndPassword` - Firebase function to create user
- `setDoc` - Creates/updates a document in Firestore
- `doc` - Creates a reference to a document

```javascript
function Register() {
  // Form state variables
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
```

**📝 Explanation:**
- Each form field has its own state variable
- When user types, state updates via `onChange`

```javascript
  const handleRegister = async (e) => {
    e.preventDefault();  // Prevent form from reloading page
    
    try {
      // Step 1: Create user in Firebase Auth
      await createUserWithEmailAndPassword(auth, email, password);
      
      // Step 2: Get the newly created user
      const user = auth.currentUser;
      
      // Step 3: Save additional info to Firestore
      if (user) {
        await setDoc(doc(db, "Users", user.uid), {
          email: user.email,
          firstName: fname,
          lastName: lname,
          photo: ""
        });
      }
      
      toast.success("User Registered Successfully!!");
      
    } catch (error) {
      toast.error(error.message);
    }
  };
```

**🔄 Registration Flow:**

```
┌─────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ User fills  │───▶│ Firebase Auth   │───▶│ Firestore saves │
│ form        │    │ creates account │    │ user details    │
└─────────────┘    └─────────────────┘    └─────────────────┘
```

**📝 Key Concepts:**
- `async/await` - Handles asynchronous operations
- `try/catch` - Error handling
- `doc(db, "Users", user.uid)` - Creates document with user's ID as the document ID

**🎓 Teaching Point:** We use BOTH Firebase Auth (for login) AND Firestore (for storing extra user data like name, photo)

---

### 4️⃣ Login Component (`login.js`)

**Purpose:** Authenticates existing users.

```javascript
import { signInWithEmailAndPassword } from "firebase/auth";
```

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    // Authenticate with Firebase
    await signInWithEmailAndPassword(auth, email, password);
    
    console.log("User logged in Successfully");
    
    // Redirect to profile page
    window.location.href = "/profile";
    
    toast.success("User logged in Successfully");
    
  } catch (error) {
    toast.error(error.message);
  }
};
```

**🔄 Login Flow:**

```
┌─────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ User enters │───▶│ Firebase Auth   │───▶│ Redirect to     │
│ credentials │    │ verifies user   │    │ /profile        │
└─────────────┘    └─────────────────┘    └─────────────────┘
```

**📝 Explanation:**
- `signInWithEmailAndPassword` - Verifies email/password with Firebase
- On success → redirect to profile
- On failure → show error message

---

### 5️⃣ Google Sign-In Component (`signInWIthGoogle.js`)

**Purpose:** Allows users to sign in with their Google account.

```javascript
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
```

**📝 Explanation:**
- `GoogleAuthProvider` - Sets up Google as the auth provider
- `signInWithPopup` - Opens a popup for Google login

```javascript
async function googleLogin() {
  const provider = new GoogleAuthProvider();
  
  try {
    // Open Google sign-in popup
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    
    if (user) {
      // Save Google user info to Firestore
      await setDoc(doc(db, "Users", user.uid), {
        email: user.email,
        firstName: user.displayName,  // From Google profile
        photo: user.photoURL,          // From Google profile
        lastName: "",
      });
      
      toast.success("User logged in Successfully");
      window.location.href = "/profile";
    }
  } catch (error) {
    toast.error(error.message);
  }
}
```

**🔄 Google Sign-In Flow:**

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│ User clicks  │───▶│ Google popup │───▶│ User selects │───▶│ Save to      │
│ Google button│    │ opens        │    │ account      │    │ Firestore    │
└──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘
```

**🎓 Teaching Point:** Google provides `displayName` and `photoURL` automatically - we save these to Firestore.

---

### 6️⃣ Profile Component (`profile.js`)

**Purpose:** Displays user information after login.

```javascript
import { doc, getDoc } from "firebase/firestore";
```

**📝 Explanation:**
- `getDoc` - Retrieves a single document from Firestore

```javascript
function Profile() {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserData = async () => {
    // Listen for auth state changes
    auth.onAuthStateChanged(async (user) => {
      
      if (user) {
        try {
          // Get user document from Firestore
          const docRef = doc(db, "Users", user.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            // Document found - use Firestore data
            setUserDetails(docSnap.data());
          } else {
            // No document - fallback to Auth data
            setUserDetails({
              email: user.email,
              firstName: user.displayName || user.email.split('@')[0],
              photo: user.photoURL || "",
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        // No user logged in - redirect to login
        window.location.href = "/login";
      }
      
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchUserData();
  }, []);
```

**🔄 Profile Loading Flow:**

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│ Component    │───▶│ Check if     │───▶│ Fetch from   │───▶│ Display      │
│ mounts       │    │ user exists  │    │ Firestore    │    │ user data    │
└──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘
                           │
                           ▼ (if no user)
                    ┌──────────────┐
                    │ Redirect to  │
                    │ /login       │
                    └──────────────┘
```

```javascript
  async function handleLogout() {
    try {
      await auth.signOut();  // Sign out from Firebase
      window.location.href = "/login";
    } catch (error) {
      console.error("Error logging out:", error.message);
    }
  }
```

**📝 Explanation:**
- `auth.signOut()` - Ends the user session
- Redirect to login page after logout

---

## 🔥 Firebase Data Flow

### Authentication Flow

```
┌────────────────────────────────────────────────────────────────┐
│                    FIREBASE AUTHENTICATION                      │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  ┌─────────┐                              ┌─────────────────┐  │
│  │ Register│──createUserWithEmailAndPassword──▶│ Auth creates │  │
│  └─────────┘                              │ user account   │  │
│                                           └─────────────────┘  │
│  ┌─────────┐                              ┌─────────────────┐  │
│  │  Login  │──signInWithEmailAndPassword──────▶│ Auth verifies │  │
│  └─────────┘                              │ credentials    │  │
│                                           └─────────────────┘  │
│  ┌─────────┐                              ┌─────────────────┐  │
│  │ Google  │──signInWithPopup─────────────────▶│ OAuth flow    │  │
│  └─────────┘                              └─────────────────┘  │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### Firestore Data Flow

```
┌────────────────────────────────────────────────────────────────┐
│                    FIRESTORE DATABASE                          │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  Collection: "Users"                                           │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                                                          │  │
│  │  Document ID: user.uid (e.g., "abc123xyz")               │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │  {                                                 │  │  │
│  │  │    "email": "john@example.com",                    │  │  │
│  │  │    "firstName": "John",                            │  │  │
│  │  │    "lastName": "Doe",                              │  │  │
│  │  │    "photo": "https://..."                          │  │  │
│  │  │  }                                                 │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                │
│  OPERATIONS:                                                   │
│  • setDoc() - Create or overwrite document                     │
│  • getDoc() - Read a single document                           │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

---

## 🧠 Key React Concepts Used

### 1. useState Hook

```javascript
const [email, setEmail] = useState("");
```

- Creates a state variable `email` with initial value `""`
- `setEmail` is the function to update it
- When state changes, component re-renders

### 2. useEffect Hook

```javascript
useEffect(() => {
  // This code runs when component mounts
  fetchUserData();
}, []);  // Empty array = run once on mount
```

- Runs side effects (API calls, subscriptions)
- Empty dependency array `[]` means run only once

### 3. Conditional Rendering

```javascript
{loading ? (
  <p>Loading...</p>
) : userDetails ? (
  <h3>Welcome {userDetails.firstName}</h3>
) : (
  <p>No user data</p>
)}
```

- Ternary operator for conditional display
- Shows different content based on state

### 4. Controlled Components

```javascript
<input
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

- Input value controlled by React state
- `onChange` updates state on every keystroke

---

## 🔐 Security Concepts

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /Users/{userId} {
      // Only allow users to read/write their OWN document
      allow read, write: if request.auth != null 
                         && request.auth.uid == userId;
    }
  }
}
```

**📝 Explanation:**
- `request.auth != null` - User must be logged in
- `request.auth.uid == userId` - User can only access their own document

---

## 🎓 Discussion Questions

1. **Why do we use both Firebase Auth AND Firestore?**
   - Auth handles login/logout, Firestore stores additional user data

2. **What happens if we don't use `async/await`?**
   - Code would continue before Firebase operation completes

3. **Why use `user.uid` as the document ID?**
   - Ensures each user has exactly one document
   - Makes it easy to find the user's data

4. **What's the difference between `setDoc` and `getDoc`?**
   - `setDoc` = write/create data
   - `getDoc` = read data

5. **Why do we need security rules?**
   - Without them, anyone could read/modify all data

---

## 💡 Common Mistakes to Avoid

| Mistake | Problem | Solution |
|---------|---------|----------|
| Forgetting `await` | Code continues before operation completes | Always `await` Firebase operations |
| Not handling errors | App crashes on failure | Use `try/catch` blocks |
| Wrong collection name | Data not found | Use exact name: `"Users"` (capital U) |
| Missing security rules | "Permission denied" error | Set up proper Firestore rules |
| Not checking if user exists | `null` errors | Always check `if (user)` first |

---

## 🏃‍♂️ Live Demo Steps

1. **Show the Registration Flow:**
   - Fill form → Check Firebase Auth → Check Firestore

2. **Show the Login Flow:**
   - Login → Check `onAuthStateChanged` in console

3. **Show the Profile Flow:**
   - Explain the loading state → Show Firestore data

4. **Show Google Sign-In:**
   - Click button → Google popup → Data saved

5. **Show Security Rules:**
   - Try accessing another user's data (should fail)

---

## 📝 Exercises for Students

### Exercise 1: Add a Phone Number Field
- Modify `register.js` to include a phone number
- Update Firestore document structure
- Display phone number in profile

### Exercise 2: Add Password Reset
- Implement "Forgot Password" using `sendPasswordResetEmail`
- Add a link on the login page

### Exercise 3: Add Profile Edit
- Create an edit mode in profile
- Use `updateDoc` to save changes

### Exercise 4: Add Delete Account
- Implement account deletion using `deleteUser`
- Delete the Firestore document too

---

## 📚 Additional Resources

- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [React Hooks Guide](https://react.dev/reference/react)
- [React Router Documentation](https://reactrouter.com/)

---

**End of Classroom Guide** 🎓
