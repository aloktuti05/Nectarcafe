const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json({ limit: '10kb' }));

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use('/api/', limiter);

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

// --- Schemas ---

const reservationSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true, maxlength: 100 },
  phone:      { type: String, required: true, trim: true },
  email:      { type: String, required: true, trim: true, lowercase: true },
  guests:     { type: String, required: true },
  date:       { type: String, required: true },
  time:       { type: String, required: true },
  status:     { type: String, enum: ['pending','confirmed','cancelled'], default: 'pending' },
  createdAt:  { type: Date, default: Date.now }
});

const contactSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  phone:     { type: String, trim: true },
  email:     { type: String, required: true, trim: true, lowercase: true },
  message:   { type: String, required: true, maxlength: 2000 },
  createdAt: { type: Date, default: Date.now }
});

const Reservation = mongoose.model('Reservation', reservationSchema);
const Contact     = mongoose.model('Contact', contactSchema);

// --- Routes ---

// POST /api/reservations
app.post('/api/reservations', async (req, res) => {
  try {
    const { name, phone, email, guests, date, time } = req.body;
    if (!name || !phone || !email || !guests || !date || !time) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    const reservation = await Reservation.create({ name, phone, email, guests, date, time });
    res.status(201).json({ success: true, message: 'Reservation confirmed!', id: reservation._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

// GET /api/reservations (admin)
app.get('/api/reservations', adminAuth, async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json({ count: reservations.length, data: reservations });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PATCH /api/reservations/:id/status (admin)
app.patch('/api/reservations/:id/status', adminAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id, { status }, { new: true }
    );
    if (!reservation) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true, data: reservation });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/contact
app.post('/api/contact', async (req, res) => {
  try {
    const { name, phone, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }
    await Contact.create({ name, phone, email, message });
    res.status(201).json({ success: true, message: 'Message received! We\'ll get back to you soon.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

// GET /api/contacts (admin)
app.get('/api/contacts', adminAuth, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ count: contacts.length, data: contacts });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', cafe: 'Nectar Cafe API' }));

// Admin auth middleware
function adminAuth(req, res, next) {
  const key = req.headers['x-admin-key'];
  if (key !== process.env.ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

app.listen(PORT, () => console.log(`Nectar Cafe API running on port ${PORT}`));
