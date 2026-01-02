import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, addDoc, doc, updateDoc } from "firebase/firestore";

const EventForm = ({ teacherId, editEvent, onClose }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editEvent) {
      setTitle(editEvent.title);
      setDate(editEvent.date);
      setDescription(editEvent.description);
    } else {
      setTitle(""); setDate(""); setDescription("");
    }
  }, [editEvent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !date || !description) return alert("Fill all fields!");

    if (editEvent) {
      await updateDoc(doc(db, "events", editEvent.id), { title, date, description });
    } else {
      await addDoc(collection(db, "events"), { title, date, description, teacherId });
    }
    onClose();
  };

  return (
    <div className="bg-white/20 p-6 rounded-xl shadow-lg mb-6">
      <h2 className="text-2xl font-bold mb-4">{editEvent ? "Edit Event" : "Add Event"}</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input type="text" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} className="p-2 rounded text-black"/>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="p-2 rounded text-black"/>
        <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} className="p-2 rounded text-black"/>
        <button type="submit" className="bg-blue-600 p-2 rounded hover:bg-blue-700 mt-2">{editEvent ? "Update" : "Save"}</button>
      </form>
    </div>
  );
};

export default EventForm;
