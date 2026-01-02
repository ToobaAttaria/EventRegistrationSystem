import React, { useState, useEffect } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";
import RegisterModal from "./RegisterModal";
import { db } from "../firebase"; // Firestore reference
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import Footer from "../components/footer.js";

const HeroSection = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [events, setEvents] = useState([]);

  // Fetch events from Firestore
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const eventsRef = collection(db, "events"); // your collection name
        const q = query(eventsRef, orderBy("date", "asc"));
        const snapshot = await getDocs(q);
        const eventsList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setEvents(eventsList);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

  const handleRoleSelect = (role) => {
    setShowModal(false);
    if (role === "student" || role === "teacher") {
      navigate(`/login/${role}`);
    } else if (role === "admin") {
      navigate("/admin-login");
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="custom-hero-section relative h-[70vh] md:h-[80vh] flex items-center justify-center text-center text-gray-300 px-4">
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/90 backdrop-blur-sm"></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold mb-6 leading-tight">
            Welcome to the Event Registration System
          </h1>

          <p className="mb-8 text-base sm:text-lg md:text-xl lg:text-2xl">
            Register easily as a <strong>Student</strong> or <strong>Teacher</strong>{" "}
            and access upcoming events!
          </p>

          <button
            onClick={() => setShowModal(true)}
            className="custom-blue-color text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-md hover:custom-blue-color transition"
          >
            Register Now
          </button>
        </div>

        {/* Modal */}
        {showModal && (
          <RegisterModal
            onClose={() => setShowModal(false)}
            onSelect={handleRoleSelect}
          />
        )}
      </section>

      {/* Upcoming Events Section */}
      <section className="bg-gray-100 py-12 sm:py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12">
            Upcoming Events
          </h2>

          {events.length === 0 ? (
            <p className="text-center text-gray-500 text-sm sm:text-base">
              No upcoming events yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition"
                >
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">
                    {event.title}
                  </h3>
                  <p className="text-gray-700 text-sm sm:text-base mb-2">
                    {event.description}
                  </p>
                  <p className="mt-1 text-gray-400 text-xs sm:text-sm">
                    {event.date
                      ? event.date.seconds
                        ? // Firestore Timestamp
                          new Date(event.date.seconds * 1000).toLocaleDateString("en-PK", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })
                        : // Already a string or JS Date
                          new Date(event.date).toLocaleDateString("en-PK", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })
                      : "No date available"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HeroSection;
