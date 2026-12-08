import jwt from "jsonwebtoken";

// Authenticate Socket.io connections using the same JWT cookie as HTTP routes
const socketAuth = (socket, next) => {
    try {

        // Get cookies from the socket handshake headers
        const cookieHeader = socket.handshake.headers.cookie || "";

        // Find the token cookie value
        const token = cookieHeader
            .split(";")
            .find((item) => item.trim().startsWith("token="))
            ?.split("=")[1];

        if (!token) {
            return next(new Error("Authentication required"));
        }

        // Verify the JWT using the same secret as authMiddleware
        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        // Attach user info to the socket (same shape as req.user in HTTP routes)
        socket.user = decoded;

        next();

    } catch (error) {
        next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;
