import { rateLimit } from "express-rate-limit";

import {
    RATE_LIMIT_WINDOW_MS,
    MAX_SUBMISSIONS_PER_HOUR,
} from "../utils/constants.js";

export const enquiryRateLimiter = rateLimit({
    windowMs: RATE_LIMIT_WINDOW_MS,

    limit: MAX_SUBMISSIONS_PER_HOUR,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    handler: (req, res) => {
        return res.status(429).json({
            success: false,
            message:
                "Too many enquiries submitted. Please try again later.",
        });
    },
});

export const loginRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 5,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    skipSuccessfulRequests: true,

    handler: (req, res) => {
        return res.status(429).json({
            success: false,
            message:
                "Too many login attempts. Try again later.",
        });
    },
});