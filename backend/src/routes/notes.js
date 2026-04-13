const express = require('express');
const { getDB } = require('../database');

const router = express.Router();

// Get all notes
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const notes = await db.all('SELECT * FROM notes ORDER BY updatedAt DESC');
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
});

// Get single note
router.get('/:id', async (req, res) => {
  try {
    const db = getDB();
    const note = await db.get('SELECT * FROM notes WHERE id = ?', [req.params.id]);
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }
    res.json(note);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch note' });
  }
});

// Create note
router.post('/', async (req, res) => {
  try {
    const db = getDB();
    const { title, content } = req.body;
    
    const safeTitle = title || 'Untitled Note';
    const safeContent = content || '';
    
    const result = await db.run(
      'INSERT INTO notes (title, content) VALUES (?, ?)',
      [safeTitle, safeContent]
    );
    
    const newNote = await db.get('SELECT * FROM notes WHERE id = ?', [result.lastID]);
    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create note' });
  }
});

// Update note
router.put('/:id', async (req, res) => {
  try {
    const db = getDB();
    const { title, content } = req.body;
    
    if (title === undefined && content === undefined) {
      return res.status(400).json({ error: 'Nothing to update' });
    }
    
    // We update only the provided fields and set updatedAt to current time
    const note = await db.get('SELECT * FROM notes WHERE id = ?', [req.params.id]);
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }
    
    const newTitle = title !== undefined ? title : note.title;
    const newContent = content !== undefined ? content : note.content;
    
    await db.run(
      'UPDATE notes SET title = ?, content = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [newTitle, newContent, req.params.id]
    );
    
    const updatedNote = await db.get('SELECT * FROM notes WHERE id = ?', [req.params.id]);
    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update note' });
  }
});

// Delete note
router.delete('/:id', async (req, res) => {
  try {
    const db = getDB();
    const result = await db.run('DELETE FROM notes WHERE id = ?', [req.params.id]);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Note not found' });
    }
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete note' });
  }
});

module.exports = router;
