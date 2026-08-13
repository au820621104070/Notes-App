const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  handleCreateNote,
  handleGetNotes,
  handleGetSingleNote,
  handleUpdateNote,
  handleDeleteNote,
} = require("../controllers/noteController");

// Every note route requires a logged-in user.
router.use(protect);

router.post("/create", handleCreateNote);
router.get("/", handleGetNotes);
router.get("/:id", handleGetSingleNote);
router.put("/:id", handleUpdateNote);
router.delete("/:id", handleDeleteNote);

module.exports = router;
