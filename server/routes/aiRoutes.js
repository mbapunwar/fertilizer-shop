const express = require('express');
const router = express.Router();
const { getAIAdvice } = require('../controllers/aiController');

// @route   POST /api/ai/chat
// @access  Public (Can be restricted using protect middleware if required)
router.post('/chat', getAIAdvice);

module.exports = router;
