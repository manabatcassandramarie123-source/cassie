# Firebase Integration Setup Guide

Your app is now ready for Firebase integration! Here's what has been set up:

## Files Created

1. **`src/config/firebase.ts`** - Firebase initialization and service exports
2. **`src/services/firebaseService.ts`** - Utility functions for common Firebase operations
3. **`.env.example`** - Environment variables template (best practice)

## Firebase Services Initialized

✅ **Authentication** - User login/registration
✅ **Firestore** - Cloud database for storing data
✅ **Storage** - File storage in the cloud

## How to Use Firebase in Your App

### 1. Authentication Example
```typescript
import { loginUser, registerUser, logoutUser } from '@/services/firebaseService';

// Register a new user
const user = await registerUser('user@example.com', 'password123');

// Login
const user = await loginUser('user@example.com', 'password123');

// Logout
await logoutUser();
```

### 2. Firestore Database Example
```typescript
import { addDocument, getDocuments, updateDocument, deleteDocument } from '@/services/firebaseService';

// Add a new item
const itemId = await addDocument('items', { name: 'Simoai', price: 100 });

// Get all items
const items = await getDocuments('items');

// Update an item
await updateDocument('items', itemId, { price: 120 });

// Delete an item
await deleteDocument('items', itemId);
```

### 3. Import Firebase Services in Your Components
```typescript
import { auth, db, storage } from '@/config/firebase';
```

## Security Rules

Before deploying, set up Firebase security rules in your Firebase Console:

### Firestore Rules (public for now - change before production)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;  // Change this for production!
    }
  }
}
```

## Next Steps

1. ✅ Firebase is installed and configured
2. 📦 Create Firestore collections for your data (Inventory, Orders, etc.)
3. 🔐 Set up proper security rules
4. 📝 Update components to use Firebase services

## Environment Variables (Optional but Recommended)

For production, use environment variables:

```typescript
// src/config/firebase.ts (with env variables)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
```

## Firebase Console

Visit your Firebase project: https://console.firebase.google.com/project/sigmaoil-d6e1b

## Support

For more info: https://firebase.google.com/docs
