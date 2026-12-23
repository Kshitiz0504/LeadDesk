import {
    describe,
    it,
    expect,
    beforeAll,
    afterAll,
    beforeEach,
} from "vitest";

import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import app from "../src/app.js";
import Lead from "../src/models/lead.model.js";

import {
    BUDGET_OPTIONS,
} from "../src/utils/constants.js";

import {
    enquiryRateLimiter,
} from "../src/middleware/rateLimiter.js";

let mongoServer;

const validLead = {
    name: "Test User",
    email: "test@example.com",
    phone: "9876543210",
    company: "Test Company",
    budget: BUDGET_OPTIONS[0],
    message: "This is a valid test enquiry.",
    website: "",
};

const submitLead = (data = validLead) => {
    return request(app)
        .post("/api/leads")
        .send(data);
};

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();

    await mongoose.connect(mongoServer.getUri());
}, 120000);

beforeEach(async () => {
    await Lead.deleteMany({});

    // Reset the rate limiter between independent tests
    await enquiryRateLimiter.resetKey("::ffff:127.0.0.1");
    await enquiryRateLimiter.resetKey("127.0.0.1");
    await enquiryRateLimiter.resetKey("::1");
});

afterAll(async () => {
    await mongoose.disconnect();

    if (mongoServer) {
        await mongoServer.stop();
    }
});

describe("LeadDesk Enquiry API", () => {

    // Test 1
    it("should create a valid enquiry", async () => {
        const response = await submitLead();

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);

        const lead = await Lead.findOne({
            email: validLead.email,
        });

        expect(lead).not.toBeNull();
        expect(lead.status).toBe("new");
        expect(lead.submissionCount).toBe(1);
    });

    // Test 2
    it("should reject an invalid email", async () => {
        const response = await submitLead({
            ...validLead,
            email: "invalid-email",
        });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(await Lead.countDocuments()).toBe(0);
    });

    // Test 3
    it("should reject an invalid phone number", async () => {
        const response = await submitLead({
            ...validLead,
            phone: "12345",
        });

        expect(response.status).toBe(400);
        expect(await Lead.countDocuments()).toBe(0);
    });

    // Test 4
    it("should reject missing required fields", async () => {
        const { company, ...invalidLead } = validLead;

        const response = await submitLead(invalidLead);

        expect(response.status).toBe(400);
        expect(await Lead.countDocuments()).toBe(0);
    });

    // Test 5
    it("should reject an invalid budget", async () => {
        const response = await submitLead({
            ...validLead,
            budget: "invalid-budget",
        });

        expect(response.status).toBe(400);
        expect(await Lead.countDocuments()).toBe(0);
    });

    // Test 6
    it("should update a duplicate email within 24 hours", async () => {
        await submitLead();

        const response = await submitLead({
            ...validLead,
            phone: "9876543211",
            company: "Updated Company",
        });

        expect(response.status).toBe(200);
        expect(await Lead.countDocuments()).toBe(1);

        const lead = await Lead.findOne({
            email: validLead.email,
        });

        expect(lead.company).toBe("Updated Company");
        expect(lead.submissionCount).toBe(2);
    });

    // Test 7
    it("should update a duplicate phone within 24 hours", async () => {
        await submitLead();

        const response = await submitLead({
            ...validLead,
            email: "updated@example.com",
        });

        expect(response.status).toBe(200);
        expect(await Lead.countDocuments()).toBe(1);

        const lead = await Lead.findOne({
            phone: validLead.phone,
        });

        expect(lead.email).toBe("updated@example.com");
        expect(lead.submissionCount).toBe(2);
    });

    // Test 8
    it("should create a new lead outside the 24-hour window", async () => {
        await submitLead();

        const oldDate = new Date(
            Date.now() - 25 * 60 * 60 * 1000
        );

        await Lead.updateOne(
            { email: validLead.email },
            {
                $set: {
                    lastSubmittedAt: oldDate,
                },
            }
        );

        const response = await submitLead();

        expect(response.status).toBe(200);
        expect(await Lead.countDocuments()).toBe(2);
    });

    // Test 9
    it("should silently discard honeypot submissions", async () => {
        const response = await submitLead({
            ...validLead,
            website: "https://spam.example.com",
        });

        expect(response.status).toBe(200);
        expect(await Lead.countDocuments()).toBe(0);
    });

    // Test 10
    it("should block the sixth submission from the same IP", async () => {
        for (let i = 0; i < 5; i++) {
            const response = await submitLead({
                ...validLead,
                email: `user${i}@example.com`,
                phone: `987654321${i}`,
            });

            expect(response.status).toBe(200);
        }

        const response = await submitLead({
            ...validLead,
            email: "sixth@example.com",
            phone: "9876543219",
        });

        expect(response.status).toBe(429);
        expect(response.body.success).toBe(false);
        expect(await Lead.countDocuments()).toBe(5);
    });
});