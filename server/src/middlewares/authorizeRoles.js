import AppError from "../utils/AppError.js";


export default function authorizeRoles(...allowedRoles) {


    return (req, res, next) => {
        if (!req.user) {
            return next(new AppError("Unauthorized", 401))
        }
        if (!allowedRoles.includes(req.user.role)) {
            return next(new AppError("Forbidden:Access denied",403))
        }
        next()
    }
}