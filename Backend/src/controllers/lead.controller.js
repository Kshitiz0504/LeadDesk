import {
    createLeadSchema,
} from "../validators/lead.validator.js";

import {
    createOrUpdateLead,
} from "../services/lead.service.js";

export const submitEnquiry = async (req, res, next) => {
    try {
        // Honeypot spam detection
        if (
            typeof req.body?.website === "string" &&
            req.body.website.trim() !== ""
        ) {
            return res.status(200).json({
                success: true,
                message: "Enquiry received successfully.",
            });
        }

        const result = createLeadSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: result.error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message,
                })),
            });
        }

        // Remove the honeypot field
        const { website, ...leadData } = result.data;

        await createOrUpdateLead(leadData);

        return res.status(200).json({
            success: true,
            message: "Enquiry received successfully.",
        });
    } catch (error) {
        next(error);
    }
};