# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-05-21 (replace with actual date)

### Added
- Initial public release
- Authentication via Clerk (sign-up, sign-in, JWT)
- Payments with Stripe (checkout sessions, webhooks, cancellation)
- MongoDB + Mongoose with UserProfile model synced from Clerk
- Pricing page with Basic (free) / Premium (paid) tiers
- Protected dashboard route
- Webhook handlers for Clerk (`user.created`, `user.deleted`)
- Webhook handler for Stripe (`checkout.session.completed`, `customer.subscription.deleted`)
- Deployment configs: `vercel.json`, `Procfile`
- Environment variable documentation (`.env.example`)
- README with quick start guide
- MIT License

### Changed
- Nothing (initial release)

### Deprecated
- Nothing

### Removed
- Nothing

### Fixed
- Nothing

### Security
- Webhook signatures verified with raw body parsing
- Environment variables excluded via `.gitignore`