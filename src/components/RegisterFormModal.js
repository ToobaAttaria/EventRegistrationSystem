import React, { useState } from "react";

const RegisterFormModal = ({ onClose, onSubmit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !phone) return alert("Fill all fields!");
    onSubmit({ name, email, phone });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white/20 backdrop-blur-lg p-6 rounded-3xl max-w-md w-full text-white">
        <h2 className="text-2xl font-bold mb-4 text-center">Register for Event</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-3 mb-3 w-full rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-white/50"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 mb-3 w-full rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-white/50"
        />
        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="p-3 mb-4 w-full rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-white/50"
        />

        <div className="flex justify-between">
          <button
            onClick={handleSubmit}
            className="bg-blue-500 px-6 py-2 rounded-xl font-semibold hover:bg-blue-600"
          >
            Register
          </button>
          <button
            onClick={onClose}
            className="bg-red-500 px-6 py-2 rounded-xl font-semibold hover:bg-red-600"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterFormModal;
