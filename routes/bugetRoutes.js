const express = require('express');
const controller = require('../controllers/bugetController');
const router = express.Router();

router.get('/', controller.getAllBugets);
router.post('/', controller.createBuget);

module.exports = router;