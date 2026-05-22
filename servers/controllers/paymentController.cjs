// controllers/subscriptionController.cjs
// Generic subscription/payment controller – adapt to your own provider and user models.

// ====================================================================
// 1. Create a Checkout Session
// ====================================================================
exports.createCheckoutSession = async (req, res) => {
    try {
        const { userId, userEmail, priceId } = req.body;

        // TODO: Call your payment provider to create a checkout session.
        // Example:
        // const session = await paymentProvider.checkout.sessions.create({
        //     customer_email: userEmail,
        //     client_reference_id: userId,
        //     line_items: [{ price: priceId, quantity: 1 }],
        //     mode: 'subscription',
        //     success_url: `${CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
        //     cancel_url: `${CLIENT_URL}/cancel`,
        // });
        // const checkoutUrl = session.url;

        // Placeholder response
        const checkoutUrl = `https://your-payment-provider.com/checkout?user=${userId}&price=${priceId}`;
        res.json({ url: checkoutUrl });
    } catch (err) {
        console.error("Checkout error:", err);
        res.status(500).json({ error: "Failed to create checkout session" });
    }
};

// ====================================================================
// 2. Verify Session After Redirection (optional)
// ====================================================================
exports.verifyCheckoutSession = async (req, res) => {
    try {
        const { sessionId, userId } = req.body;
        if (!sessionId || !userId) {
            return res.status(400).json({ error: "sessionId and userId required" });
        }

        // TODO: Retrieve session from payment provider and verify status.
        // const session = await paymentProvider.checkout.sessions.retrieve(sessionId);
        // const isPaid = session.payment_status === 'paid';
        // const subscriptionId = session.subscription || null;

        const isPaid = true; // placeholder
        const subscriptionStatus = isPaid ? "active" : "inactive";

        // TODO: Update your user's subscription status in your database / auth system.
        // await userService.updateSubscription(userId, { status: subscriptionStatus, providerId: subscriptionId });

        res.json({ subscriptionStatus });
    } catch (err) {
        console.error("Verify session error:", err);
        res.status(500).json({ error: "Failed to verify session" });
    }
};

// ====================================================================
// 3. Webhook Handler (idempotent event processing)
// ====================================================================
exports.handleWebhook = async (req, res) => {
    // TODO: Verify the webhook signature using your payment provider's secret.
    // const signature = req.headers['stripe-signature']; // or similar
    // let event;
    // try {
    //     event = provider.webhooks.constructEvent(req.body, signature, process.env.WEBHOOK_SECRET);
    // } catch (err) {
    //     return res.status(400).send(`Webhook Error: ${err.message}`);
    // }

    // Placeholder: assume we parse the event body
    const event = req.body;

    // --- Handle subscription creation / activation ---
    if (event.type === "checkout.session.completed") {
        const session = event.data.object;
        const userId = session.client_reference_id;

        if (!userId) {
            console.warn("No user ID in webhook event");
            return res.json({ received: true });
        }

        try {
            // TODO: Activate the user's subscription in your system.
            // await userService.activateSubscription(userId, session.subscription);
            console.log(`Subscription activated for ${userId}`);
        } catch (err) {
            console.error("Webhook activation error:", err);
        }
        return res.json({ received: true });
    }

    // --- Handle subscription cancellation / expiration ---
    if (event.type === "customer.subscription.deleted") {
        const subscription = event.data.object;
        let userId = subscription.metadata?.userId;

        // Fallback: look up user by subscription ID from your database
        if (!userId) {
            // TODO: const profile = await UserModel.findOne({ subscriptionId: subscription.id });
            // userId = profile?.userId;
        }

        if (!userId) {
            console.warn("No user ID found for cancelled subscription", subscription.id);
            return res.json({ received: true });
        }

        try {
            // TODO: Downgrade or deactivate the user's subscription.
            // await userService.deactivateSubscription(userId);
            console.log(`Subscription cancelled for ${userId}`);
        } catch (err) {
            console.error("Webhook cancellation error:", err);
        }
        return res.json({ received: true });
    }

    // (Optional) Handle other events like subscription.updated, invoice.paid, etc.
    res.json({ received: true });
};

// ====================================================================
// 4. Cancel Subscription (schedule at period end)
// ====================================================================
exports.cancelSubscription = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId) {
            return res.status(400).json({ error: "userId required" });
        }

        // TODO: Retrieve the user's active subscription ID from your database.
        // const subscriptionId = await userService.getActiveSubscriptionId(userId);
        // if (!subscriptionId) {
        //     return res.status(404).json({ error: 'No active subscription found' });
        // }

        // TODO: Call your payment provider to cancel at period end.
        // await paymentProvider.subscriptions.update(subscriptionId, { cancel_at_period_end: true });

        // TODO: Optionally mark cancellation as scheduled in your user record.
        // await userService.markCancellationScheduled(userId, true);

        console.log(`Cancellation scheduled for ${userId}`);
        res.json({ message: "Cancellation scheduled. Access remains until end of billing period." });
    } catch (err) {
        console.error("Cancel subscription error:", err);
        res.status(500).json({ error: "Failed to schedule cancellation" });
    }
};

// ====================================================================
// 5. Force Downgrade (admin or emergency use)
// ====================================================================
exports.forceDowngrade = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId) {
            return res.status(400).json({ error: "userId required" });
        }

        // TODO: Immediately revoke subscription access in your database.
        // await userService.downgradeToFree(userId);

        // TODO: If using a payment provider, cancel the subscription immediately.
        // const subscriptionId = await userService.getActiveSubscriptionId(userId);
        // if (subscriptionId) {
        //     await paymentProvider.subscriptions.cancel(subscriptionId);
        // }

        res.json({ message: `User ${userId} downgraded to free plan.` });
    } catch (err) {
        console.error("Force downgrade error:", err);
        res.status(500).json({ error: err.message });
    }
};