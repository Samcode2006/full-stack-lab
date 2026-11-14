const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.send('User Home Page'));
router.get('/profile', (req, res) => res.send('User Profile'));
router.get('/settings', (req, res) => res.send('User Settings'));

module.exports = router;
