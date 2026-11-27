const express = require('express');
const mongoose = require('mongoose');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const HttpError = require('../httpError');

const router = express.Router();

function assertId(id) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'Invalid id');
}

router.get('/', async (req, res) => {
  const courses = await Course.find().sort({ courseId: 1 }).collation({ locale: 'en', numericOrdering: true });
  res.json(courses);
});

// GET /api/courses/:id/students -> students enrolled in the course
router.get('/:id/students', async (req, res) => {
  assertId(req.params.id);
  const course = await Course.findById(req.params.id);
  if (!course) throw new HttpError(404, 'Course not found');
  const enrollments = await Enrollment.find({ course: course._id }).populate('student');
  const students = enrollments
    .filter((e) => e.student)
    .map((e) => ({ enrollmentId: e._id, enrolledAt: e.createdAt, ...e.student.toObject() }))
    .sort((a, b) => a.name.localeCompare(b.name));
  res.json({ course, students });
});

router.post('/', async (req, res) => {
  const { courseId, name } = req.body || {};
  const course = await Course.create({ courseId, name });
  res.status(201).json(course);
});

// Deleting a course also removes that course's enrollments.
router.delete('/:id', async (req, res) => {
  assertId(req.params.id);
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) throw new HttpError(404, 'Course not found');
  const { deletedCount } = await Enrollment.deleteMany({ course: course._id });
  res.json({ message: 'Course deleted', course, enrollmentsRemoved: deletedCount });
});

module.exports = router;
