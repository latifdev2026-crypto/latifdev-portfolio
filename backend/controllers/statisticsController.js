const Statistics = require('../models/Statistics');

class StatisticsController {
    static async getPortfolioStatistics(req, res) {
        try {
            const statistics = await Statistics.getPortfolioStatistics();
            return res.status(200).json({
                success: true,
                data: statistics,
            });
        } catch (error) {
            console.error("Get portfolio statistics error:", error);

            return res.status(500).json({
                success: false,
                message: "Failed to retrieve portfolio statistics",
            });
        }
    }
}

module.exports = StatisticsController;