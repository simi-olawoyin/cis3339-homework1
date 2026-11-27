const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const mongoose = require('mongoose');

const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const HttpError = require('./httpError');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cis3339_homework1';
const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.join(__dirname, '..', 'frontend', 'dist');

const app = express();
app.use(cors());
app.use(express.json());

// ---- API ----------------------------------------------------------------
const api = express.Router();

// Fail fast with a clear JSON error if MongoDB is unavailable.
api.use((req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return next(new HttpError(503, 'Database is unavailable. Is MongoDB running?'));
  }
  next();
});
api.use('/students', require('./routes/students'));
api.use('/courses', require('./routes/courses'));
api.use('/enrollments', require('./routes/enrollments'));
api.use((req, res, next) => next(new HttpError(404, 'API route not found')));
app.use('/api', api);

// ---- Built Vue app --------------------------------------------------------
app.use(express.static(DIST_DIR));
// History-mode fallback so refreshing /courses etc. returns the SPA, not a 404.
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  const indexFile = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexFile)) {
    return res
      .status(404)
      .send('Frontend build not found. Run "npm run build" and restart the server.');
  }
  res.sendFile(indexFile);
});

// ---- Error handling -------------------------------------------------------
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });

  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Malformed JSON body' });

  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v.message]));
    return res.status(400).json({ error: Object.values(errors)[0], errors });
  }
  if (err instanceof mongoose.Error.CastError) return res.status(400).json({ error: 'Invalid value supplied' });

  if (err && err.code === 11000) {
    const field = Object.keys(err.keyPattern || err.keyValue || {})[0];
    const messages = {
      studentId: 'A student with that ID already exists',
      courseId: 'A course with that ID already exists',
      student: 'That student is already enrolled in this course',
      course: 'That student is already enrolled in this course',
    };
    return res.status(409).json({ error: messages[field] || 'Duplicate record' });
  }

  console.error('Unexpected error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ---- Startup --------------------------------------------------------------
async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    // Creates the collections and indexes automatically (works on an empty/nonexistent DB).
    await Promise.all([Student.init(), Course.init(), Enrollment.init()]);
    console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
  } catch (error) {
    console.error('Could not connect to MongoDB. Make sure MongoDB Community Edition is running.');
    console.error(error.message);
    process.exit(1);
  }

  app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
}

start();
