const express = require("express");
const StatisticsController = require("../controllers/statisticsController");

const router = express.Router();

router.get('/portfolio',StatisticsController.getPortfolioStatistics)

module.exports = router;