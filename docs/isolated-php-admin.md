# Separate PHP admin for Shared Morocco Trips

Public frontend: Next.js and Tailwind. Public admin entry: `/admin/`.
The PHP application executes on its own HTTPS hosting origin and uses its
own empty-initialized MySQL database and database user. The original Morocco
Tours Marrakech site is a separate application.

## Activation order

1. Install the previously prepared private PHP package on the separate PHP hosting
   location. Copy only the necessary schema and owner account using the read-only
   source connection. Check login, CSRF, photo uploads, draft behavior and logout
   on the private test backend before changing frontend hosting configuration.
2. Configure `SHARED_ADMIN_ORIGIN` in the Next.js environment with the independent
   PHP origin. Use an HTTPS origin with no path or credential component. Do not
   use the existing source domain or the public Next.js site as the proxy target.
   Redeploy using the existing webpack build command.
3. Verify that `/admin/` redirects within the public site, that login is secure,
   that authenticated requests and file uploads work, and that no authenticated
   admin response is cached. Test redirects and cookie behavior on Hostinger.
4. Once a published tour in the independent catalogue has been verified, set
   `PHP_API_URL` to that backend's exact `/public/next-catalog.php` URL and
   redeploy. Image resolution will then use the separate PHP origin. The existing
   catalogue stays in use until this explicit environment change.
5. Map the approved five-language trek page to admin content, verify the actual
   trip booking identifier, and enable the booking flow after successful tests.

Run `node --test scripts/check-shared-admin.mjs` to verify origin validation,
the entry redirect, opt-in routes, response headers and image resolution.
These are local routing tests; they do not replace a Next.js production build
or a real PHP/MySQL and browser verification.

Rollback: restore the previous `PHP_API_URL`, remove `SHARED_ADMIN_ORIGIN`,
and redeploy. No original admin credentials or private source files are
stored in this repository.
