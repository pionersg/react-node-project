import jwt from "jsonwebtoken";

export function authentificate(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "No token provided"
        });
    }

    const token = header.slice("Bearer ".length);

    try {
        const payload = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.userId = payload.id;

        next();

    } catch (err) {
        console.log(err);

        res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}