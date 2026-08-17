const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true,
    },
    tag: {
      type: String,
      trim: true,
      default: 'general',
    },
    pinned: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Text index enables efficient server-side search on title + content
noteSchema.index({ title: 'text', content: 'text', tag: 'text' });

module.exports = mongoose.model('Note', noteSchema);
