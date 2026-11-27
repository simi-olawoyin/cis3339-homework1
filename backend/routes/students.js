const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');
const Enrollment = require('../models/Enrollment');
const HttpError = require('../httpError');

const router = express.Router();

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function assertId(id) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'Invalid id');
}

// GET /api/students?search=jo  -> all students, or name/ID matches (case-insensitive)
router.get('/', async (req, res) => {
  const search = String(req.query.search || '').trim();
  const filter = {};
  if (search) {
    const rx = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ name: rx }, { studentId: rx }];
  }
  const students = await Student.find(filter).sort({ name: 1 }).collation({ locale: 'en' });
  res.json(students);
});

router.get('/:id', async (req, res) => {
  assertId(req.params.id);
  const student = await Student.findById(req.params.id);
  if (!student) throw new HttpError(404, 'Student not found');
  res.json(student);
});

router.post('/', async (req, res) => {
  const { name, studentId, phone, zip } = req.body || {};
  const student = await Student.create({ name, studentId: studentId == null ? studentId : String(studentId), phone, zip });
  res.status(201).json(student);
});

// Deleting a student also removes that student's enrollments.
router.delete('/:id', async (req, res) => {
  assertId(req.params.id);
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) throw new HttpError(404, 'Student not found');
  const { deletedCount } = await Enrollment.deleteMany({ student: student._id });
  res.json({ message: 'Student deleted', student, enrollmentsRemoved: deletedCount });
});

module.exports = router;
