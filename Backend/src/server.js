import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        const requiredEnv = [
            "MONGO_URI",
            "ADMIN_PASSWORD",
            "JWT_SECRET",
            "CRON_SECRET",
        ];

        for (const variable of requiredEnv) {
            if (!process.env[variable]) {
                throw new Error(
                    `Missing environment variable: ${variable}`
                );
            }
        }

        await connectDB();

        app.listen(PORT, () => {
            console.log(
                `LeadDesk server running on port ${PORT}`
            );
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();