const express = require('express');
const router = express.Router();
// Ensure the path to your controller is 100% correct
const { registerUser, loginUser } = require('../controllers/auth.controllers');

// The error happens here because loginUser was undefined
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;