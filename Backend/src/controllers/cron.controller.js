import Lead from "../models/lead.model.js";

import {
    LEAD_STATUSES,
    BUDGET_OPTIONS,
} from "../utils/constants.js";

export const getDailySummary = async (req, res, next) => {
    try {
        // Calculate yesterday's date range in UTC
        const end = new Date();
        end.setUTCHours(0, 0, 0, 0);

        const start = new Date(end);
        start.setUTCDate(start.getUTCDate() - 1);

        const [summary] = await Lead.aggregate([
            {
                $match: {
                    createdAt: {
                        $gte: start,
                        $lt: end,
                    },
                },
            },
            {
                $facet: {
                    total: [
                        { $count: "count" },
                    ],

                    byStatus: [
                        {
                            $group: {
                                _id: "$status",
                                count: { $sum: 1 },
                            },
                        },
                    ],

                    byBudget: [
                        {
                            $group: {
                                _id: "$budget",
                                count: { $sum: 1 },
                            },
                        },
                    ],
                },
            },
        ]);

        const byStatus = Object.fromEntries(
            LEAD_STATUSES.map((status) => [status, 0])
        );

        const byBudget = Object.fromEntries(
            BUDGET_OPTIONS.map((budget) => [budget, 0])
        );

        for (const item of summary.byStatus) {
            byStatus[item._id] = item.count;
        }

        for (const item of summary.byBudget) {
            byBudget[item._id] = item.count;
        }

        return res.status(200).json({
            success: true,
            date: start.toISOString().split("T")[0],
            timezone: "UTC",

            period: {
                from: start.toISOString(),
                to: end.toISOString(),
            },

            totalLeads: summary.total[0]?.count ?? 0,
            byStatus,
            byBudget,
        });
    } catch (error) {
        next(error);
    }
};