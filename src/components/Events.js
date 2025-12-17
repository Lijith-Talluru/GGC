import React from 'react';
import './Events.css';

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Google Cloud Workshop",
      date: "November 15, 2024",
      time: "2:00 PM - 5:00 PM",
      location: "Tech Hub Auditorium",
      description: "Hands-on workshop covering Google Cloud Platform fundamentals and best practices.",
      type: "Workshop"
    },
    {
      id: 2,
      title: "AI/ML Symposium",
      date: "December 3, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "Innovation Center",
      description: "Explore the latest in artificial intelligence and machine learning with Google experts.",
      type: "Symposium"
    },
    {
      id: 3,
      title: "Android Development Bootcamp",
      date: "December 20, 2024",
      time: "9:00 AM - 6:00 PM",
      location: "Computer Lab 101",
      description: "Intensive bootcamp on Android app development using modern tools and frameworks.",
      type: "Bootcamp"
    }
  ];

  return (
    <section id="events" className="events">
      <div className="container">
        <h2>Upcoming Events</h2>
        <p className="events-intro">
          Join us for exciting events, workshops, and networking opportunities
        </p>
        
        <div className="events-grid">
          {events.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-type">{event.type}</div>
              <h3>{event.title}</h3>
              <div className="event-details">
                <div className="event-date">
                  <span className="icon">📅</span>
                  {event.date}
                </div>
                <div className="event-time">
                  <span className="icon">🕒</span>
                  {event.time}
                </div>
                <div className="event-location">
                  <span className="icon">📍</span>
                  {event.location}
                </div>
              </div>
              <p className="event-description">{event.description}</p>
              <button className="register-btn">Register Now</button>
            </div>
          ))}
        </div>
        
        <div className="events-cta">
          <h3>Don't miss out!</h3>
          <p>Subscribe to our newsletter to stay updated on all upcoming events</p>
          <button className="subscribe-btn">Subscribe</button>
        </div>
      </div>
    </section>
  );
};

export default Events;
