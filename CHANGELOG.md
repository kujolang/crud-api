# Changelog

## 1.0.3 - 2026-12-23

- Verify compatibility with the official Kujo 1.11.0 release.
- Bundle Manrope locally so dashboard builds no longer depend on Google Fonts.
- Make SQLite writes atomic, isolate request state and use indexed counts. Refresh dashboard dependencies with npm ci from the frontend directory.

## [1.0.2] - 2026-10-22

- Require patched Node.js 22.23.4, 24.22.1, or 26.12.1 release lines for frontend tooling.
- Verify the backend contracts, both authentication strategies, concurrency, performance and backup/restore with Kujo 1.8.2; frontend lint, build and dependency audit with Node 26.12.1.

## [1.0.1] - 2026-10-14

- Harden authentication secrets, proxy trust, CORS and typed environment parsing; enforce conflict and database integrity checks. Authentication secrets now require at least 16 characters by default; proxy trust defaults to false.

- Update Next.js to 15.5.28, PostCSS to 8.5.30 and Sharp to 0.35.5. Use ESLint Next config 14.2.35 with glob 10.5.0 because newer lint plugins depend on unpatched braces; retain core-web-vitals rules and verify lint/build with the Next.js 15 application. The locked dependency audit has zero findings.
