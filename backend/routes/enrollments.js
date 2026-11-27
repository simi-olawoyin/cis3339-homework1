const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const HttpError = require('../httpError');

const router = express.Router();

router.get('/', async (req, res) => {
  const enrollments = await Enrollment.find().populate('student course').sort({ createdAt: -1 });
  res.json(enrollments);
});

// POST /api/enrollments { studentId: <student _id>, courseId: <course _id> }
router.post('/', async (req, res) => {
  const { studentId, courseId } = req.body || {};
  if (!studentId || !courseId) throw new HttpError(400, 'Select both a student and a course');
  if (!mongoose.isValidObjectId(studentId) || !mongoose.isValidObjectId(courseId)) {
    throw new HttpError(400, 'Invalid student or course id');
  }

  const [student, course] = await Promise.all([Student.findById(studentId), Course.findById(courseId)]);
  if (!student) throw new HttpError(404, 'Student not found');
  if (!course) throw new HttpError(404, 'Course not found');

  const enrollment = await Enrollment.create({ student: student._id, course: course._id });
  res.status(201).json({ _id: enrollment._id, student, course });
});

router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Invalid id');
  const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
  if (!enrollment) throw new HttpError(404, 'Enrollment not found');
  res.json({ message: 'Enrollment removed' });
});

module.exports = router;
