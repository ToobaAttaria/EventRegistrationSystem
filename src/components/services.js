import React from "react";
 import Footer from "../components/footer.js";

const Services = () => {
  const servicesList = [
    {
      title: "Event Registration",
      description: "Easily register for upcoming events with a few clicks.",
      icon: "📝",
    },
    {
      title: "Dashboard Access",
      description: "Track and manage your events from your personalized dashboard.",
      icon: "📊",
    },
    {
      title: "Notifications",
      description: "Receive timely alerts for upcoming events and deadlines.",
      icon: "🔔",
    },
    {
      title: "Reports",
      description: "Generate reports for events you organized or participated in.",
      icon: "📈",
    },
    {
      title: "User Management",
      description: "Manage student and teacher registrations easily.",
      icon: "👥",
    },
    {
      title: "Secure System",
      description: "All your data is secure and safely stored in the cloud.",
      icon: "🔒",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
    

      {/* Services Grid */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {servicesList.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:scale-105 text-center"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-700">{service.description}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer/>
     
    </div>
  );
};

export default Services;
