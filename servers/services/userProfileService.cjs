const UserProfile = require('../models/UserProfile.cjs');

/**
 * Get an existing profile by external ID, or create one if it doesn't exist.
 * @param {string} externalId - Unique user identifier from your auth system.
 * @param {object} [initialData] - Optional extra data to set on creation.
 * @returns {Promise<object>} The user profile document.
 */
async function getOrCreateProfile(externalId, initialData = {}) {
    let profile = await UserProfile.findOne({ externalId });
    if (!profile) {
        profile = await UserProfile.create({
            externalId,
            ...initialData,
        });
    }
    return profile;
}

/**
 * Update an existing profile.
 * @param {string} externalId - User identifier.
 * @param {object} updates - Fields to update (e.g., { name: 'New Name', preferences: { theme: 'dark' } }).
 * @returns {Promise<object|null>} Updated profile, or null if not found.
 */
async function updateProfile(externalId, updates) {
    return UserProfile.findOneAndUpdate(
        { externalId },
        { $set: { ...updates, updatedAt: new Date() } },
        { new: true, runValidators: true }
    );
}

/**
 * Delete a user profile.
 * @param {string} externalId - User identifier.
 * @returns {Promise<object|null>} Deleted profile, or null if not found.
 */
async function deleteProfile(externalId) {
    return UserProfile.findOneAndDelete({ externalId });
}

/**
 * Find a profile by its MongoDB _id.
 * @param {string} id - Mongo ObjectId as string.
 * @returns {Promise<object|null>}
 */
async function getProfileById(id) {
    return UserProfile.findById(id).lean();
}

// Export all functions for external use
module.exports = {
    getOrCreateProfile,
    updateProfile,
    deleteProfile,
    getProfileById,
};