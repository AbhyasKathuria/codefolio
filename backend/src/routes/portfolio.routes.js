const express = require('express');
const { getPortfolioByUsername } = require('../controllers/portfolio.controller');

const router = express.Router();

router.get('/:username', getPortfolioByUsername);

module.exports = router;
