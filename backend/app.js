// CORS configuration - MUST run before database connection
const configuredOrigins = (process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

const allowedOrigins = new Set([
    "https://estateo-fronend.vercel.app",
    "https://trades-nexus-marketing-steel.vercel.app",
    "https://trades-nexus-marketing-ho9i1lh32-zara-06c2.vercel.app",
    "http://localhost:5173",
    "http://localhost:3000",
    ...configuredOrigins
]);

const vercelPreviewOrigin =
    /^https:\/\/(?:estateo-fronend|trades-nexus-marketing)(?:-[a-z0-9-]+)?\.vercel\.app$/i;
const localhostOrigin = /^http:\/\/localhost:\d+$/;

const corsOptions = {
    origin: function (origin, callback) {
        const normalizedOrigin = origin ? origin.trim().replace(/\/+$/, "") : "";

        if (
            !normalizedOrigin ||
            allowedOrigins.has(normalizedOrigin) ||
            vercelPreviewOrigin.test(normalizedOrigin) ||
            localhostOrigin.test(normalizedOrigin)
        ) {
            return callback(null, true);
        }

        return callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204
};
