# Beancount.io Backend

Backend for [Beancount.io](https://beancount.io/), the hosted plain-text accounting service.

## Overview

The backend is built with Node.js and TypeScript using Koa and GraphQL. It powers the API and background jobs for Beancount.io. Key features include:

- GraphQL APIs served via Apollo Server and Koa
- TypeScript for a type-safe codebase
- PostgreSQL with Drizzle ORM for database operations
- Redis for caching
- Background jobs for data processing

For password admission, API quotas, email recovery and deployment requirements, see [Authentication and rate limits](docs/authentication-rate-limits.md). Signup's explicit account-existence response remains a deliberate product choice. Git over HTTPS takes a personal access token as its password, under any username; the account password still works while `gitHttp.password` is `warn`, and SSH keys remain the alternative for frequent Git automation.

## Billing

The supported application client is `beancount-web-prod`, configured by `STRIPE_PRIVATE_KEY`, `STRIPE_PUBLIC_KEY`, and `STRIPE_WEBHOOK_SECRET`. Every billing-portal session uses the configuration pinned in `SUBSCRIPTION_CONFIG`, which allows payment methods, invoices and billing details only; plan changes go through `changePlan`. Billing uses live subscriptions and recognized current/legacy prices; an old cached period or unknown price cannot identify a purchased plan. Only verified live webhooks may refresh a customer's cache. Stripe failures do not clear stored periods.

GA4 `purchase` events are recorded by the dashboard, in the browser, once the payment is confirmed; the backend sends no analytics. A paid Checkout returns to the dashboard confirmation (`/settings/billing?checkout=success&session_id=…`), and `changePlan` reports the invoice an immediate change charged (`invoiceId`, `amountPaid`, `currency`) so the dashboard counts it once.

Checkout sessions expire after 90 minutes with Stripe recovery on. On `checkout.session.expired`, a customer who has never paid (on Stripe or in an app store) and has not opened Checkout again gets one short recovery email, ever, with a single-use 20% code (ADR027). It needs the Stripe coupon `checkout-recovery-20` and the SendGrid unsubscribe group 38671, both pinned in `SUBSCRIPTION_CONFIG` beside the price IDs. SendGrid drops the email for anyone who left that group, so the API key needs only Mail Send.

The retired `beancount-web-dev` tenant and `STRIPE_DEV_*` variables are ignored; no fake-paid script replaces them. Keep isolated Stripe testing outside live application billing.

## Project Structure

```text
backend-v2/
├── docs/           # API and operator guides
├── scripts/        # Deployment migrations and developer tools
├── src/
│   ├── config/     # Environment-backed application configuration
│   ├── drizzle/    # PostgreSQL setup and tracked migrations
│   ├── features/   # Domain adapters, workflows, services and models
│   ├── foundation/ # Composition, external clients and Redis
│   ├── scheduler/  # Scheduled jobs, including authentication mail
│   ├── server/     # Koa, GraphQL, REST and MCP transport setup
│   └── shared/     # Errors, caching, logging and utilities
├── server.ts       # Application entry point
└── package.json
```

## Getting Started

This guide assumes a Unix-like environment. If you are on Windows, see [Run on Windows](#run-on-windows).

### Prerequisites

- Node.js 20+
- PostgreSQL
- Redis
- Git

### Setup

1. Clone the repository:

```bash
git clone git@github.com:bex-co/beancount-io.git
cd beancount-io/backend-cluster/backend-v2
```

2. Install dependencies:

```bash
yarn install
```

3. Set up environment variables:

Create a `.env` file in the backend directory with the necessary environment variables. Required variables include:

```dotenv
POSTGRES_BACKEND_URI=postgresql://user:***@localhost:5432/beancount
REDIS_URI=redis://localhost:***@example.com
```

For more details on environment variables, see [Authentication and rate limits](docs/authentication-rate-limits.md).

## Project Structure

The project structure is organized as follows:

- `docs/` - API and operator guides
- `scripts/` - Deployment migrations and developer tools
- `src/` - Source code
  - `config/` - Environment-backed application configuration
  - `drizzle/` - PostgreSQL setup and tracked migrations
  - `features/` - Domain adapters, workflows, services and models
  - `foundation/` - Composition, external clients and Redis
  - `scheduler/` - Scheduled jobs, including authentication mail
  - `server/` - Koa, GraphQL, REST and MCP transport setup
  - `shared/` - Errors, caching, logging and utilities
- `server.ts` - Application entry point
- `package.json` - Dependencies and scripts

## Documentation

Comprehensive documentation is available in the `docs/` directory:

- **DESIGN_DOCUMENT.md** - Detailed architecture design document
- **PORTFOLIO_CASE_STUDY.md** - Portfolio case study documenting impact and improvements
- **BEFORE_AFTER.md** - Before-and-after comparison showing transformation
- **authentication-rate-limits.md** - Authentication and rate limit details
- **mcp.md** - MCP guide describing registry and authentication

## Getting Started

1. Clone the repository:

```bash
git clone git@github.com:bex-co/beancount-io.git
cd beancount-io/backend-cluster/backend-v2
```

2. Install dependencies:

```bash
yarn install
```

3. Set up environment variables:

Create a `.env` file in the backend directory with the necessary environment variables. Required variables include:

```dotenv
POSTGRES_BACKEND_URI=postgresql://user:***@localhost:5432/beancount
REDIS_URI=redis://localhost:***@example.com
```

For more details on environment variables, see [Authentication and rate limits](docs/authentication-rate-limits.md).

## Getting Started

1. Clone the repository:

```bash
git clone git@github.com:bex-co/beancount-io.git
cd beancount-io/backend-cluster/backend-v2
```

2. Install dependencies:

```bash
yarn install
```

3. Set up environment variables:

Create a `.env` file in the backend directory with the necessary environment variables. Required variables include:

```dotenv
POSTGRES_BACKEND_URI=postgresql://user:***@localhost:5432/beancount
REDIS_URI=redis://localhost:***@example.com
```

For more details on environment variables, see [Authentication and rate limits](docs/authentication-rate-limits.md).

## Documentation

Comprehensive documentation is available in the `docs/` directory:

- **DESIGN_DOCUMENT.md** - Detailed architecture design document
- **PORTFOLIO_CASE_STUDY.md** - Portfolio case study documenting impact and improvements
- **BEFORE_AFTER.md** - Before-and-after comparison showing transformation
- **authentication-rate-limits.md** - Authentication and rate limit details
- **mcp.md** - MCP guide describing registry and authentication

## Development Workflow

1. **Branch Per Feature**: Each feature gets its own branch
2. **Pull Request Workflow**: All changes go through PRs with code review
3. **Automated Testing**: Unit tests, integration tests, and end-to-end tests
4. **Continuous Integration**: Automated builds and tests on every commit
5. **Continuous Deployment**: Automated deployment to staging and production

## Testing Strategy

1. **Unit Tests**: Test individual components and functions
2. **Integration Tests**: Test component interactions
3. **End-to-End Tests**: Simulate real user workflows
4. **Performance Tests**: Measure system performance under load
5. **Security Tests**: Test for vulnerabilities and exploits

## Security Considerations

1. **Input Validation**: All user input is validated and sanitized
2. **Rate Limiting**: Prevents abuse and DDoS attacks
3. **Audit Logging**: Complete audit trail of all operations
4. **Data Encryption**: AES-256 encryption for sensitive data
5. **Regular Audits**: Security audits and penetration testing

## Future Enhancements

1. **AI-Powered Insights**: Integrate AI for financial insights and recommendations
2. **Blockchain Integration**: Optional blockchain integration for enhanced auditability
3. **Multi-Currency Support**: Full multi-currency support with real-time exchange rates
4. **Mobile Payments**: Integration with popular mobile payment providers
5. **API Marketplace**: Public API marketplace for third-party integrations
6. **Advanced Analytics**: Enhanced analytics dashboard with predictive capabilities

## Conclusion

The Beancount.io backend provides a robust, scalable, and secure foundation for the Beancount.io platform. The architecture is designed to be modular, extensible, and maintainable while providing a great developer experience and excellent user experience.