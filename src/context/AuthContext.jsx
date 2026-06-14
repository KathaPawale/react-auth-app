import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

const AuthContext = createContext(null);

const TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // Check if stored session is still valid
        const stored = localStorage.getItem("auth_user");
        if (stored) {
          const { expiresAt } = JSON.parse(stored);
          if (Date.now() > expiresAt) {
            localStorage.removeItem("auth_user");
            setUser(null);
            setLoading(false);
            return;
          }
        }
        // Save user to localStorage with TTL
        const userData = {
          name: firebaseUser.displayName,
          email: firebaseUser.email,
          uid: firebaseUser.uid,
          photo: firebaseUser.photoURL,
          expiresAt: Date.now() + TTL_MS,
        };
        localStorage.setItem("auth_user", JSON.stringify(userData));
        setUser(userData);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
