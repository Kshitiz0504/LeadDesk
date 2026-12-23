import Lead from "../models/lead.model.js";
import {
    DUPLICATE_WINDOW_MS,
} from "../utils/constants.js";

export const createOrUpdateLead = async (data) => {
    const now = new Date();

    const cutoffTime = new Date(
        now.getTime() - DUPLICATE_WINDOW_MS
    );

    const existingLead = await Lead.findOneAndUpdate(
        {
            $or: [
                { email: data.email },
                { phone: data.phone },
            ],

            lastSubmittedAt: {
                $gte: cutoffTime,
            },
        },
        {
            $set: {
                name: data.name,
                email: data.email,
                phone: data.phone,
                company: data.company,
                budget: data.budget,
                message: data.message,
                lastSubmittedAt: now,
            },

            $inc: {
                submissionCount: 1,
            },
        },
        {
            returnDocument: "after",
            runValidators: true,
            sort: {
                lastSubmittedAt: -1,
            },
        }
    );

    if (existingLead) {
        return {
            lead: existingLead,
            isDuplicate: true,
        };
    }

    const newLead = await Lead.create({
        ...data,
        lastSubmittedAt: now,
    });

    return {
        lead: newLead,
        isDuplicate: false,
    };
};