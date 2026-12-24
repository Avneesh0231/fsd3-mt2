import React from 'react';

function formatDate(value) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

function EventList({ events, loading, error, onDelete }) {
  if (loading) return <div className="panel status-card">Loading events...</div>;
  if (error) return <div className="panel error-message">Unable to load events: {error}</div>;
  if (!events.length) return <div className="panel empty-state">No events have been added yet.</div>;

  return (
    <div className="event-list">
      {events.map((event) => (
        <article className="event-card" key={event._id}>
          <div className="event-card-top">
            <span className="category-pill">{event.category}</span>
            <button className="delete-button" type="button" onClick={() => onDelete(event._id)}>Delete</button>
          </div>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <dl>
            <div><dt>Venue</dt><dd>{event.venue}</dd></div>
            <div><dt>Date</dt><dd>{formatDate(event.eventDate)}</dd></div>
            <div><dt>Capacity</dt><dd>{event.maxParticipants}</dd></div>
          </dl>
        </article>
      ))}
    </div>
  );
}

export default EventList;
