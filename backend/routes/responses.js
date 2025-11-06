const express = require('express');
const router = express.Router();
const { FeedbackResponse, FeedbackForm } = require('../models');

// Post a response for a form
router.post('/:formId', async (req, res) => {
  try {
    const { formId } = req.params;
    const { answers } = req.body;
    const resp = await FeedbackResponse.create({ formId, answers });
    res.json(resp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save response' });
  }
});

// Get all responses for a form
router.get('/:formId', async (req, res) => {
  try {
    const responses = await FeedbackResponse.findAll({ where: { formId: req.params.formId } });
    res.json(responses);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch' });
  }
});

// Analytics endpoint: aggregate simple counts for each field
router.get('/analytics/:formId', async (req, res) => {
  try {
    const form = await FeedbackForm.findByPk(req.params.formId);
    if (!form) return res.status(404).json({ error: 'Form not found' });

    const responses = await FeedbackResponse.findAll({ where: { formId: req.params.formId } });
    const fields = form.fields;
    const agg = {};
    fields.forEach(f => {
      agg[f.id] = { label: f.label, type: f.type, counts: {} };
    });

    responses.forEach(r => {
      const ans = r.answers || {};
      Object.keys(ans).forEach(fieldId => {
        const val = ans[fieldId];
        if (!agg[fieldId]) return;
        const key = String(val);
        agg[fieldId].counts[key] = (agg[fieldId].counts[key] || 0) + 1;
      });
    });

    res.json({ fields: agg, totalResponses: responses.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Analytics error' });
  }
});

module.exports = router;
