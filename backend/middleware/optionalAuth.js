import jwt from "jsonwebtoken";

// Attaches req.user if a valid JWT cookie is present, but never blocks the request.
// Used on public routes that need to behave differently for logged-in users.
const optionalAuth = (req, res, next) => {
    const token = req.cookies?.token;
    if (token && process.env.JWT_SECRET) {
        try {
            req.user = jwt.verify(token, process.env.JWT_SECRET);
        } catch {
            // invalid / expired token — treat as guest
        }
    }
    next();
};

export default optionalAuth;
