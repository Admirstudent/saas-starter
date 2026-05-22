const FREE_ANALYSES_POOL = 1250;
const PAID_ANALYSES_POOL = 1250;
const FREE_PER_USER_LIMIT = 5;
const PAID_PER_USER_LIMIT = 25;
const MAX_FREE_USERS = Math.floor(FREE_ANALYSES_POOL / FREE_PER_USER_LIMIT);   // 250
const MAX_PAID_USERS = Math.floor(PAID_ANALYSES_POOL / PAID_PER_USER_LIMIT);   // 50

module.exports = {
    PORT: process.env.PORT || 4000,
    MONGO_URI: process.env.MONGO_URI,
    DB_NAME: process.env.DB_NAME || "cluster0_boilerplate",
    CLIENT_URL: process.env.CLIENT_URL,
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
    CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
};