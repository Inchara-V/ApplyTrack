const DEVELOPMENT_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
];

export const getAllowedOrigins = (
    configuredOrigins = process.env.FRONTEND_ORIGINS,
    nodeEnvironment = process.env.NODE_ENV
) => {
    const configured = (configuredOrigins || "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean);

    return nodeEnvironment === "development" || !nodeEnvironment
        ? [...new Set([...DEVELOPMENT_ORIGINS, ...configured])]
        : configured;
};

export const isOriginAllowed = (origin, allowedOrigins) =>
    !origin || allowedOrigins.includes(origin);

export const createCorsOptions = (allowedOrigins = getAllowedOrigins()) => ({
    origin: (origin, callback) => {
        callback(null, isOriginAllowed(origin, allowedOrigins));
    }
});
