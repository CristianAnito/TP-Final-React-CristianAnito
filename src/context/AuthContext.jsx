import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase/config";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }

  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        let rol = "user";
        let username = currentUser.displayName || "";
        try {
          const userDocRef = doc(db, "usuarios", currentUser.uid);
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            const data = userDocSnap.data();
            if (data.rol === "admin") {
              rol = "admin";
            }
            if (data.username) {
              username = data.username;
            }
          }
        } catch (error) {
          console.error("Error al consultar rol de usuario:", error);
        }

        setUser({
          uid: currentUser.uid,
          email: currentUser.email,
          username,
          rol,
        });
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signup = async (email, password, username = "") => {
    const cleanUsername = username.trim();
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    if (cleanUsername) {
      await updateProfile(credential.user, { displayName: cleanUsername });
    }

    await setDoc(doc(db, "usuarios", credential.user.uid), {
      username: cleanUsername,
      email,
      rol: "user",
    });

    setUser({
      uid: credential.user.uid,
      email: credential.user.email,
      username: cleanUsername,
      rol: "user",
    });

    return credential;
  };

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
