const express = require('express');
const router = express.Router();
const reportCtrl = require('../controllers/reportController');
const auth = require('../middleware/auth');

router.post('/', auth, reportCtrl.createReport);
router.get('/', auth, reportCtrl.listReports);

module.exports = router;
