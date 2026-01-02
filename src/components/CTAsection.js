import React from "react";
import { useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-white py-20 text-center text-black">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Join thousands of students and teachers today!
        </h2>
        <p className="text-lg md:text-xl mb-8 text-gray-200">
          Sign up now and get access to all upcoming events. It's free and easy!
        </p>

        <button
          onClick={() => navigate("/login")}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold px-8 py-4 rounded-xl shadow-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-300"
        >
          Register Now
        </button>
      </div>
    </section>
  );
};

export default CTASection;
