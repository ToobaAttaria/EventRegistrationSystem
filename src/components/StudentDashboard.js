// import React, { useState, useEffect } from "react";
// import { db, auth } from "../firebase";
// import { collection, getDocs, addDoc } from "firebase/firestore";
// import { onAuthStateChanged } from "firebase/auth";
// import RegisterFormModal from "./RegisterFormModal";

// const StudentDashboard = () => {
//   const [events, setEvents] = useState([]);
//   const [studentId, setStudentId] = useState(null);
//   const [showRegister, setShowRegister] = useState(false);
//   const [selectedEventId, setSelectedEventId] = useState(null);

//   useEffect(() => {
//     onAuthStateChanged(auth, (user) => {
//       if (user) {
//         setStudentId(user.uid);
//         fetchEvents();
//       }
//     });
//   }, []);

//   const fetchEvents = async () => {
//     const snapshot = await getDocs(collection(db, "events"));
//     setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
//   };

//   const handleRegisterClick = (eventId) => {
//     setSelectedEventId(eventId);
//     setShowRegister(true);
//   };

//   const handleRegisterSubmit = async (studentData) => {
//     await addDoc(collection(db, "registrations"), {
//       eventId: selectedEventId,
//       studentId,
//       ...studentData,
//     });
//     alert("Registered successfully!");
//     setShowRegister(false);
//   };

//   return (
//     <div className="min-h-screen p-8 custom-blue-color text-white">
//       <h1 className="text-3xl font-bold mb-6">👨‍🎓 Student Dashboard</h1>

//       <div className="grid md:grid-cols-2 gap-6">
//         {events.map((event) => (
//           <div key={event.id} className="bg-white/20 backdrop-blur-md rounded-xl p-6 shadow-lg">
//             <h2 className="text-xl font-semibold">{event.title}</h2>
//             <p className="mt-1">{event.date}</p>
//             <p className="mt-2">{event.description}</p>
//             <button
//               onClick={() => handleRegisterClick(event.id)}
//               className="bg-blue-500 px-4 py-2 rounded mt-3 hover:bg-blue-600"
//             >
//               Register Now
//             </button>
//           </div>
//         ))}
//       </div>

//       {showRegister && (
//         <RegisterFormModal
//           onClose={() => setShowRegister(false)}
//           onSubmit={handleRegisterSubmit}
//         />
//       )}
//     </div>
//   );
// };

// export default StudentDashboard;
import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import RegisterFormModal from "./RegisterFormModal";

const StudentDashboard = () => {
  const [events, setEvents] = useState([]);
  const [studentId, setStudentId] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null);

  // ✅ Events ko hamesha fetch karo (login ke bina bhi)
  useEffect(() => {
    fetchEvents();

    // ✅ Optional: agar login hai to studentId set ho jaye
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setStudentId(user.uid);
      } else {
        setStudentId(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const fetchEvents = async () => {
    const snapshot = await getDocs(collection(db, "events"));
    setEvents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  const handleRegisterClick = (eventId) => {
    setSelectedEventId(eventId);
    setShowRegister(true);
  };

  const handleRegisterSubmit = async (studentData) => {
   

    await addDoc(collection(db, "registrations"), {
      eventId: selectedEventId,
      studentId,
      ...studentData,
    });
    alert("Registered successfully!");
    setShowRegister(false);
  };

  return (
    <div className="min-h-screen p-8 custom-blue-color text-white">
      <h1 className="text-3xl font-bold mb-6">👨‍🎓 Student Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white/20 backdrop-blur-md rounded-xl p-6 shadow-lg"
          >
            <h2 className="text-xl font-semibold">{event.title}</h2>
            <p className="mt-1">{event.date}</p>
            <p className="mt-2">{event.description}</p>
            <button
              onClick={() => handleRegisterClick(event.id)}
              className="bg-blue-500 px-4 py-2 rounded mt-3 hover:bg-blue-600"
            >
              Register Now
            </button>
          </div>
        ))}
      </div>

      {showRegister && (
        <RegisterFormModal
          onClose={() => setShowRegister(false)}
          onSubmit={handleRegisterSubmit}
        />
      )}
    </div>
  );
};

export default StudentDashboard;
