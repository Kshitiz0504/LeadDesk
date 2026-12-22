import mongoose from "mongoose";
import {
    LEAD_STATUSES,
    BUDGET_OPTIONS,
} from "../utils/constants.js";

const statusHistorySchema = new mongoose.Schema(
    {
        status: {
            type: String,
            enum: LEAD_STATUSES,
            required: true,
        },
        changedAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        _id: false,
    }
);

const leadSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },

        phone: {
            type: String,
            required: true,
            trim: true,
            match: /^[6-9]\d{9}$/,
        },

        company: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },

        budget: {
            type: String,
            required: true,
            enum: BUDGET_OPTIONS,
        },

        message: {
            type: String,
            required: true,
            trim: true,
            maxlength: 2000,
        },

        status: {
            type: String,
            enum: LEAD_STATUSES,
            default: "new",
        },

        statusHistory: {
            type: [statusHistorySchema],
            default: () => [
                {
                    status: "new",
                    changedAt: new Date(),
                },
            ],
        },

        submissionCount: {
            type: Number,
            default: 1,
            min: 1,
        },

        lastSubmittedAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

// Indexes for duplicate detection
leadSchema.index({
    email: 1,
    lastSubmittedAt: -1,
});

leadSchema.index({
    phone: 1,
    lastSubmittedAt: -1,
});

// Indexes for dashboard queries
leadSchema.index({ createdAt: -1 });

leadSchema.index({
    budget: 1,
    createdAt: -1,
});

leadSchema.index({
    status: 1,
    createdAt: -1,
});

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;