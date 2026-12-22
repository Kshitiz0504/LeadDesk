import mongoose from "mongoose";

import Lead from "../models/lead.model.js";

import {
    leadQuerySchema,
    updateStatusSchema,
} from "../validators/admin.validator.js";

import {
    buildLeadFilter,
} from "../utils/leadFilters.js";

import {
    sendQualifiedLeadWebhook,
} from "../services/webhook.service.js";

import {
    generateLeadsCSV,
} from "../utils/csv.js";

// Retrieve leads with search, filters and pagination
export const getLeads = async (req, res, next) => {
    try {
        const result = leadQuerySchema.safeParse(
            req.query
        );

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid query parameters",
                errors: result.error.issues,
            });
        }

        const {
            page,
            limit,
            ...filters
        } = result.data;

        const filter = buildLeadFilter(filters);

        const skip = (page - 1) * limit;

        const [leads, total] = await Promise.all([
            Lead.find(filter)
                .sort({ createdAt: -1, _id: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),

            Lead.countDocuments(filter),
        ]);

        return res.status(200).json({
            success: true,
            leads,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        next(error);
    }
};

// Update lead status
// Update lead status
export const updateLeadStatus = async (
    req,
    res,
    next
) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID",
            });
        }

        const result = updateStatusSchema.safeParse(
            req.body
        );

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead status",
            });
        }

        const { status } = result.data;

        const updatedLead = await Lead.findOneAndUpdate(
            {
                _id: id,
                status: { $ne: status },
            },
            {
                $set: { status },
                $push: {
                    statusHistory: {
                        status,
                        changedAt: new Date(),
                    },
                },
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedLead) {
            const existingLead = await Lead.findById(id);

            if (!existingLead) {
                return res.status(404).json({
                    success: false,
                    message: "Lead not found",
                });
            }

            return res.status(200).json({
                success: true,
                message: "Lead already has this status",
                lead: existingLead,
            });
        }

        // Trigger webhook only on successful qualification
        if (status === "qualified") {
            void sendQualifiedLeadWebhook(updatedLead)
                .catch((error) => {
                    console.error(
                        "[Webhook] Unexpected delivery error:",
                        error.code || "Unknown error"
                    );
                });
        }

        return res.status(200).json({
            success: true,
            message: "Lead status updated successfully",
            lead: updatedLead,
        });
    } catch (error) {
        next(error);
    }
};

// Export filtered leads as CSV
export const exportLeads = async (req, res, next) => {
    try {
        const result = leadQuerySchema.safeParse(
            req.query
        );

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid export filters",
            });
        }

        const filter = buildLeadFilter(result.data);

        const leads = await Lead.find(filter)
            .sort({ createdAt: -1, _id: -1 })
            .lean();

        const csv = generateLeadsCSV(leads);

        const date = new Date()
            .toISOString()
            .split("T")[0];

        res.setHeader(
            "Content-Type",
            "text/csv; charset=utf-8"
        );

        res.setHeader(
            "Content-Disposition",
            `attachment; filename="leaddesk-${date}.csv"`
        );

        return res.status(200).send("\uFEFF" + csv);
    } catch (error) {
        next(error);
    }
};