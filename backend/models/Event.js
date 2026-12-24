import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Workshop', 'Seminar', 'Hackathon', 'Competition'],
    },
    venue: { type: String, required: true, trim: true },
    eventDate: { type: Date, required: true },
    maxParticipants: { type: Number, required: true },
  },
  { timestamps: true },
);

const Event = mongoose.model('Event', eventSchema);

export default Event;
