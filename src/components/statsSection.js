import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const StatsSection = () => {
  const [counts, setCounts] = useState({
    totalEvents: 0,
    totalStudents: 0, // students registered in any event
  
    upcomingEvents: 0,
  });

  const [animatedCounts, setAnimatedCounts] = useState({
    totalEvents: 0,
    totalStudents: 0,
   
    upcomingEvents: 0,
  });

  const fetchStats = async () => {
    // Fetch all events
    const eventsSnapshot = await getDocs(collection(db, "events"));
    const allEvents = eventsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    
    // Total students registered in any event
    const registeredStudentIds = new Set();
    allEvents.forEach(event => {
      if (event.registeredStudents && event.registeredStudents.length > 0) {
        event.registeredStudents.forEach(sid => registeredStudentIds.add(sid));
      }
    });

    const totalStudents = registeredStudentIds.size;

    // Upcoming events (date >= today)
    const today = new Date();
    const upcomingEvents = allEvents.filter(e => {
      const eventDate = e.date?.seconds ? new Date(e.date.seconds * 1000) : null;
      return eventDate && eventDate >= today;
    }).length;

    setCounts({
      totalEvents: allEvents.length,
    
      totalStudents,
      upcomingEvents,
    });
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // Animate numbers
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedCounts(prev => {
        let done = true;
        const newCounts = { ...prev };
        Object.keys(prev).forEach(key => {
          if (prev[key] < counts[key]) {
            newCounts[key] += Math.ceil(counts[key] / 50);
            if (newCounts[key] > counts[key]) newCounts[key] = counts[key];
            done = false;
          }
        });
        if (done) clearInterval(interval);
        return newCounts;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [counts]);

  const statsData = [
    { label: "Total Events", value: animatedCounts.totalEvents, icon: "🎉" },
    { label: "Total Students Registered", value: animatedCounts.totalStudents, icon: "👨‍🎓" },
    { label: "Upcoming Events", value: animatedCounts.upcomingEvents, icon: "📅" },
  ];

  return (
    <section className="bg-black text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12">Platform Statistics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((stat, idx) => (
            <div
              key={idx}
              className="custom-grey-color rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <div className="text-5xl mb-4">{stat.icon}</div>
              <p className="text-5xl font-bold mb-2">{stat.value}</p>
              <p className="text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
