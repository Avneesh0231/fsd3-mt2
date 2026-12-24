import React, { useCallback, useEffect, useState } from 'react';
import EventForm from '../components/EventForm.jsx';
import EventList from '../components/EventList.jsx';
import { createEvent, deleteEvent, getEvents } from '../services/event.service.js';

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshEvents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getEvents();
      setEvents(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refreshEvents(); }, [refreshEvents]);

  const handleCreate = async (event) => {
    await createEvent(event);
    await refreshEvents();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await deleteEvent(id);
      await refreshEvents();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <div className="page">
      <header className="page-header"><div><p className="eyebrow">Administration</p><h1>Manage events</h1><p>Create and manage campus events.</p></div></header>
      <div className="events-layout">
        <EventForm onCreate={handleCreate} />
        <section>
          <div className="section-heading"><h2>All events</h2><span>{events.length} total</span></div>
          <EventList events={events} loading={loading} error={error} onDelete={handleDelete} />
        </section>
      </div>
    </div>
  );
}

export default Events;
