import { z } from "zod";

import {
    LEAD_STATUSES,
    BUDGET_OPTIONS,
} from "../utils/constants.js";

export const leadQuerySchema = z.object({
    search: z.string().trim().max(100).optional(),

    budget: z.enum(BUDGET_OPTIONS).optional(),

    status: z.enum(LEAD_STATUSES).optional(),

    page: z.coerce.number()
        .int()
        .min(1)
        .max(10000)
        .default(1),

    limit: z.coerce.number()
        .int()
        .min(1)
        .max(100)
        .default(10),
}).strict();

export const updateStatusSchema = z.object({
    status: z.enum(LEAD_STATUSES),
}).strict();