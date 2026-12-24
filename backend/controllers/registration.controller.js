import mongoose from 'mongoose';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

export const registerStudent = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;
    const requiredFields = { studentName, rollNumber, email, department, eventId };
    const missingFields = Object.entries(requiredFields)
      .filter(([, value]) => value === undefined || value === null || String(value).trim() === '')
      .map(([field]) => field);

    if (missingFields.length > 0) {
      return res.status(400).json({
        message: `Missing required fields: ${missingFields.join(', ')}`,
      });
    }

    if (!mongoose.isValidObjectId(eventId)) {
      return res.status(400).json({ message: 'Invalid event ID' });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Selected event not found' });
    }

    const existingRegistration = await Registration.findOne({
      rollNumber: String(rollNumber).trim(),
      eventId,
    });
    if (existingRegistration) {
      return res.status(409).json({
        message: 'This student is already registered for the selected event',
      });
    }

    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });

    return res.status(201).json({
      message: 'Registration successful',
      registration,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'This student is already registered for the selected event',
      });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Unable to register student', error: error.message });
  }
};

export const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().populate('eventId');
    return res.status(200).json(registrations);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve registrations', error: error.message });
  }
};
