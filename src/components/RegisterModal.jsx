import React, { useState } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";
import { User, GraduationCap, X } from "lucide-react"; // icons

const RegisterModal = ({ onClose }) => {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  // Jab role select ho, turant navigate
  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);

    if (selectedRole === "student") navigate("/student-dashboard");
    else if (selectedRole === "teacher") navigate("/teacher-dashboard");

    onClose(); // modal close
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
      <div className="bg-black rounded-2xl shadow-2xl p-10 w-[90%] max-w-lg text-white animate-fadeIn scale-95">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-extrabold tracking-wide">Register As</h2>
          <button
            onClick={onClose}
            className="text-red-400 hover:text-red-600 transition text-3xl font-bold"
          >
            <X />
          </button>
        </div>

        {/* Role Selection */}
        <div className="flex flex-col gap-4">
          <label
            onClick={() => handleRoleSelect("student")}
            className={`flex items-center gap-3 p-5 rounded-xl cursor-pointer border transition ${
              role === "student"
                ? "bg-white/20 border-white shadow-md"
                : "bg-white/10 border-gray-400/40 hover:bg-white/15"
            }`}
          >
            <GraduationCap className="w-6 h-6" />
            <span className="font-medium text-lg">Student</span>
          </label>

          <label
            onClick={() => handleRoleSelect("teacher")}
            className={`flex items-center gap-3 p-5 rounded-xl cursor-pointer border transition ${
              role === "teacher"
                ? "bg-white/20 border-white shadow-md"
                : "bg-white/10 border-gray-400/40 hover:bg-white/15"
            }`}
          >
            <User className="w-6 h-6" />
            <span className="font-medium text-lg">Teacher</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
