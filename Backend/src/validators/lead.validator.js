import { z } from "zod";
import { BUDGET_OPTIONS } from "../utils/constants.js";

export const createLeadSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(100, "Name is too long"),

    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Enter a valid email address")
        .max(254, "Email is too long"),

    phone: z
        .string()
        .trim()
        .regex(
            /^[6-9]\d{9}$/,
            "Enter a valid 10-digit Indian mobile number"
        ),

    company: z
        .string()
        .trim()
        .min(2, "Company name is required")
        .max(150, "Company name is too long"),

    budget: z.enum(BUDGET_OPTIONS, {
        error: "Select a valid budget range",
    }),

    message: z
        .string()
        .trim()
        .min(10, "Message must contain at least 10 characters")
        .max(2000, "Message cannot exceed 2000 characters"),

    // Hidden honeypot field
    website: z
        .string()
        .max(500)
        .optional()
        .default(""),
}).strict();