// Public frontend routes for the independent PHP admin. No credentials belong here.
const oldSite = 'https://www.moroccotourmarrakech.com';
const oldHosts = ['moroccotourmarrakech.com', 'www.moroccotourmarrakech.com'];
const frontHosts = ['sharedmoroccotrips.com', 'www.sharedmoroccotrips.com',
  'stylish-peachpuff-quetzal-53.hostingersite.com'];

export function sharedAdminOrigin(env = process.env) {
  if (!env.SHARED_ADMIN_ORIGIN) return null;
  let target;
  try {
    target = new URL(env.SHARED_ADMIN_ORIGIN);
  } catch {
    throw new Error('SHARED_ADMIN_ORIGIN must be a separate HTTPS origin.');
  }
  const host = target.hostname.replace(/\.$/, '').toLowerCase();
  const blocked = [...oldHosts, ...frontHosts];
  if (env.NEXT_PUBLIC_SITE_URL) {
    try { blocked.push(new URL(env.NEXT_PUBLIC_SITE_URL).hostname.toLowerCase()); }
    catch { /* Existing invalid frontend setting is handled separately. */ }
  }
  if (target.protocol !== 'https:' || target.username || target.password ||
      target.port || target.pathname !== '/' || target.search || target.hash ||
      host !== target.hostname || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host) ||
      /^\d+(?:\.\d+)+$/.test(host) || host.endsWith('.local') ||
      host.endsWith('.localhost') ||
      blocked.some(name => host === name || host.endsWith('.' + name))) {
    throw new Error('SHARED_ADMIN_ORIGIN must be the separate PHP HTTPS host, without a path or credentials.');
  }
  return target.origin;
}

export function sharedAdminRedirects(env = process.env) {
  if (!sharedAdminOrigin(env)) return [];
  // A browser at /admin would resolve the PHP application's relative
  // Location: login.php or services.php against the site root.
  return [{ source: '/admin', destination: '/admin/index.php', permanent: false }];
}

export function sharedAdminRewrites(env = process.env) {
  const origin = sharedAdminOrigin(env);
  if (!origin) return [];
  return [
    { source: '/admin/:path*', destination: origin + '/admin/:path*' },
    { source: '/public/assets/:path*', destination: origin + '/public/assets/:path*' },
  ];
}

export function sharedAdminHeaders(env = process.env) {
  if (!sharedAdminOrigin(env)) return [];
  return [{
    source: '/admin/:path*',
    headers: [
      { key: 'Cache-Control', value: 'private, no-store, max-age=0' },
      { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
    ],
  }];
}

export function catalogueImage(value, endpoint, env = process.env) {
  const raw = String(value || '');
  if (!raw) return '';
  const backend = sharedAdminOrigin(env);
  // Installing the admin alone must not switch the existing catalogue.
  const isolatedCatalogue = backend !== null &&
    endpoint === backend + '/public/next-catalog.php';
  const base = isolatedCatalogue ? backend : oldSite;
  const cleanPath = raw.replace(/^\//, '');
  let image;
  try {
    image = new URL(cleanPath.startsWith('assets/') ? 'public/' + cleanPath : raw, base + '/');
  } catch {
    return '';
  }
  if (image.protocol !== 'https:' || image.username || image.password || image.port) return '';
  if (isolatedCatalogue) {
    // The PHP site may emit uploaded-image URLs using its configured public URL.
    if ((image.origin === backend || frontHosts.includes(image.hostname)) &&
        image.pathname.startsWith('/public/assets/')) {
      return backend + image.pathname + image.search;
    }
    // Uploaded and explicitly referenced legacy photos remain supported.
  }
  return oldHosts.includes(image.hostname) ? image.href : '';
}
