// webhooks/clerkWebhookHandler.cjs
const { Webhook } = require('svix');
const UserProfile = require('../models/UserProfile.cjs'); // Import UserProfile model

exports.handleClerkWebhook = async (req, res) => {
  try {
    const payload = req.body;          // raw body Buffer
    const headers = req.headers;

    // Verify the webhook signature using Svix
    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET);
    const event = wh.verify(payload, {
      'svix-id': headers['svix-id'],
      'svix-timestamp': headers['svix-timestamp'],
      'svix-signature': headers['svix-signature'],
    });

    // ---------- Handle user.created ----------
    if (event.type === 'user.created') {
      const user = event.data;
      const clerkUserId = user.id;
      const email = user.email_addresses?.[0]?.email_address || '';
      const name = user.first_name ? `${user.first_name} ${user.last_name || ''}`.trim() : '';

      // Create a profile document in MongoDB
      try {
        await UserProfile.create({
          clerkUserId,
          email,
          name,
        });
        console.log(`User profile created for Clerk ID ${clerkUserId}`);
      } catch (err) {
        console.error('Error creating user profile:', err);
      }
    }

    // ---------- Handle user.deleted ----------
    if (event.type === 'user.deleted') {
      const user = event.data;
      const clerkUserId = user.id;

      // Remove the profile document from MongoDB
      try {
        await UserProfile.deleteOne({ clerkUserId });
        console.log(`User profile removed for Clerk ID ${clerkUserId}`);
      } catch (err) {
        console.error('Error deleting user profile:', err);
      }
    }

    res.json({ received: true });
  } catch (err) {
    console.error('Clerk webhook error:', err);
    res.status(400).json({ error: 'Webhook verification failed' });
  }
};