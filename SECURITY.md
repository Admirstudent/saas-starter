# Security Policy

## Supported Versions

We release patches for security vulnerabilities. Only the latest major version is supported with security updates.

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | ✅                 |
| < 1.0   | ❌                 |

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability within the Micro SaaS Starter Kit, please **do not** report it through public GitHub issues.

Instead, send an email to **[topologyworks@gmail.com]**.

Please include:

- A clear description of the vulnerability
- Steps to reproduce (if possible, a minimal proof of concept)
- Potential impact
- Any suggested fix (optional)

You should receive a response within 48 hours acknowledging your report. We will then:

1. Verify the vulnerability
2. Develop a fix and test it
3. Release a patch (usually within 7–14 days depending on severity)
4. Credit you in the changelog (unless you prefer to remain anonymous)

We do not currently offer a bug bounty program, but we will publicly acknowledge your responsible disclosure.

## Security Considerations for Deployers

Because this project handles payments (Stripe) and authentication (Clerk), please follow these security best practices when deploying:

- **Never commit `.env` files** – they are already in `.gitignore`
- **Use strong webhook secrets** – both `CLERK_WEBHOOK_SECRET` and `STRIPE_WEBHOOK_SECRET`
- **Run the backend behind a reverse proxy** (e.g., Nginx, Caddy) with rate limiting
- **Keep dependencies updated** – run `npm audit` regularly
- **Use environment-specific API keys** – never share production keys in development
- **Validate webhook signatures** – the code does this, but ensure raw body parsing is preserved

## Responsible Disclosure

We believe in responsible disclosure and ask that you give us reasonable time to fix a vulnerability before publishing any details.

Thank you for helping keep this project and its users safe.