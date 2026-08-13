const Note = require("../models/Note");
const mongoose = require("mongoose");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /notes/create
const handleCreateNote = async (req, res) => {
  try {
    const { title, content, color } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Every note needs a title.",
      });
    }

    const note = await Note.create({
      title: title.trim(),
      content: content || "",
      color: color || "#ffffff",
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Note created successfully.",
      note,
    });
  } catch (error) {
    console.error("Create note error:", error.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong while saving your note. Please try again.",
    });
  }
};

// GET /notes
const handleGetNotes = async (req, res) => {
  try {
    // Only ever return notes that belong to the logged-in user.
    // Pinned notes float to the top, then most recently updated first.
    const notesList = await Note.find({ user: req.user._id }).sort({
      pinned: -1,
      updatedAt: -1,
    });

    res.status(200).json({
      success: true,
      count: notesList.length,
      notes: notesList,
    });
  } catch (error) {
    console.error("Fetch notes error:", error.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong while loading your notes.",
    });
  }
};

// GET /notes/:id
const handleGetSingleNote = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: "That note ID isn't valid." });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found." });
    }

    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You don't have permission to view this note.",
      });
    }

    res.status(200).json({ success: true, note });
  } catch (error) {
    console.error("Get single note error:", error.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong while loading this note.",
    });
  }
};

// PUT /notes/:id
const handleUpdateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, pinned, color } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: "That note ID isn't valid." });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found." });
    }

    // Ownership check: a user should never be able to edit someone else's note,
    // even if they guess a valid note ID.
    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You don't have permission to edit this note.",
      });
    }

    if (title !== undefined) note.title = title.trim();
    if (content !== undefined) note.content = content;
    if (pinned !== undefined) note.pinned = pinned;
    if (color !== undefined) note.color = color;

    const updatedNote = await note.save();

    res.status(200).json({
      success: true,
      message: "Your note was saved.",
      note: updatedNote,
    });
  } catch (error) {
    console.error("Update note error:", error.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong while saving your changes.",
    });
  }
};

// DELETE /notes/:id
const handleDeleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: "That note ID isn't valid." });
    }

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found." });
    }

    if (note.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You don't have permission to delete this note.",
      });
    }

    await note.deleteOne();

    res.status(200).json({
      success: true,
      message: "Note deleted.",
    });
  } catch (error) {
    console.error("Delete note error:", error.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong while deleting this note.",
    });
  }
};

module.exports = {
  handleCreateNote,
  handleGetNotes,
  handleGetSingleNote,
  handleUpdateNote,
  handleDeleteNote,
};
