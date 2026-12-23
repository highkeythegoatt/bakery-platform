import config from "../config/config.js";
import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken";

function verifyJWT(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new AppError("Invalid or missing authorization header", 401);
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            throw new AppError("Token missing", 401);
        }

        const decoded = jwt.verify(token, config.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (err) {
        next(err);
    }
}

export default verifyJWT;