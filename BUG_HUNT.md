# Part 3 — Bug Hunt and Security Analysis

## Identified Issues

| Issue | Explanation |
|---|---|
| Plaintext password comparison | Passwords should be securely hashed and verified using bcrypt. |
| NoSQL injection | Unvalidated request values may contain MongoDB query operators. |
| Missing input validation | Email and password must be validated before querying the database. |
| Insecure authentication cookie | Storing a raw user ID allows attackers to forge authentication credentials if the server trusts it. |
| Missing HttpOnly flag | Client-side JavaScript may access the authentication cookie. |
| Missing Secure flag | The cookie may be transmitted over an unencrypted connection. |
| Missing SameSite protection | Cross-site requests may expose the application to CSRF attacks. |
| Missing session expiry | Authentication credentials should expire after a defined period. |
| Sensitive data exposure | Returning the complete user object may expose passwords and internal database fields. |
| Missing rate limiting | Attackers can repeatedly attempt passwords through brute-force attacks. |
| Improper HTTP status codes | Failed authentication should return HTTP 401 rather than HTTP 200. |
| Unsafe error response | Echoing user-controlled email addresses is unnecessary and may expose sensitive information. |
| Missing error handling | Database failures should be handled without exposing internal server details. |

## Corrected Implementation

The following implementation assumes that user passwords
are stored as bcrypt hashes in the password field.

```javascript
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
});

const loginSchema = z.object({
    email: z.string().trim().email().toLowerCase(),
    password: z.string().min(1).max(72),
}).strict();

app.post("/api/login", loginLimiter, async (req, res) => {
    try {
        const result = loginSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                ok: false,
                error: "Invalid input",
            });
        }

        const { email, password } = result.data;

        const user = await db.users.findOne({ email });

        if (
            !user ||
            !(await bcrypt.compare(password, user.password))
        ) {
            return res.status(401).json({
                ok: false,
                error: "Invalid credentials",
            });
        }

        const token = jwt.sign(
            { sub: String(user._id) },
            process.env.JWT_SECRET,
            { expiresIn: "1h", algorithm: "HS256" }
        );

        res.cookie("auth", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 1000,
            path: "/",
        });

        return res.status(200).json({
            ok: true,
            user: {
                id: String(user._id),
                email: user.email,
            },
        });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            error: "Internal server error",
        });
    }
});
```

## Security Notes

- JWT_SECRET must be securely configured.
- Protected routes must verify the JWT signature and expiry.
- Existing plaintext passwords must be migrated to hashes.
- HTTPS must be enabled in production.
- Distributed rate limiting and additional CSRF protection
  should be considered for production deployments.