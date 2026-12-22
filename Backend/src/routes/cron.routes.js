import express from "express";

import {
    requireCronSecret,
} from "../middleware/cronAuth.js";

import {
    getDailySummary,
} from "../controllers/cron.controller.js";

const router = express.Router();

router.get(
    "/daily",
    requireCronSecret,
    getDailySummary
);

export default router;