import React, { useState } from 'react';

const initialState = {
  title: '',
  description: '',
  category: 'Workshop',
  venue: '',
  eventDate: '',
  maxParticipants: '',
};

function EventForm({ onCreate }) {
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
      await onCreate({
        ...form,
        maxParticipants: Number(form.maxParticipants),
        eventDate: new Date(form.eventDate).toISOString(),
      });
      setForm(initialState);
      setMessage('Event added successfully.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="panel form-grid" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Create</p>
          <h2>Add new event</h2>
        </div>
      </div>
      <label>Title<input name="title" value={form.title} onChange={handleChange} required /></label>
      <label>Description<textarea name="description" value={form.description} onChange={handleChange} required /></label>
      <label>Category
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Workshop</option>
          <option>Seminar</option>
          <option>Hackathon</option>
          <option>Competition</option>
        </select>
      </label>
      <label>Venue<input name="venue" value={form.venue} onChange={handleChange} required /></label>
      <label>Date<input type="datetime-local" name="eventDate" value={form.eventDate} onChange={handleChange} required /></label>
      <label>Max participants<input type="number" min="1" name="maxParticipants" value={form.maxParticipants} onChange={handleChange} required /></label>
      {message && <p className={message.includes('successfully') ? 'success-message' : 'error-message'}>{message}</p>}
      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add event'}
      </button>
    </form>
  );
}

export default EventForm;
