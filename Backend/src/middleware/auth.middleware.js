import jwt from "jsonwebtoken";

export const requireAdmin = (req, res, next) => {
    const token = req.cookies?.admin_token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication required",
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"],
                issuer: "leaddesk",
                audience: "leaddesk-admin",
            }
        );

        if (decoded.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied",
            });
        }

        req.admin = decoded;

        next();
    } catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired session",
        });
    }
};