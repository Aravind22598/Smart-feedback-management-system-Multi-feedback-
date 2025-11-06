const express = require('express');
const router = express.Router();
const { FeedbackForm, FeedbackResponse } = require('../models');

// Create a new feedback form (admin)
router.post('/', async (req, res) => {
  try {
    const { title, description, fields } = req.body;
    const form = await FeedbackForm.create({ title, description, fields });
    res.json(form);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create form' });
  }
});

// Get all forms (for users)
router.get('/', async (req, res) => {
  try {
    const forms = await FeedbackForm.findAll({ order: [['id', 'DESC']] });
    res.json(forms);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch forms' });
  }
});

// Get one form
router.get('/:id', async (req, res) => {
  try {
    const form = await FeedbackForm.findByPk(req.params.id);
    if (!form) return res.status(404).json({ error: 'Not found' });
    res.json(form);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch form' });
  }
});

// Delete a form
router.delete('/:id', async (req, res) => {
  try {
    await FeedbackForm.destroy({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete' });
  }
});

module.exports = router;
