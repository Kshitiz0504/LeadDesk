import { z } from "zod";
import { BUDGET_OPTIONS } from "../utils/constants.js";

export const enquirySchema = z.object({
    name: z.string()
        .trim()
        .min(2, "Enter your full name")
        .max(100, "Name is too long"),

    email: z.string()
        .trim()
        .toLowerCase()
        .email("Enter a valid email address")
        .max(254),

    phone: z.string()
        .trim()
        .regex(
            /^[6-9]\d{9}$/,
            "Enter a valid 10-digit mobile number"
        ),

    company: z.string()
        .trim()
        .min(2, "Enter your company name")
        .max(150),

    budget: z.enum(BUDGET_OPTIONS, {
        error: "Select a budget range",
    }),

    message: z.string()
        .trim()
        .min(10, "Enter at least 10 characters")
        .max(2000, "Maximum 2000 characters allowed"),

    website: z.string().max(500).optional().default(""),
});