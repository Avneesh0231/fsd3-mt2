import React, { useState } from 'react';

const initialState = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  eventId: '',
};

function RegistrationForm({ events, onCreate }) {
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');
    try {
      await onCreate(form);
      setForm(initialState);
      setMessage('Registration successful.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="panel form-grid registration-form" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div><p className="eyebrow">Register</p><h2>Student registration</h2></div>
      </div>
      <label>Student name<input name="studentName" value={form.studentName} onChange={handleChange} required /></label>
      <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={handleChange} required /></label>
      <label>Email<input type="email" name="email" value={form.email} onChange={handleChange} required /></label>
      <label>Department<input name="department" value={form.department} onChange={handleChange} required /></label>
      <label>Event
        <select name="eventId" value={form.eventId} onChange={handleChange} required>
          <option value="">Select an event</option>
          {events.map((event) => <option key={event._id} value={event._id}>{event.title}</option>)}
        </select>
      </label>
      {events.length === 0 && <p className="empty-inline">No events are available for registration.</p>}
      {message && <p className={message.includes('successful') ? 'success-message' : 'error-message'}>{message}</p>}
      <button className="primary-button" type="submit" disabled={submitting || events.length === 0}>
        {submitting ? 'Submitting...' : 'Submit registration'}
      </button>
    </form>
  );
}

export default RegistrationForm;
