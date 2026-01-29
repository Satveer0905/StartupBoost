const express = require('express');
const router = express.Router();
exports.router = router;
const { registerUser } = require('../controllers/auth.controllers');

router.post('/register', registerUser);
module.exports = router;