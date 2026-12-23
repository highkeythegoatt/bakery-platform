


function errorHandler(err, req, res, next) {
    console.log(err.message)
    let code = err.statusCode || 500;
    let message = err.message || "Internal server error";

    if (err.name == "MongooseError") {
        code = 400;
    }
    if (err.code == 11000) {
        code = 409;
        message = "Duplicate field value"
    }
    if (err.name == "CastError") {
        code = 400;
        message = "Invalid ID format"
    }
    if (err.name == "ValidationError") {
        code = 400;
    }
    if (err.name === "JsonWebTokenError") {
        code = 401;
        message = "Invalid token";
    }

    if (err.name === "TokenExpiredError") {
        code = 401;
        message = "Token expired";
    }

    res.status(code).json({
        success: false,
        message: message
    })

}

export default errorHandler;