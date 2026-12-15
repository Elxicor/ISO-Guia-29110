// API: autenticación, roles, contenido, evaluaciones y reportes. Datos en un archivo JSON.
import express from 'express';
import crypto from 'node:crypto';
import { standards, allChecklist } from './catalog.js';
import { summarize } from './scoring.js';
import { openStore } from './store.js';

const hash = (p, salt = crypto.randomBytes(16).toString('hex')) => `${salt}:${crypto.scryptSync(p, salt, 32).toString('hex')}`;
const check = (p, h) => crypto.timingSafeEqual(Buffer.from(hash(p, h.split(':')[0])), Buffer.from(h));
const ROLES = ['administrador', 'evaluador', 'consultor'];

export async function createApp(url, adminPassword) {
  if (!adminPassword || adminPassword.length < 8) throw Error('Defina ADMIN_PASSWORD (mínimo 8 caracteres)');
  const { db, pool, put, saveEvaluation } = await openStore(url, () => ({
    standards, items: allChecklist,
    families: [{ id: 'iso29110', name: 'ISO/IEC 29110', description: 'Perfiles para entidades muy pequeñas' }],
    users: [
      { id: 1, email: 'admin@iso.local', name: 'Administrador', role: 'administrador', password: hash(adminPassword) },
      ...(process.env.EVALUATOR_PASSWORD ? [{ id: 2, email: 'evaluador@iso.local', name: 'Evaluador', role: 'evaluador', password: hash(process.env.EVALUATOR_PASSWORD) }] : []),
      ...(process.env.CONSULTANT_PASSWORD ? [{ id: 3, email: 'consultor@iso.local', name: 'Consultor', role: 'consultor', password: hash(process.env.CONSULTANT_PASSWORD) }] : []),
    ],
  }));
  const attempts = new Map();
  const app = express();
  app.use(express.json({ limit: '4mb' }));
  const fail = (res, code, error) => res.status(code).json({ error });
  const text = v => typeof v === 'string' && v.trim();

  app.get('/api/health', (_q, r) => r.json({ ok: true }));
  app.post('/api/login', async (q, r) => {
    const t = attempts.get(q.ip)?.until > Date.now() ? attempts.get(q.ip) : { n: 0, until: Date.now() + 60000 };
    if (++t.n > 10) return fail(r, 429, 'Demasiados intentos; espere un minuto');
    attempts.set(q.ip, t);
    const login = String(q.body?.email || '').trim().toLowerCase();
    const u = db.users.find(u => u.email.toLowerCase() === login || u.email.split('@')[0].toLowerCase() === login);
    if (!u || !text(q.body.password) || !check(q.body.password, u.password)) return fail(r, 401, 'Correo o contraseña incorrectos');
    const token = crypto.randomUUID(); await pool.query('INSERT INTO sessions(token,user_id) VALUES($1,$2)', [token, u.id]);
    r.json({ token, name: u.name, role: u.role });
  });
  app.use('/api', async (q, r, next) => {
    const { rows } = await pool.query('SELECT user_id FROM sessions WHERE token=$1 AND expires > now()', [q.get('authorization') || '']);
    q.user = db.users.find(u => u.id === +rows[0]?.user_id);
    q.user ? next() : fail(r, 401, 'Inicie sesión');
  });
  const only = (...roles) => (q, r, next) => roles.includes(q.user.role) ? next() : fail(r, 403, 'Su rol no permite esta acción');
  const admin = only('administrador'), editor = only('administrador', 'evaluador');
  const view = e => ({ ...e, ...summarize(e.item_snapshot || db.items.filter(i => i.standard_id === e.standardId), e.answers) });

  app.get('/api/data', (q, r) => r.json({
    families: db.families, sections: db.sections, standards: db.standards, items: db.items, orgs: db.orgs, evaluations: db.evaluations.map(view),
    users: q.user.role === 'administrador' ? db.users.map(({ password, ...u }) => u) : [],
  }));
  app.post('/api/orgs', editor, async (q, r) => {
    const { name, size, profile } = q.body;
    if (!text(name) || !(size >= 1 && size <= 25) || !text(profile)) return fail(r, 400, 'Nombre, perfil y tamaño (1 a 25) son obligatorios');
    const org = { id: Date.now(), name, size: Number(size), profile }; await put('orgs', org); db.orgs.push(org); r.status(201).json(org);
  });
  // Cada guardado crea un registro nuevo: así queda el historial.
  app.post('/api/evaluations', editor, async (q, r) => {
    const { orgId, standardId, answers = {} } = q.body;
    const ids = new Set(db.items.filter(i => i.standard_id === standardId).map(i => i.id));
    const valid = Object.entries(answers).every(([id, a]) => ids.has(id) && ['cumple', 'parcial', 'no_cumple', 'no_aplica'].includes(a?.answer));
    if (!db.orgs.some(o => o.id === orgId) || !ids.size || !valid) return fail(r, 400, 'Evaluación inválida');
    const e = { id: Date.now(), orgId, standardId, answers, item_snapshot: db.items.filter(i => i.standard_id === standardId).map(i => ({ ...i })), date: new Date().toISOString(), evaluator: q.user.name };
    await saveEvaluation(e); db.evaluations.push(e); r.status(201).json(view(e));
  });
  app.put('/api/standards/:id', admin, async (q, r) => {
    const { title, edition, purpose, audience, official_url, access_type, category, family_id } = q.body;
    if (!text(title) || !/^https?:\/\//.test(official_url) || !db.families.some(f => f.id === family_id)) return fail(r, 400, 'Título, familia y enlace http(s) son obligatorios');
    const s = { id: q.params.id, title, edition, purpose, audience, official_url, access_type, category, family_id };
    const old = db.standards.find(x => x.id === s.id); await put('standards', { ...old, ...s }); old ? Object.assign(old, s) : db.standards.push(s); r.json(s);
  });
  app.put('/api/items/:id', admin, async (q, r) => {
    const { standard_id, code, question, evidence, role, section_id = '' } = q.body;
    if (!db.standards.some(s => s.id === standard_id) || !text(code) || !text(question)) return fail(r, 400, 'Norma, código y enunciado son obligatorios');
    if (section_id && !db.sections.some(s => s.id === section_id && s.standard_id === standard_id)) return fail(r, 400, 'Apartado inválido');
    const i = { id: q.params.id, standard_id, code, question, evidence, role, section_id };
    const old = db.items.find(x => x.id === i.id); await put('items', i); old ? Object.assign(old, i) : db.items.push(i); r.json(i);
  });
  app.put('/api/families/:id', admin, async (q, r) => {
    const { name, description = '' } = q.body;
    if (!text(name) || !text(q.params.id)) return fail(r, 400, 'Código y nombre obligatorios');
    const row = { id: q.params.id, name, description };
    await put('families', row); const old = db.families.find(f => f.id === row.id);
    old ? Object.assign(old, row) : db.families.push(row); r.json(row);
  });
  app.put('/api/sections/:id', admin, async (q, r) => {
    const { standard_id, parent_id = '', title, sort_order = 0 } = q.body;
    if (!db.standards.some(s => s.id === standard_id) || !text(title) || (parent_id && !db.sections.some(s => s.id === parent_id && s.standard_id === standard_id)) || parent_id === q.params.id) return fail(r, 400, 'Apartado o norma inválidos');
    const row = { id: q.params.id, standard_id, parent_id, title, sort_order: Number(sort_order) || 0 };
    await put('sections', row); const old = db.sections.find(s => s.id === row.id);
    old ? Object.assign(old, row) : db.sections.push(row); r.json(row);
  });
  app.delete('/api/:type(standards|items|sections|families)/:id', admin, async (q, r) => {
    const t = q.params.type;
    if (t === 'families' && db.standards.some(s => s.family_id === q.params.id)) return fail(r, 409, 'La familia contiene normas');
    if (t === 'sections' && (db.items.some(i => i.section_id === q.params.id) || db.sections.some(s => s.parent_id === q.params.id))) return fail(r, 409, 'El apartado contiene contenido');
    if (t === 'standards' && db.evaluations.some(e => e.standardId === q.params.id)) return fail(r, 409, 'La norma tiene evaluaciones históricas');
    await pool.query(`DELETE FROM ${t} WHERE id=$1`, [q.params.id]);
    db[t] = db[t].filter(x => x.id !== q.params.id);
    if (t === 'standards') db.items = db.items.filter(i => i.standard_id !== q.params.id);
    r.json({ ok: true });
  });
  app.post('/api/users', admin, async (q, r) => {
    const { name, email, role, password } = q.body;
    if (!text(name) || !text(email) || !ROLES.includes(role) || !(password?.length >= 8) || db.users.some(u => u.email === email)) return fail(r, 400, 'Datos inválidos, correo repetido o contraseña menor a 8 caracteres');
    const u = { id: Date.now(), name, email, role, password: hash(password) }; await put('users', u); db.users.push(u); r.status(201).json({ ok: true });
  });
  app.delete('/api/users/:id', admin, async (q, r) => {
    if (+q.params.id === q.user.id) return fail(r, 400, 'No puede eliminar su propia cuenta');
    await pool.query('DELETE FROM users WHERE id=$1', [+q.params.id]); db.users = db.users.filter(u => u.id !== +q.params.id); r.json({ ok: true });
  });
  app.locals.close = () => pool.end();
  return app;
}
