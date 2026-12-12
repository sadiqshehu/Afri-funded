# Afri Funded

**Funding Africa's Trading Talent.**

A fresh, independent Pan-African proprietary trading platform for Nigeria (NGN), Ghana (GHS) and South Africa (ZAR).

## Development status

The first milestone is a public-facing visual prototype. It is not yet connected to authentication, payments, a trading server, MT5, account provisioning, or a live risk engine.

## Technology direction

- Next.js / React
- TypeScript
- PostgreSQL for the future application data layer
- Render for hosting
- GitHub for source control
- Server-side MT5-compatible integration, subject to broker/server access

## Security

This repository is currently public. Keep it frontend-only until its visibility is changed to Private. Never commit credentials, API keys, payment secrets, MT5 passwords, database URLs, or personal customer data.

## Local development

```bash
npm install
npm run dev
```

## Deployment

The first browser preview will be deployed as an independent Afri Funded service in the existing Render workspace. Sabi Funded services and data will remain separate.
