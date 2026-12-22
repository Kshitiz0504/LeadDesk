import { timingSafeEqual } from "node:crypto";

export const requireCronSecret = (req, res, next) => {
    const configuredSecret = process.env.CRON_SECRET;
    const providedSecret = req.get("x-cron-secret");

    if (!configuredSecret) {
        return res.status(503).json({
            success: false,
            message: "Cron service is not configured",
        });
    }

    if (!providedSecret) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized cron request",
        });
    }

    const expected = Buffer.from(configuredSecret);
    const received = Buffer.from(providedSecret);

    if (
        expected.length !== received.length ||
        !timingSafeEqual(expected, received)
    ) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized cron request",
        });
    }

    next();
};