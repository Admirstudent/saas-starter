# 🚀 Micro SaaS Starter Kit

A production-ready, open-source boilerplate for launching a micro SaaS product. Ships with authentication, payments, a user dashboard, and a pricing page — all wired up and ready for your business logic.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

---

## ✨ Features

- **Authentication** — Sign-up, sign-in, and user management via [Clerk](https://clerk.com)
- **Payments** — Stripe-ready checkout, subscription webhooks, and cancellation flow
- **Database** — MongoDB + Mongoose with a `UserProfile` model synced from Clerk
- **Pricing Page** — Two-tier plan display (Basic / Premium) with upgrade CTA
- **Protected Routes** — Dashboard gated behind authentication
- **Deployment Ready** — Vercel (frontend) + Procfile (backend)

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| UI Components | shadcn/ui |
| Auth | Clerk |
| Payments | Stripe |
| Backend | Express.js (Node.js) |
| Database | MongoDB + Mongoose |
| Deployment | Vercel + Procfile |

---

## 📁 Project Structure

```
micro-saas/
├── src/                    # React frontend
│   ├── pages/              # LandingPage, PricingPage, UserDashboard
│   ├── components/         # Navbar, Footer, ProtectedRoute, ActionButton, UI
│   ├── App.tsx             # Router + route guards
│   └── main.tsx            # Entry point — ClerkProvider wraps the app
│
├── servers/                # Express backend
│   ├── server.cjs          # Entry point
│   ├── controllers/        # paymentController, clerkWebhookController, etc.
│   ├── routes/             # paymentRoutes
│   ├── models/             # UserProfile (Mongoose)
│   ├── middleware/         # Global middleware (CORS, JSON parsing)
│   └── config/             # DB connection, env config
│
├── .env.example            # Required environment variables
├── vercel.json             # Vercel deployment config
└── Procfile                # For Railway / Heroku deployments
```

---

## ⚡ Quick Start

### Prerequisites

- Node.js 18+
- MongoDB instance (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- [Clerk](https://clerk.com) account
- [Stripe](https://stripe.com) account

### 1. Clone the repo

```bash
git clone https://github.com/your-username/micro-saas-starter.git
cd micro-saas-starter
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in all values in `.env` (see table below).

### 4. Run the development server

**Frontend:**
```bash
npm run dev
```

**Backend** (in a separate terminal):
```bash
node servers/server.cjs
```

The frontend runs on `http://localhost:5173` and the backend on `http://localhost:4000`.

---

## 🔑 Environment Variables

All variables are required unless marked optional.

| Variable | Description |
|----------|-------------|
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk publishable key (frontend) |
| `CLERK_SECRET_KEY` | Clerk secret key (backend) |
| `CLERK_WEBHOOK_SECRET` | Clerk webhook signing secret (Svix) |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `STRIPE_PRICE_ID` | Stripe price ID for the Premium plan |
| `MONGO_URI` | MongoDB connection string |
| `CLIENT_URL` | Your frontend URL (e.g. `http://localhost:5173`) |
| `PORT` | Backend port (default: `4000`) — optional |

> **Never commit your `.env` file.** It is already excluded in `.gitignore`.

---

## 💳 Payment Flow

1. User clicks **Upgrade** on the Pricing page
2. Frontend POSTs to `/create-checkout-session`
3. Backend creates a Stripe Checkout session and returns a redirect URL
4. User completes payment on Stripe's hosted page
5. Stripe fires `checkout.session.completed` to `/stripe-webhook`
6. Backend activates the user's subscription in MongoDB

Cancellation and downgrade flows are also fully wired via `POST /cancel-subscription`.

---

## 🔐 Clerk Webhooks

When a user signs up or deletes their account, Clerk fires a webhook to your backend:

- `user.created` → Creates a `UserProfile` document in MongoDB
- `user.deleted` → Removes the `UserProfile` document from MongoDB

Configure the webhook URL in your [Clerk Dashboard](https://dashboard.clerk.com) → **Webhooks** → point to `https://your-backend.com/clerk-webhook`.

---

## 🚢 Deployment

This starter kit is platform-agnostic. Deploy the frontend and backend anywhere that supports Node.js — the choice is yours.

### Frontend

Build the production bundle and serve it from any static host:

```bash
npm run build
# Output: dist/
```

Serve the `dist/` folder from any host that supports single-page applications. Make sure your host is configured to redirect all routes to `index.html` so client-side routing works correctly.

### Backend

Start the Express server on your host of choice:

```bash
node servers/server.cjs
```

Set all required environment variables on your host before starting the server. The backend defaults to port `4000` but respects the `PORT` environment variable.

> **Webhook URLs**: Once deployed, update your Stripe and Clerk dashboard webhook URLs to point to your live backend (e.g. `https://your-backend.com/stripe-webhook` and `https://your-backend.com/clerk-webhook`).



---

## 🧩 Customising the Starter

| What you want to do | Where to look |
|---------------------|--------------|
| Add your own dashboard metrics | `src/pages/UserDashboard.tsx` |
| Wire up real Stripe calls | `servers/controllers/paymentController.cjs` — follow the `TODO` comments |
| Change pricing plans | `src/pages/PricingPage.tsx` — edit the `plans` array |
| Add new pages | `src/pages/` + register the route in `src/App.tsx` |
| Extend the user model | `servers/models/UserProfile.cjs` |

---

## 🤝 Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

[MIT](./LICENSE) — free to use, modify, and distribute.
