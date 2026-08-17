const Note = require('../models/Note');

// @desc    Get all notes (optionally filtered by search query & tag)
// @route   GET /api/notes?search=&tag=
// @access  Public
const getNotes = async (req, res, next) => {
  try {
    const { search, tag } = req.query;
    const filter = {};

    if (search) {
      const regex = new RegExp(search, 'i');
      filter.$or = [{ title: regex }, { content: regex }, { tag: regex }];
    }

    if (tag && tag !== 'all') {
      filter.tag = tag;
    }

    const notes = await Note.find(filter).sort({ pinned: -1, updatedAt: -1 });
    res.status(200).json({ success: true, count: notes.length, data: notes });
  } catch (err) {
    next(err);
  }
};

// @desc    Get a single note by id
// @route   GET /api/notes/:id
// @access  Public
const getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }
    res.status(200).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
};

// @desc    Create a new note
// @route   POST /api/notes
// @access  Public
const createNote = async (req, res, next) => {
  try {
    const { title, content, tag, pinned } = req.body;
    const note = await Note.create({ title, content, tag, pinned });
    res.status(201).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
};

// @desc    Update an existing note
// @route   PUT /api/notes/:id
// @access  Public
const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }
    res.status(200).json({ success: true, data: note });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Public
const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
