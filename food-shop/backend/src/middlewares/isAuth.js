import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
    try {
        // Try to get token from cookie first (req.cookies.token)
        // Fallback to Authorization header (Bearer <token>) to support clients that store the token elsewhere.
        let tokenRaw = req.cookies?.token || req.headers?.authorization;
        if (!tokenRaw) {
            return res.status(401).json({ message: "token not found" });
        }

        // If Authorization header was provided in the form "Bearer <token>", extract the token part
        if (typeof tokenRaw === 'string' && tokenRaw.startsWith('Bearer ')) {
            tokenRaw = tokenRaw.slice(7).trim();
        }

        // Defensive handling: token may be stored as an object, JSON string, or plain string.
        let token = tokenRaw;
        // If cookie parser parsed it into an object (rare), extract .token
        if (typeof token === 'object' && token !== null) {
            if (token.token) token = token.token;
            else token = JSON.stringify(token);
        }
        // If it looks like a serialized JSON string, try to parse it
        if (typeof token === 'string') {
            const trimmed = token.trim();
            if ((trimmed.startsWith('{') || trimmed.startsWith('[')) ) {
                try {
                    const parsed = JSON.parse(trimmed);
                    if (parsed && parsed.token) token = parsed.token;
                } catch (e) {
                    // not a JSON string, keep original
                }
            }
        }

        if (typeof token !== 'string') {
            console.error('isAuth: token is not a string after normalization:', typeof token, token);
            return res.status(401).json({ message: 'invalid token format' });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            // Log token and error for debugging (server-side only)
            console.error('isAuth jwt.verify failed. token:', typeof token, token);
            console.error('jwt.verify error:', err && err.message ? err.message : err);
            return res.status(401).json({ message: err && err.message ? err.message : 'token verification failed' });
        }
        if (!decoded) {
            return res.status(401).json({ message: "token not verified" });
        }

        req.userId = decoded.userId;
        next();
    } catch (error) {
        console.error('isAuth error', error);
        return res.status(401).json({ message: "isAuth error" });
    }
};

export default isAuth;