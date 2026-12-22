import { Router } from "express";

import {
    submitEnquiry,
} from "../controllers/lead.controller.js";

import {
    enquiryRateLimiter,
} from "../middleware/rateLimiter.js";

const router = Router();

router.post(
    "/",
    enquiryRateLimiter,
    submitEnquiry
);

export default router;