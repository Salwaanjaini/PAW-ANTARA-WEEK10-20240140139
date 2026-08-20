const express = require('express');
const router = express.Router();
const validateChatInput = require('../middlewares/validateChatInput.middleware');
const {
  chat,
  createHistory,
  getHistory,
} = require('../controllers/chat.controller');

// Chat utama tetap menggunakan Gemini.
router.post('/', validateChatInput, chat);

// Endpoint tugas: CREATE dan READ message history.
router.post('/history', createHistory);
router.get('/history', getHistory);

module.exports = router;
