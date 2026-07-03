# Security Hardening Notes

This repository was reviewed for public OSS readiness on 2026-07-03.

## Immediate Actions Completed

- Removed tracked `.turbo` cache files from the repository.
- Expanded `.gitignore` for dependency folders, build output, archives, backups, local env files, and generated logs.
- Added SECURITY.md and OSS contribution policies.
- Replaced README secret examples with placeholder-only guidance.

## Credentials That Must Be Rotated If Ever Published

If any real value was committed, uploaded, pasted into an issue, or shared in a public build log, rotate it in the original platform immediately:

- GitHub tokens and GitHub Actions secrets
- OpenAI, Supabase, Vercel, Stripe, or other API keys
- JWT signing secrets
- PostgreSQL, Redis, and managed database credentials
- OAuth client secrets
- Deployment provider tokens

Do not document real values in this repository.

## Git History Cleanup

This local cleanup does not rewrite public Git history. If secret scanning or manual review confirms that real credentials exist in commit history:

1. Rotate the exposed credential first.
2. Enable GitHub secret scanning and review alerts.
3. Remove the secret from history with `git filter-repo` or BFG Repo-Cleaner.
4. Force-push only after coordinating with all collaborators.
5. Ask contributors to re-clone or carefully reset their local copies.

Example commands require project-specific confirmation and are intentionally not run automatically:

```bash
git filter-repo --path path/to/secret-file --invert-paths
```

or:

```bash
bfg --delete-files 'github-secrets*.txt'
```

## Manual Review Still Required

- Run GitHub secret scanning after pushing these cleanup changes.
- Review all historical commits before applying to OpenAI Codex for Open Source.
- Verify no generated `server/.env` file was accidentally committed by helper scripts.
