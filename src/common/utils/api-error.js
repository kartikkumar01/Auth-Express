class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }

    // 400
    static badRequest(message = "Bad Request") {
        return new ApiError(400, message);
    }

    // 401
    static unauthorized(message = "Unauthorized") {
        return new ApiError(401, message);
    }

    // 403
    static forbidden(message = "Forbidden") {
        return new ApiError(403, message);
    }

    // 404
    static notFound(message = "Resource not found") {
        return new ApiError(404, message);
    }

    // 409
    static conflict(message = "Conflict") {
        return new ApiError(409, message);
    }

    // 422 (validation errors)
    static unprocessable(message = "Validation failed", errors = []) {
        return new ApiError(422, message, errors);
    }

    // 500
    static internal(message = "Internal Server Error") {
        return new ApiError(500, message);
    }
}

export default ApiError;