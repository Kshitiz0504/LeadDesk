import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import leadRoutes from "./routes/lead.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import cronRoutes from "./routes/cron.routes.js";

const app = express();

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

app.disable("x-powered-by");

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
    })
);

// Body parsing middleware
app.use(express.json({ limit: "50kb" }));

app.use(
    express.urlencoded({
        extended: true,
        limit: "50kb",
    })
);

// Cookie middleware
app.use(cookieParser());

// Health check endpoint
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "LeadDesk API is running",
        timestamp: new Date().toISOString(),
    });
});

app.use("/api/leads", leadRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/cron", cronRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

// Global error handler
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    console.error(err.message);

    const status = err.status || err.statusCode || 500;

    res.status(status).json({
        success: false,
        message:
            status === 500
                ? "Internal server error"
                : "Invalid request",
    });
});

export default app;