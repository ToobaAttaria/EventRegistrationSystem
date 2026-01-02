import React from "react";
import aboutImage from "../images/img1.jpg"; // replace with your image path
import Footer from "../components/footer.js";
const About = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      

      {/* About Content */}
      <section className="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">
        {/* Image */}
        <div className="md:w-1/2">
          <img
            src={aboutImage}
            alt="About us"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>

        {/* Text Content */}
        <div className="md:w-1/2 text-gray-800">
          <h2 className="text-4xl font-bold mb-4">Who We Are</h2>
          <p className="mb-6 text-lg leading-relaxed">
            We are dedicated to providing an easy-to-use Event Registration System
            for students and teachers. Our mission is to simplify event management,
            making it accessible, organized, and efficient for everyone.
          </p>
          <p className="mb-6 text-lg leading-relaxed">
            Our platform allows users to register, track, and manage events seamlessly,
            while ensuring a smooth experience for organizers and participants alike.
          </p>

          <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-red-500 hover:to-red-600 text-gray-900 font-semibold px-6 py-3 rounded-xl shadow-lg transition transform hover:scale-105">
            Learn More
          </button>
        </div>
      </section>

      {/* Our Values / Features */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <h3 className="text-2xl font-semibold mb-4">Easy to Use</h3>
              <p>Our system is intuitive and user-friendly, making registration simple for everyone.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <h3 className="text-2xl font-semibold mb-4">Efficient</h3>
              <p>Save time and reduce errors by managing all your events digitally in one platform.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
              <h3 className="text-2xl font-semibold mb-4">Reliable</h3>
              <p>Our platform ensures accurate registrations and smooth communication between participants.</p>
            </div>
          </div>
        </div>
      </section>
      

      <Footer />
    </div>
  );
};

export default About;
