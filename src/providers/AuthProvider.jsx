import axios from "axios";
import {
    createUserWithEmailAndPassword,
    deleteUser,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [authToken, setAuthToken] = useState(localStorage.getItem("authToken") || null);

    // Create user with email and password
    const createUser = async (email, password) => {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const token = await userCredential.user.getIdToken();
        localStorage.setItem("authToken", token);
        setAuthToken(token);
        return userCredential;
    };

    // Sign in with email and password
    const signIn = async (email, password) => {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const token = await userCredential.user.getIdToken();
        localStorage.setItem("authToken", token);
        setAuthToken(token);
        return userCredential;
    };

    // Google sign-in
    const googleProvider = new GoogleAuthProvider();
    const googleSignIn = async () => {
        const userCredential = await signInWithPopup(auth, googleProvider);
        const token = await userCredential.user.getIdToken();
        localStorage.setItem("authToken", token);
        setAuthToken(token);
        return userCredential;
    };

    // Update user profile
    const updateUser = (name, photo) => {
        return updateProfile(auth.currentUser, {
            displayName: name,
            photoURL: photo,
        });
    };

    // Remove user
    const removeUser = (user) => {
        return deleteUser(user);
    };

    // Log out
    const logOut = async () => {
        localStorage.removeItem("authToken");
        setAuthToken(null);
        return signOut(auth);
    };

    // Monitor auth state
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            console.log("🚀 ~ unsubscribe ~ currentUser:", currentUser);
            setUser(currentUser);
            if (currentUser) {
                const token = await currentUser.getIdToken();
                localStorage.setItem("authToken", token);
                setAuthToken(token);
                axios.get("http://localhost:5000", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }).catch((error) => {
                    console.error("Axios error:", error);
                });
            } else {
                localStorage.removeItem("authToken");
                setAuthToken(null);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const authInfo = {
        user,
        loading,
        authToken,
        createUser,
        signIn,
        setUser,
        logOut,
        googleSignIn,
        updateUser,
        removeUser,
    };

    return (
        <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
    );
};

export default AuthProvider;