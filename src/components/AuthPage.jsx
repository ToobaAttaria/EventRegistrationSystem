import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";               // ✅ Imported instances
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"; 
import { doc, setDoc } from "firebase/firestore";
import "../App.css";

const AuthPage = () => {
    const { role } = useParams(); // "teacher" or "student"
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const provider = new GoogleAuthProvider(); // ✅ Only provider is needed

    // ✅ Google Login
    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            console.log("Firebase user:", user);

            // Firestore write
            await setDoc(
                doc(db, role === "student" ? "students" : "teachers", user.uid),
                {
                    name: user.displayName,
                    email: user.email,
                    role: role,
                    uid: user.uid
                }
            );

            // Redirect based on role
            if (role === "teacher") navigate("/teacher-dashboard");
            else navigate("/student-dashboard");

            console.log(`Google Login Success as ${role}: ${user.displayName}`);
        } catch (error) {
            console.error("Google Login Error:", error);
            alert("Login failed: " + error.message);
        }
    };

    // ✅ Sign up form
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email) {
            alert("Please fill in all fields.");
            return;
        }

        try {
            await setDoc(
                doc(db, role === "student" ? "students" : "teachers", email),
                { name, email, role }
            );

            if (role === "teacher") navigate("/teacher-dashboard");
            else navigate("/student-dashboard");

            console.log(`Signed up as ${role}: ${name} (${email})`);
        } catch (error) {
            console.error("Signup Error:", error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center custom-blue-color text-white px-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center">
                    {role === "student" ? "🎓 Student Registration" : "👨‍🏫 Teacher Registration"}
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="p-3 rounded-lg border border-gray-300 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="p-3 rounded-lg border border-gray-300 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg shadow-md font-semibold transition"
                    >
                        Sign Up
                    </button>
                </form>

                <div className="flex items-center my-6">
                    <hr className="flex-1 border-gray-400" />
                    <span className="px-3 text-sm">OR</span>
                    <hr className="flex-1 border-gray-400" />
                </div>

                <button
                    onClick={handleGoogleLogin}
                    className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg shadow-md transition"
                >
                    <img
                        src="https://www.svgrepo.com/show/355037/google.svg"
                        alt="Google"
                        className="w-6 h-6"
                    />
                    Continue with Google
                </button>
            </div>
        </div>
    );
};

export default AuthPage;
