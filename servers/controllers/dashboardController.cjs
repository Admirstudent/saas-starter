// controllers/dashboardController.cjs
// Simplified dashboard controller returning user profile information.

const UserProfile = require('../models/UserProfile.cjs');

/**
 * GET /api/dashboard/stats
 * Returns basic profile stats for the authenticated Clerk user.
 * Expected query param: clerkUserId
 */
exports.getDashboardStats = async (req, res) => {
  try {
    const clerkUserId = req.query.clerkUserId;
    if (!clerkUserId) {
      return res.status(400).json({ error: 'clerkUserId required' });
    }

    const profile = await UserProfile.findOne({ clerkUserId });
    if (!profile) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    // Select fields to expose to the frontend dashboard.
    const { tier, subscriptionStatus, email, name, createdAt } = profile;
    res.json({
      tier,
      subscriptionStatus,
      email,
      name,
      createdAt,
    });
  } catch (err) {
    console.error('Dashboard stats error:', err);
    res.status(500).json({ error: 'Failed to load dashboard stats' });
  }
};

// Additional controller methods (e.g., toggleSaved) that relied on analysis data have been removed.