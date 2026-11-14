const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.send('Admin Dashboard'));
router.get('/users', (req, res) => res.send('Manage users'));
router.get('/reports', (req, res) => res.send('View Reports'));

module.exports = router;
