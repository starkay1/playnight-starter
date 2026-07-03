# Security Policy

## Reporting Vulnerabilities

Please do not open a public issue for exploitable security vulnerabilities.

Report security concerns by contacting the maintainer through the GitHub profile contact channel. Include:

- Affected package, app, or endpoint
- Steps to reproduce
- Expected impact
- Suggested mitigation, if known

The maintainer will triage reports and publish a fix or advisory when appropriate.

## Secrets and Environment Variables

Never commit:

- `.env` or `.env.production`
- API keys, JWT secrets, database URLs, private tokens, or OAuth secrets
- GitHub secret export files
- Customer data, contracts, invoices, or private operational records
- `node_modules`, `dist`, build output, archives, or backups

Use placeholder values in documentation. Rotate any credential that may have been committed or shared publicly.

## Current Security Boundary

This repository is a starter kit. The current API includes mock endpoints and schema starters. Before using it with real venues, customers, payments, wallets, or employee data, add:

- Authentication and authorization
- Tenant isolation
- Request validation
- Rate limiting
- Audit logging
- Secret management through the deployment platform
- Database migrations reviewed for production use
- Security tests for wallet/rewards workflows

## Supported Versions

Security fixes target the current `main` branch until formal releases are created.
