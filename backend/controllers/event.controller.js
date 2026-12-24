import mongoose from 'mongoose';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

export const createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);
    return res.status(201).json({ message: 'Event created successfully', event });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Unable to create event', error: error.message });
  }
};

export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ eventDate: 1 });
    return res.status(200).json(events);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve events', error: error.message });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid event ID' });
    }

    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    await Registration.deleteMany({ eventId: event._id });

    return res.status(200).json({ message: 'Event deleted successfully', event });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to delete event', error: error.message });
  }
};
