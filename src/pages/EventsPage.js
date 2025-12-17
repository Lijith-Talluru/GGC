import React from 'react';
import Events from '../components/Events';
import './EventsPage.css';

const EventsPage = () => {
  return (
    <div className="events-page">
      <div className="page-header">
        <div className="container">
          <h1>Events & Workshops</h1>
          <p>Join us for exciting events, workshops, and networking opportunities</p>
        </div>
      </div>
      <Events />
    </div>
  );
};

export default EventsPage;
