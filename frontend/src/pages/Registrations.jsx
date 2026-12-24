import React, { useCallback, useEffect, useState } from 'react';
import RegistrationForm from '../components/RegistrationForm.jsx';
import { getEvents } from '../services/event.service.js';
import { createRegistration, getRegistrations } from '../services/registration.service.js';

function Registrations() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [eventData, registrationData] = await Promise.all([getEvents(), getRegistrations()]);
      setEvents(Array.isArray(eventData) ? eventData : []);
      setRegistrations(Array.isArray(registrationData) ? registrationData : []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refreshData(); }, [refreshData]);

  const handleCreate = async (registration) => {
    await createRegistration(registration);
    await refreshData();
  };

  return (
    <div className="page">
      <header className="page-header"><div><p className="eyebrow">Participation</p><h1>Registrations</h1><p>Register students and review participation.</p></div></header>
      <div className="registrations-layout">
        <RegistrationForm events={events} onCreate={handleCreate} />
        <section className="panel table-panel">
          <div className="panel-heading"><div><p className="eyebrow">Directory</p><h2>Registered students</h2></div><span className="count-badge">{registrations.length}</span></div>
          {loading && <div className="status-card">Loading registrations...</div>}
          {!loading && error && <div className="error-message">Unable to load registrations: {error}</div>}
          {!loading && !error && registrations.length === 0 && <div className="empty-state">No registrations yet.</div>}
          {!loading && !error && registrations.length > 0 && (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Student</th><th>Roll no.</th><th>Department</th><th>Event</th><th>Venue</th></tr></thead>
                <tbody>
                  {registrations.map((registration) => (
                    <tr key={registration._id}>
                      <td><strong>{registration.studentName}</strong><span>{registration.email}</span></td>
                      <td>{registration.rollNumber}</td>
                      <td>{registration.department}</td>
                      <td>{registration.eventId?.title || 'Event unavailable'}</td>
                      <td>{registration.eventId?.venue || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Registrations;
