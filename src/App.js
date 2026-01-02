import './App.css';
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { auth, } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import Home from "./components/home";
import Header from "./components/header";
import AuthPage from "./components/AuthPage";
import TeacherDashboard from "./components/TeacherDashboard";
import StudentDashboard from "./components/StudentDashboard";
import About from "./components/about";
import Services from "./components/services";
import ContactUs from "./components/contact";


function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleLogout = () => {
    signOut(auth);
    setUser(null);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <Router>
      <Header user={user} handleLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} /> 
          <Route path="/services" element={<Services />} /> {/* Services page */}
          <Route path="/contact" element={<ContactUs />} /> 

        {/* <Route path="/auth/:role" element={<AuthPage />} /> */}

        {/* ✅ Allow dashboard rendering, check auth inside dashboard */}
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
      </Routes>
     
    </Router>
  );
}

export default App;
