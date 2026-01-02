import React, { useState } from "react";
import Footer from "./footer";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can handle form submission (Firebase, email, etc.)
    alert("Message sent!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="w-full">
      {/* Hero Section */}


      {/* Contact Form */}
      <section className="container mx-auto px-6 py-16 flex justify-center text-white">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-2xl bg-black text-white p-10 rounded-xl shadow-lg"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Get in Touch</h2>

          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your Name"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your Email"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your Message"
              rows={5}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full custom-light-grey  font-semibold px-6 py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </section>
      <Footer />
    </div>
  );
};

export default ContactUs;
