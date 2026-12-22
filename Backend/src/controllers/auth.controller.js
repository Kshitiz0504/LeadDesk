import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { z } from "zod";

const loginSchema = z.object({
    password: z.string().min(1).max(256),
}).strict();

const hashValue = (value) => {
    return crypto
        .createHash("sha256")
        .update(value)
        .digest();
};

const cookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
});

export const loginAdmin = (req, res) => {
    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Password is required",
        });
    }

    const providedPassword = hashValue(
        result.data.password
    );

    const expectedPassword = hashValue(
        process.env.ADMIN_PASSWORD
    );

    const isValid = crypto.timingSafeEqual(
        providedPassword,
        expectedPassword
    );

    if (!isValid) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials",
        });
    }

    const token = jwt.sign(
        { role: "admin" },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: "8h",
            issuer: "leaddesk",
            audience: "leaddesk-admin",
        }
    );

    res.cookie("admin_token", token, {
        ...cookieOptions(),
        maxAge: 8 * 60 * 60 * 1000,
    });

    return res.status(200).json({
        success: true,
        message: "Login successful",
    });
};

export const logoutAdmin = (req, res) => {
    res.clearCookie(
        "admin_token",
        cookieOptions()
    );

    return res.status(200).json({
        success: true,
        message: "Logout successful",
    });
};

export const getAdminSession = (req, res) => {
    return res.status(200).json({
        success: true,
        authenticated: true,
        role: "admin",
    });
};