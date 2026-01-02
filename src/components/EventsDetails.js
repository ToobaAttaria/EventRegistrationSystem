import React, { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const EventDetails = ({ event, onClose }) => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      const q = query(collection(db, "registrations"), where("eventId", "==", event.id));
      const snapshot = await getDocs(q);
      setStudents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchStudents();
  }, [event]);

  return (
    <>
      {/* Event Modal */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl w-full max-w-sm sm:max-w-md md:max-w-lg shadow-2xl text-white">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">{event.title}</h2>
          <p className="mb-2 text-sm sm:text-base">{event.date ? new Date(event.date.seconds * 1000).toLocaleDateString() : "No date available"}</p>
          <p className="mb-4 text-sm sm:text-base">{event.description}</p>

          <h3 className="font-semibold mb-3 text-lg">Registered Students:</h3>
          {students.length === 0 ? (
            <p className="text-gray-300 text-sm sm:text-base">No students registered yet</p>
          ) : (
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {students.map((s, idx) => (
                <li key={idx} className="flex justify-between items-center bg-white/10 p-2 sm:p-3 rounded-lg hover:bg-white/20 transition">
                  <span className="truncate text-sm sm:text-base">{s.name}</span>
                  <button
                    onClick={() => setSelectedStudent(s)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm transition"
                  >
                    View More
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button
            onClick={onClose}
            className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-xl transition text-sm sm:text-base"
          >
            Close
          </button>
        </div>
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl w-full max-w-xs sm:max-w-sm md:max-w-md shadow-2xl text-white">
            <h2 className="text-xl sm:text-2xl font-bold mb-2">{selectedStudent.name}</h2>
            <p className="text-sm sm:text-base"><strong>Email:</strong> {selectedStudent.email}</p>
            <p className="text-sm sm:text-base"><strong>Phone:</strong> {selectedStudent.phone}</p>

            <button
              onClick={() => setSelectedStudent(null)}
              className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-xl transition text-sm sm:text-base"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default EventDetails;
