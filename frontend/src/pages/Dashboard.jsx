import React, { useEffect, useState } from 'react';
import { getEvents } from '../services/event.service.js';
import { getRegistrations } from '../services/registration.service.js';

function Dashboard({ onNavigate }) {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getEvents(), getRegistrations()])
      .then(([eventData, registrationData]) => {
        setEvents(Array.isArray(eventData) ? eventData : []);
        setRegistrations(Array.isArray(registrationData) ? registrationData : []);
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  const recentEvents = [...events]
    .sort((a, b) => new Date(b.createdAt || b.eventDate) - new Date(a.createdAt || a.eventDate))
    .slice(0, 5);

  if (loading) return <div className="status-card panel">Loading dashboard...</div>;

  return (
    <div className="page">
      <header className="page-header">
        <div><p className="eyebrow">Overview</p><h1>Campus dashboard</h1><p>Monitor campus events and student participation.</p></div>
      </header>
      {error && <div className="error-message panel">Unable to load dashboard: {error}</div>}
      <section className="stats-grid">
        <article className="stat-card violet"><span>Total events</span><strong>{events.length}</strong></article>
        <article className="stat-card cyan"><span>Total registrations</span><strong>{registrations.length}</strong></article>
        <article className="stat-card blue"><span>Active categories</span><strong>{new Set(events.map((event) => event.category)).size}</strong></article>
      </section>
      <section className="panel recent-panel">
        <div className="panel-heading">
          <div><p className="eyebrow">Latest</p><h2>Recent events</h2></div>
          <button className="text-button" type="button" onClick={() => onNavigate('events')}>View all</button>
        </div>
        {recentEvents.length ? (
          <div className="recent-list">
            {recentEvents.map((event) => (
              <div className="recent-row" key={event._id}>
                <div className="date-chip">{new Date(event.eventDate).toLocaleDateString('en', { day: '2-digit', month: 'short' })}</div>
                <div><strong>{event.title}</strong><span>{event.category} · {event.venue}</span></div>
              </div>
            ))}
          </div>
        ) : <div className="empty-state">No recent events.</div>}
      </section>
    </div>
  );
}

export default Dashboard;
