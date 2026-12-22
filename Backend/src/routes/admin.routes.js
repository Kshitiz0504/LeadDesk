import { Router } from "express";

import {
    loginAdmin,
    logoutAdmin,
    getAdminSession,
} from "../controllers/auth.controller.js";

import {
    getLeads,
    updateLeadStatus,
    exportLeads,
} from "../controllers/admin.controller.js";

import {
    requireAdmin,
} from "../middleware/auth.middleware.js";

import {
    loginRateLimiter,
} from "../middleware/rateLimiter.js";

const router = Router();

// Public route
router.post(
    "/login",
    loginRateLimiter,
    loginAdmin
);

// Protected routes
router.use(requireAdmin);

router.post("/logout", logoutAdmin);

router.get("/me", getAdminSession);

router.get("/leads", getLeads);

router.get("/leads/export", exportLeads);

router.patch(
    "/leads/:id/status",
    updateLeadStatus
);

export default router;