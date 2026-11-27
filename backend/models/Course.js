const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    courseId: {
      type: String,
      required: [true, 'Course ID is required'],
      trim: true,
      maxlength: 30,
    },
    name: { type: String, required: [true, 'Course name is required'], trim: true, maxlength: 150 },
  },
  { timestamps: true }
);

// Case-insensitive uniqueness ("cis 3339" and "CIS 3339" are the same course).
courseSchema.index({ courseId: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } });

module.exports = mongoose.model('Course', courseSchema);
