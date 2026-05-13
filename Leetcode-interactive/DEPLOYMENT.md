# Deployment

Production is deployed to Vercel from GitHub Actions on every push to `main`.

## Required GitHub Secrets

Set these in the GitHub repository:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

The Vercel app itself also needs these production environment variables:

- `ACCESS_PASSWORD`
- `ACCESS_TOKEN`

Do not commit `.vercel/` or any `.env*` file.
