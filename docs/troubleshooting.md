# Troubleshooting

Problems that come up when installing or running TexFlow, with their cause and the fix.

## The application does not start because of an environment variable

**Symptom:** `pnpm dev` ends with a validation error and the application never starts.

**Cause:** `src/config/env.ts` validates the environment with Zod at startup. If
`DATABASE_URL` or `AUTH_SECRET` is missing, the process stops instead of starting
half-configured.

**Fix:** copy `.env.example` to `.env.local` and fill in both variables. `AUTH_SECRET`
needs 32 characters or more; generate one with `openssl rand -base64 32`.

## Pandoc is missing or older than 3.1

**Symptom:** conversion answers `unavailable` (503) and the panel says Pandoc is not
available.

**Cause:** the executable at `PANDOC_PATH` does not exist, is not on `PATH`, or is older
than 3.1.

**Fix:** install Pandoc 3.1 or newer (`sudo apt-get install pandoc` on Debian and Ubuntu,
`brew install pandoc` on macOS), check it with `pandoc --version`, and point
`PANDOC_PATH` at it if it lives somewhere else.

## PDF compilation is not available

**Symptom:** compiling answers that compilation is unavailable.

**Cause:** PDF output needs Tectonic and `bubblewrap`. Windows and macOS have no
`bubblewrap`, and with `SANDBOX_ISOLATION=required` (the default) compilation refuses to
run without isolation.

**Fix:** use the Docker image (`docker compose -f docker/compose.yaml up --build`), or run
TexFlow on Linux with `bubblewrap` and Tectonic installed
(`sudo scripts/setup-tectonic.sh`). Everything else works without them.

## Port 3000 is taken

**Symptom:** `pnpm dev` fails with `EADDRINUSE: address already in use :::3000`.

**Cause:** another process (another TexFlow instance or another development server) is
using port 3000.

**Fix:** stop the process or start on another port with `pnpm exec next dev -p 3001`. If
you change the port, update `NEXT_PUBLIC_APP_URL` so routes and Auth.js still point at the
right address.

## The tests cannot find their databases

**Symptom:** `pnpm test` or `pnpm test:e2e` fail connecting to `texflow_test` or
`texflow_e2e`.

**Cause:** those are separate databases from the development one and have to be created
once. Migrations are applied automatically before each run.

**Fix:** create them with `createdb texflow_test` and `createdb texflow_e2e`, or change
`TEST_DATABASE_URL` and `E2E_DATABASE_URL` if you use another name or connection.
