import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  sharedAdminOrigin, sharedAdminRedirects, sharedAdminRewrites,
  sharedAdminHeaders, catalogueImage,
} from '../lib/shared-admin.mjs';

const backend = 'https://isolated-php.example.com';
const env = {SHARED_ADMIN_ORIGIN: backend};
const existing = 'https://www.moroccotourmarrakech.com/public/next-catalog.php';
const isolated = backend + '/public/next-catalog.php';

test('unset backend preserves existing site routes and photos', () => {
  assert.equal(sharedAdminOrigin({}), null);
  assert.deepEqual(sharedAdminRedirects({}), []);
  assert.deepEqual(sharedAdminRewrites({}), []);
  assert.deepEqual(sharedAdminHeaders({}), []);
  assert.equal(catalogueImage('assets/uploads/tour.webp', existing, {}),
    'https://www.moroccotourmarrakech.com/public/assets/uploads/tour.webp');
});
test('reject source-site paths, frontend loops and invalid origins', () => {
  for (const target of [
    'https://moroccotourmarrakech.com',
    'https://www.moroccotourmarrakech.com',
    'https://sharedmoroccotrips.com',
    'https://www.sharedmoroccotrips.com',
    'https://stylish-peachpuff-quetzal-53.hostingersite.com',
    'https://php.sharedmoroccotrips.com',
    'https://127.0.0.1',
    'https://machine.local',
    'http://php.example.com',
    'https://user:pass@php.example.com',
    'https://php.example.com/admin',
    'https://php.example.com:8080',
    'https://php.example.com/?key=secret',
  ]) {
    assert.throws(() => sharedAdminOrigin({SHARED_ADMIN_ORIGIN: target}));
  }
  assert.throws(() => sharedAdminOrigin({...env, NEXT_PUBLIC_SITE_URL: backend}));
});
test('admin root redirect retains relative PHP links inside /admin', () => {
  const [redirect] = sharedAdminRedirects(env);
  assert.equal(redirect.source, '/admin');
  assert.equal(new URL('services.php', 'https://sharedmoroccotrips.com' + redirect.destination).pathname, '/admin/services.php');
  assert.deepEqual(sharedAdminRewrites(env), [
    {source: '/admin/:path*', destination: backend + '/admin/:path*'},
    {source: '/public/assets/:path*', destination: backend + '/public/assets/:path*'},
  ]);
  assert.ok(sharedAdminHeaders(env)[0].headers.some(h => h.value.includes('no-store')));
});
test('admin activation alone does not change existing photo origin', () => {
  assert.equal(catalogueImage('assets/uploads/tour.webp', existing, env),
    'https://www.moroccotourmarrakech.com/public/assets/uploads/tour.webp');
});
test('new catalogue uses the independent backend for uploaded images', () => {
  const path = '/public/assets/uploads/erg-zahar/hero.webp';
  assert.equal(catalogueImage(path, isolated, env), backend + path);
  assert.equal(catalogueImage('https://sharedmoroccotrips.com' + path, isolated, env), backend + path);
  assert.equal(catalogueImage('assets/uploads/erg-zahar/hero.webp', isolated, env), backend + path);
  assert.equal(catalogueImage('http://isolated-php.example.com' + path, isolated, env), '');
  assert.equal(catalogueImage('https://random.example.com' + path, isolated, env), '');
  assert.equal(catalogueImage('https://sharedmoroccotrips.com/admin/login.php', isolated, env), '');
});
