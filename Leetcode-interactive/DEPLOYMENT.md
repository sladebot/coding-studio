# Deployment

Production is deployed to Vercel from GitHub Actions on every push to `main`.

## Required GitHub Environment Secrets

The workflow uses the GitHub Actions environment named `vercel`.

Set these secrets in that environment:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

Do not use `VERCEL_USERNAME` and `VERCEL_PASSWORD` for CI deploys. The Vercel CLI uses token-based authentication for non-interactive deployments.

Current local Vercel project IDs:

- `VERCEL_ORG_ID`: `team_07jqxUvu6RBgtreRL4HpGaWK`
- `VERCEL_PROJECT_ID`: `prj_thNFdxnmdMAFy1KjrTouVU5y7Jwa`

The Vercel app itself also needs these production environment variables:

- `ACCESS_PASSWORD`
- `ACCESS_TOKEN`

Do not commit `.vercel/` or any `.env*` file.
