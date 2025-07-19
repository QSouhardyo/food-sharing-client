import { createContext, useEffect, useState } from "react";
import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [authToken, setAuthToken] = useState(localStorage.getItem("authToken") || null);

    // Create user with email and password
    const createUser = async (email, password) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            return userCredential; // Token will be handled in onAuthStateChanged
        } catch (error) {
            console.error("Create user error:", error.code, error.message);
            throw error;
        }
    };

    // Sign in with email and password
    const signIn = async (email, password) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            return userCredential; // Token will be handled in onAuthStateChanged
        } catch (error) {
            console.error("Sign in error:", error.code, error.message);
            throw error;
        }
    };

    // Google sign-in
    const googleProvider = new GoogleAuthProvider();
    const googleSignIn = async () => {
        try {
            const userCredential = await signInWithPopup(auth, googleProvider);
            return userCredential; // Token will be handled in onAuthStateChanged
        } catch (error) {
            console.error("Google sign-in error:", error.code, error.message);
            throw error;
        }
    };

    // Update user profile
    const updateUser = async (name, photo) => {
        try {
            await updateProfile(auth.currentUser, {
                displayName: name,
                photoURL: photo,
            });
            setUser({ ...auth.currentUser, displayName: name, photoURL: photo });
        } catch (error) {
            console.error("Update user error:", error.code, error.message);
            throw error;
        }
    };

    // Log out
    const logOut = async () => {
        try {
            localStorage.removeItem("authToken");
            setAuthToken(null);
            setUser(null);
            await signOut(auth);
        } catch (error) {
            console.error("Logout error:", error.code, error.message);
            throw error;
        }
    };

    // Monitor auth state with debounced token fetching
    useEffect(() => {
        let isMounted = true;
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!isMounted) return;

            try {
                if (currentUser) {
                    const token = await currentUser.getIdToken(true); // Force refresh token
                    localStorage.setItem("authToken", token);
                    setAuthToken(token);
                    setUser(currentUser);
                } else {
                    localStorage.removeItem("authToken");
                    setAuthToken(null);
                    setUser(null);
                }
            } catch (error) {
                console.error("Auth state change error:", error.code, error.message);
            } finally {
                setLoading(false);
            }
        });

        return () => {
            isMounted = false;
            unsubscribe();
        };
    }, []);

    const authInfo = {
        user,
        loading,
        authToken,
        createUser,
        signIn,
        googleSignIn,
        updateUser,
        logOut,
    };

    return (
        <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
    );
};

export default AuthProvider;