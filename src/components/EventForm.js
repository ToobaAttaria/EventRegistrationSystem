import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, addDoc, doc, updateDoc } from "firebase/firestore";

const EventForm = ({ editEvent, onClose }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editEvent) {
      setTitle(editEvent.title);
      setDate(editEvent.date);
      setDescription(editEvent.description);
    } else {
      setTitle("");
      setDate("");
      setDescription("");
    }
  }, [editEvent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !date || !description) {
      alert("Fill all fields!");
      return;
    }

    try {
      if (editEvent) {
        // Update existing event
        await updateDoc(doc(db, "events", editEvent.id), {
          title,
          date,
          description,
        });
      } else {
        // Add new event (without teacherId)
        await addDoc(collection(db, "events"), {
          title,
          date,
          description,
        });
      }
      onClose();
    } catch (err) {
      console.error("Error saving event:", err);
      alert("Failed to save event");
    }
  };

  return (
    <div className="max-w-lg w-full sm:max-w-md mx-auto p-6 mb-6 sm:p-8 rounded-3xl
                    bg-white/20 backdrop-blur-lg border border-white/30 
                    shadow-xl text-white mt-10 sm:mt-16">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
        {editEvent ? "✏️ Edit Event" : "➕ Add Event"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 rounded-xl text-black placeholder-gray-700 
                     focus:outline-none focus:ring-2 focus:ring-white/50 shadow-inner"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-3 rounded-xl text-black placeholder-gray-700 
                     focus:outline-none focus:ring-2 focus:ring-white/50 shadow-inner"
        />

        <textarea
          placeholder="Event Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 rounded-xl text-black placeholder-gray-700 
                     focus:outline-none focus:ring-2 focus:ring-white/50 shadow-inner resize-none h-32 sm:h-36"
        />

        <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-4">
          <button
            type="submit"
            className="w-full sm:w-auto bg-white/30 text-white backdrop-blur-sm px-6 py-3 font-semibold rounded-2xl shadow-lg 
                       hover:bg-white/50 transition transform hover:-translate-y-1"
          >
            {editEvent ? "Update Event" : "Save Event"}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto bg-red-500/40 text-white backdrop-blur-sm px-6 py-3 font-semibold rounded-2xl shadow-lg 
                       hover:bg-red-500/60 transition transform hover:-translate-y-1"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventForm;
