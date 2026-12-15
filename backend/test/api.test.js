import test from 'node:test';
import assert from 'node:assert/strict';
import pg from 'pg';
import { createApp } from '../src/app.js';

const base = process.env.TEST_DATABASE_URL;
test('login, roles, evaluación y persistencia', { skip: !base && 'defina TEST_DATABASE_URL' }, async t => {
  const schema = `test_${Date.now()}`, admin_ = new pg.Client(base);
  await admin_.connect(); await admin_.query(`CREATE SCHEMA ${schema}`);
  const dbUrl = `${base}?options=-c%20search_path%3D${schema}`, open = [];
  t.after(async () => { for (const [s, a] of open) { s.close(); await a.locals.close(); } await admin_.query(`DROP SCHEMA ${schema} CASCADE`); await admin_.end(); });
  const start = async () => { const a = await createApp(dbUrl, 'Secreta123'), s = a.listen(0); open.push([s, a]); return `http://localhost:${s.address().port}/api`; };
  let url = await start();
  const call = async (p, token, body, method = body ? 'POST' : 'GET') => {
    const r = await fetch(url + p, { method, headers: { 'content-type': 'application/json', authorization: token || '' }, body: body && JSON.stringify(body) });
    return { ...await r.json(), http: r.status };
  };
  const login = async (email, password) => (await call('/login', '', { email, password })).token;
  assert.equal((await call('/data')).http, 401);
  const admin = await login('admin@iso.local', 'Secreta123');
  await call('/users', admin, { name: 'C', email: 'c@x.ec', role: 'consultor', password: 'Secreta123' });
  const reader = await login('c@x.ec', 'Secreta123');
  assert.equal((await call('/orgs', reader, { name: 'A', size: 3, profile: 'Básico' })).http, 403);
  const org = await call('/orgs', admin, { name: 'A', size: 3, profile: 'Básico' });
  const { items } = await call('/data', admin);
  const e = await call('/evaluations', admin, { orgId: org.id, standardId: items[0].standard_id, answers: { [items[0].id]: { answer: 'parcial' } } });
  assert.equal(e.http, 201);
  url = await start();
  assert.equal((await call('/data', await login('admin@iso.local', 'Secreta123'))).evaluations.length, 1);
});
