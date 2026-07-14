import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  GithubAuthProvider, 
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  User as FirebaseUser
} from "firebase/auth";
import { 
  getFirestore,
  collection,
  query,
  where,
  getDocs,
  doc,
  setDoc,
  addDoc
} from "firebase/firestore";
import firebaseConfig from "../../firebase-applet-config.json";

// Detect if Firebase is using dummy/placeholder configuration (user declined Firebase setup)
export const isOfflineMode = 
  !firebaseConfig.apiKey || 
  firebaseConfig.apiKey.includes("remixed-") || 
  firebaseConfig.apiKey === "MY_FIREBASE_API_KEY";

// Initialize real Firebase safely
let app: any = null;
let auth: any = null;
let db: any = null;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (error) {
  console.warn("Failed to initialize Firebase. Falling back to Local Offline Mode.", error);
}

export { auth, db };

export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// Custom Types for User
export interface MockUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string | null;
}

// Global active auth listener list for offline mode
const authListeners: ((user: any | null) => void)[] = [];
let currentMockUser: MockUser | null = null;

// Load current mock session on startup
try {
  const savedUser = localStorage.getItem("mock_current_user");
  if (savedUser) {
    currentMockUser = JSON.parse(savedUser);
  }
} catch (e) {
  console.error("Failed to parse mock_current_user", e);
}

// Helper to notify all auth state listeners
const notifyAuthListeners = () => {
  authListeners.forEach(cb => cb(currentMockUser));
};

// --- AUTH WRAPPERS ---

export const onAuthStateChangedCustom = (callback: (user: any | null) => void) => {
  if (isOfflineMode) {
    authListeners.push(callback);
    // Call immediately with current state
    callback(currentMockUser);
    return () => {
      const idx = authListeners.indexOf(callback);
      if (idx > -1) authListeners.splice(idx, 1);
    };
  } else {
    return onAuthStateChanged(auth, callback);
  }
};

export const signInWithEmailAndPasswordCustom = async (email: string, password: string): Promise<any> => {
  if (isOfflineMode) {
    // Read mock users from localStorage
    const usersStr = localStorage.getItem("mock_users") || "{}";
    const users = JSON.parse(usersStr);
    const user = users[email.toLowerCase()];
    
    if (!user || user.password !== password) {
      throw new Error("auth/wrong-password");
    }
    
    currentMockUser = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL || null
    };
    
    localStorage.setItem("mock_current_user", JSON.stringify(currentMockUser));
    notifyAuthListeners();
    return { user: currentMockUser };
  } else {
    return signInWithEmailAndPassword(auth, email, password);
  }
};

export const createUserWithEmailAndPasswordCustom = async (email: string, password: string, displayName: string): Promise<any> => {
  if (isOfflineMode) {
    const usersStr = localStorage.getItem("mock_users") || "{}";
    const users = JSON.parse(usersStr);
    
    if (users[email.toLowerCase()]) {
      throw new Error("auth/email-already-in-use");
    }
    
    const uid = "mock-user-" + Math.random().toString(36).substr(2, 9);
    const newUser = {
      uid,
      email,
      displayName,
      password,
      photoURL: null
    };
    
    users[email.toLowerCase()] = newUser;
    localStorage.setItem("mock_users", JSON.stringify(users));
    
    currentMockUser = {
      uid,
      email,
      displayName,
      photoURL: null
    };
    
    localStorage.setItem("mock_current_user", JSON.stringify(currentMockUser));
    notifyAuthListeners();
    return { user: currentMockUser };
  } else {
    return createUserWithEmailAndPassword(auth, email, password);
  }
};

