const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const { analyzeResume, getHistory } = require('../controllers/resumeController');

const upload = multer({ dest: 'uploads/' });

// Upload and analyze resume
router.post('/analyze', auth, upload.single('resume'), analyzeResume);

// Get user history
router.get('/history', auth, getHistory);

module.exports = router;
