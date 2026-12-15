// Capa de datos: PostgreSQL relacional, con copia en memoria (una sola instancia).
import pg from 'pg';
const schema = `
CREATE TABLE IF NOT EXISTS users(id BIGINT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('administrador','evaluador','consultor')), password TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS families(id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id BIGINT NOT NULL REFERENCES users ON DELETE CASCADE, expires TIMESTAMPTZ NOT NULL DEFAULT now() + interval '8 hours');
CREATE TABLE IF NOT EXISTS standards(id TEXT PRIMARY KEY, title TEXT NOT NULL, edition TEXT, purpose TEXT, audience TEXT, access_type TEXT, official_url TEXT NOT NULL, category TEXT);
CREATE TABLE IF NOT EXISTS sections(id TEXT PRIMARY KEY, standard_id TEXT NOT NULL REFERENCES standards ON DELETE CASCADE, parent_id TEXT, title TEXT NOT NULL, sort_order INT NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS items(id TEXT PRIMARY KEY, standard_id TEXT NOT NULL REFERENCES standards ON DELETE CASCADE, code TEXT NOT NULL, question TEXT NOT NULL, evidence TEXT, role TEXT);
CREATE TABLE IF NOT EXISTS orgs(id BIGINT PRIMARY KEY, name TEXT NOT NULL, size INT NOT NULL CHECK(size BETWEEN 1 AND 25), profile TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS evaluations(id BIGINT PRIMARY KEY, "orgId" BIGINT NOT NULL REFERENCES orgs, "standardId" TEXT NOT NULL, date TEXT NOT NULL, evaluator TEXT NOT NULL, item_snapshot JSONB);
CREATE TABLE IF NOT EXISTS answers(evaluation_id BIGINT REFERENCES evaluations ON DELETE CASCADE, item_id TEXT, data JSONB NOT NULL, PRIMARY KEY(evaluation_id, item_id));`;
const cols = {
  users: 'id email name role password', families: 'id name description', standards: 'id title edition purpose audience access_type official_url category family_id introduction main_content related profiles sources',
  sections: 'id standard_id parent_id title sort_order', items: 'id standard_id code question evidence role section_id', orgs: 'id name size profile', evaluations: 'id orgId standardId date evaluator item_snapshot',
};
export async function openStore(url, seed) {
  const pool = new pg.Pool({ connectionString: url });
  await pool.query(schema);
  await pool.query('ALTER TABLE standards ADD COLUMN IF NOT EXISTS family_id TEXT');
  for (const col of ['introduction', 'main_content', 'related', 'profiles', 'sources']) await pool.query(`ALTER TABLE standards ADD COLUMN IF NOT EXISTS ${col} TEXT`);
  await pool.query('ALTER TABLE items ADD COLUMN IF NOT EXISTS section_id TEXT');
  await pool.query('ALTER TABLE evaluations ADD COLUMN IF NOT EXISTS item_snapshot JSONB');
  const put = async (table, row, client = pool) => {
    const c = cols[table].split(' '), q = c.map(x => `"${x}"`);
    await client.query(`INSERT INTO ${table}(${q}) VALUES(${c.map((_, i) => '$' + (i + 1))}) ON CONFLICT(id) DO UPDATE SET ${q.map(x => `${x}=EXCLUDED.${x}`)}`, c.map(x => x === 'item_snapshot' ? JSON.stringify(row[x] || []) : row[x] ?? ''));
  };
  const tx = async fn => {
    const c = await pool.connect();
    try { await c.query('BEGIN'); await fn(c); await c.query('COMMIT'); }
    catch (e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
  };
  if (!(await pool.query('SELECT 1 FROM users LIMIT 1')).rowCount)
    await tx(async c => { for (const t of ['users', 'families', 'standards', 'sections', 'items']) for (const row of seed()[t] || []) await put(t, row, c); });
  await pool.query("INSERT INTO families(id,name,description) VALUES('iso29110','ISO/IEC 29110','Perfiles para entidades muy pequeñas') ON CONFLICT(id) DO NOTHING");
  await pool.query("UPDATE standards SET family_id='iso29110' WHERE family_id IS NULL OR family_id=''");
  const basicSections = [
    ['GP.1', 'Planificación del proyecto'], ['GP.2', 'Ejecución del plan'], ['GP.3', 'Evaluación y control del proyecto'], ['GP.4', 'Cierre del proyecto'],
    ['IS.1', 'Inicio de implementación'], ['IS.2', 'Análisis de requisitos'], ['IS.3', 'Diseño de software'], ['IS.4', 'Construcción'], ['IS.5', 'Integración y pruebas'], ['IS.6', 'Entrega del producto'],
  ];
  for (const [id, title, order] of [['GP', 'Gestión del Proyecto', 0], ['IS', 'Implementación de Software', 1]]) await pool.query('INSERT INTO sections(id,standard_id,parent_id,title,sort_order) VALUES($1,$2,$3,$4,$5) ON CONFLICT(id) DO NOTHING', [id, '29110-5-1-2', '', title, order]);
  for (const [id, title] of basicSections) await pool.query('INSERT INTO sections(id,standard_id,parent_id,title,sort_order) VALUES($1,$2,$3,$4,$5) ON CONFLICT(id) DO NOTHING', [id, '29110-5-1-2', id.split('.')[0], title, Number(id.split('.')[1])]);
  await pool.query("UPDATE items SET section_id=code WHERE standard_id='29110-5-1-2' AND (section_id IS NULL OR section_id='') AND code IN ('GP.1','GP.2','GP.3','GP.4','IS.1','IS.2','IS.3','IS.4','IS.5','IS.6')");
  // Conservar el catálogo que vio una evaluación antigua antes de retirar los 13 ejemplos.
  await tx(async c => {
    await c.query(`UPDATE evaluations e SET item_snapshot=(
      SELECT COALESCE(jsonb_agg(to_jsonb(i) ORDER BY i.id),'[]'::jsonb)
      FROM items i WHERE i.standard_id=e."standardId"
    ) WHERE e."standardId"='29110-5-1-2' AND e.item_snapshot IS NULL`);
    await c.query("DELETE FROM items WHERE standard_id='29110-5-1-2' AND id ~ '^29110-5-1-2-b([1-9]|1[0-3])$'");
    for (const item of seed().items.filter(i => i.standard_id === '29110-5-1-2')) {
      const fields = ['id', 'standard_id', 'code', 'question', 'evidence', 'role', 'section_id'];
      await c.query(`INSERT INTO items(${fields.join(',')}) VALUES(${fields.map((_, n) => '$' + (n + 1))}) ON CONFLICT(id) DO NOTHING`, fields.map(f => item[f]));
    }
  });
  const db = {};
  for (const t in cols) db[t] = (await pool.query(`SELECT * FROM ${t} ORDER BY id`)).rows.map(r => ('id' in r && ['users', 'orgs', 'evaluations'].includes(t) ? { ...r, id: +r.id, ...(r.orgId && { orgId: +r.orgId }) } : r));
  const answers = (await pool.query('SELECT * FROM answers')).rows;
  for (const e of db.evaluations) e.answers = Object.fromEntries(answers.filter(a => +a.evaluation_id === e.id).map(a => [a.item_id, a.data]));
  return {
    db, pool, put,
    saveEvaluation: e => tx(async c => { await put('evaluations', e, c); for (const [id, a] of Object.entries(e.answers)) await c.query('INSERT INTO answers VALUES($1,$2,$3)', [e.id, id, a]); }),
  };
}