export const signInWithPopupCustom = async (provider: any): Promise<any> => {
  if (isOfflineMode) {
    // Generate a beautiful mock user for quick sandbox login
    const providerName = provider.providerId === "github.com" ? "GitHub" : "Google";
    const email = `sandbox_${providerName.toLowerCase()}@kpoproute.com`;
    const displayName = `Sandbox ${providerName} User ✦`;
    const uid = `sandbox-oauth-${providerName.toLowerCase()}-${Math.random().toString(36).substr(2, 6)}`;
    
    currentMockUser = {
      uid,
      email,
      displayName,
      photoURL: provider.providerId === "github.com" 
        ? "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150"
        : "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    };
    
    localStorage.setItem("mock_current_user", JSON.stringify(currentMockUser));
    notifyAuthListeners();
    return { user: currentMockUser };
  } else {
    return signInWithPopup(auth, provider);
  }
};

export const signOutCustom = async (): Promise<void> => {
  if (isOfflineMode) {
    currentMockUser = null;
    localStorage.removeItem("mock_current_user");
    notifyAuthListeners();
  } else {
    await signOut(auth);
  }
};

export const getCurrentUserCustom = (): MockUser | null => {
  if (isOfflineMode) {
    return currentMockUser;
  } else {
    return auth?.currentUser || null;
  }
};

// --- FIRESTORE WRAPPERS ---

export const getBookingsCustom = async (uid: string): Promise<any[]> => {
  if (isOfflineMode) {
    const bookingsStr = localStorage.getItem("mock_bookings") || "[]";
    const bookings = JSON.parse(bookingsStr);
    return bookings.filter((b: any) => b.userId === uid);
  } else {
    const bookingsRef = collection(db, "bookings");
    const qb = query(bookingsRef, where("userId", "==", uid));
    const bookingDocs = await getDocs(qb);
    const fetchedBookings: any[] = [];
    bookingDocs.forEach(d => {
      fetchedBookings.push({ id: d.id, ...d.data() });
    });
    return fetchedBookings;
  }
};

export const getScoresCustom = async (uid: string): Promise<any[]> => {
  if (isOfflineMode) {
    const scoresStr = localStorage.getItem("mock_scores") || "[]";
    const scores = JSON.parse(scoresStr);
    return scores.filter((s: any) => s.userId === uid);
  } else {
    const scoresRef = collection(db, "scores");
    const qs = query(scoresRef, where("userId", "==", uid));
    const scoreDocs = await getDocs(qs);
    const fetchedScores: any[] = [];
    scoreDocs.forEach(d => {
      fetchedScores.push({ id: d.id, ...d.data() });
    });
    return fetchedScores;
  }
};

export const addBookingCustom = async (data: any): Promise<any> => {
  if (isOfflineMode) {
    const bookingsStr = localStorage.getItem("mock_bookings") || "[]";
    const bookings = JSON.parse(bookingsStr);
    const newBooking = {
      id: "booking-" + Math.random().toString(36).substr(2, 9),
      ...data,
      timestamp: new Date().toISOString()
    };
    bookings.unshift(newBooking);
    localStorage.setItem("mock_bookings", JSON.stringify(bookings));
    return newBooking;
  } else {
    return addDoc(collection(db, "bookings"), data);
  }
};

export const addScoreCustom = async (data: any): Promise<any> => {
  if (isOfflineMode) {
    const scoresStr = localStorage.getItem("mock_scores") || "[]";
    const scores = JSON.parse(scoresStr);
    const newScore = {
      id: "score-" + Math.random().toString(36).substr(2, 9),
      ...data,
      timestamp: new Date().toISOString()
    };
    scores.unshift(newScore);
    localStorage.setItem("mock_scores", JSON.stringify(scores));
    return newScore;
  } else {
    return addDoc(collection(db, "scores"), data);
  }
};

export const setUserDocCustom = async (uid: string, data: any): Promise<void> => {
  if (isOfflineMode) {
    const usersStr = localStorage.getItem("mock_users") || "{}";
    const users = JSON.parse(usersStr);
    users[uid] = {
      ...(users[uid] || {}),
      ...data,
      uid
    };
    localStorage.setItem("mock_users", JSON.stringify(users));
  } else {
    await setDoc(doc(db, "users", uid), data, { merge: true });
  }
};

export default app;
