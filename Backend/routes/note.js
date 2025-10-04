import express from "express"
import { addNote , getAllNotes , getSingleNote , updateNote, deleteNote } from '../controller/note.js';
const router = express.Router()
// Route to create a new note
router.post('/addNote', addNote);

// Route to get all notes for a specific user
router.get('/getAllNotes/:userId', getAllNotes);

// Route to get a specific note by ID for a specific user
router.get('/getSingleNote/:userId/:id', getSingleNote);

// Route to update a specific note by ID for a specific user
router.put('/updateNote/:userId/:id', updateNote);

// Route to delete a specific note by ID for a specific user
router.delete('/deleteNote/:userId/:id', deleteNote);

export default router
