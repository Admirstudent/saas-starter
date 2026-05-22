const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema({
    clerkUserId: { type: String, required: true, unique: true },
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    tier: { type: String, default: "free", enum: ["free", "pro"] },
    subscriptionStatus: { type: String, default: "inactive" },
    stripeCustomerId: { type: String, default: null },
    stripeSubscriptionId: { type: String, default: null },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

// Optional: pre-save middleware to update `updatedAt`
userProfileSchema.pre('save', function (next) {
    this.updatedAt = new Date();
    next();
});

module.exports = mongoose.model('UserProfile', userProfileSchema);