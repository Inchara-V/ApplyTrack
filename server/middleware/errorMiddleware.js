
export const notFound = (req, res, next) => {
    res.status(404).json({
        message: "Route not found."
    });
};

export const errorHandler = (err, req, res, next) => {
    const statusCode =
        err.status === 413 || err.statusCode === 413
            ? 413
            : err.status === 400 ||
                err.statusCode === 400 ||
                err.type === "entity.parse.failed"
              ? 400
              : 500;

    const message =
        statusCode === 413
            ? "Request body is too large."
            : statusCode === 400
              ? "Request body must contain valid JSON."
              : "An unexpected server error occurred.";

    res.status(statusCode).json({ message });
};
