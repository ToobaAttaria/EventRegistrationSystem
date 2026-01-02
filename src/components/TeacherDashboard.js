import React, { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import EventForm from "./EventForm";
import EventDetails from "./EventsDetails";

const TeacherDashboard = () => {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editEvent, setEditEvent] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // 🔥 Direct fetch without login
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const querySnapshot = await getDocs(collection(db, "events"));
    const allEvents = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setEvents(allEvents);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    await deleteDoc(doc(db, "events", id));
    fetchEvents();
  };

  return (
    <div className="min-h-screen p-8 bg-black text-white">
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
        👨‍🏫 Teacher Dashboard
      </h1>

      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setShowForm(true)}
          className="bg-white text-blue-900 px-6 py-2 rounded-lg shadow hover:bg-gray-200 transition"
        >
          ➕ Add Event
        </button>
      </div>

      {showForm && (
        <EventForm
          editEvent={editEvent}
          onClose={() => {
            setShowForm(false);
            setEditEvent(null);
            fetchEvents();
          }}
        />
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white/20 backdrop-blur-md rounded-xl p-6 shadow-lg"
          >
            <h2 className="text-xl font-semibold">{event.title}</h2>
            <p className="mt-1">{event.date}</p>
            <div className="mt-4 flex gap-2">
              <button
                className="custom-grey-color px-4 py-2 rounded hover:bg-gray-700 text-white"
                onClick={() => setSelectedEvent(event)}
              >
                Details
              </button>
              <button
                className="custom-grey-color px-4 py-2 rounded hover:bg-gray-600 text-white"
                onClick={() => {
                  setEditEvent(event);
                  setShowForm(true);
                }}
              >
                Edit
              </button>
              <button
                className="custom-grey-color px-4 py-2 rounded hover:bg-gray-800 text-white"
                onClick={() => handleDelete(event.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedEvent && (
        <EventDetails event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  );
};

export default TeacherDashboard;
