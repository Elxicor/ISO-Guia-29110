import { useEffect, useState } from 'react';
import './style.css';
import { summarize } from '../../backend/src/scoring.js';

const opts = { cumple: 'Cumple', parcial: 'Parcial', no_cumple: 'No cumple', no_aplica: 'No aplica' };
const form = e => { e.preventDefault(); return Object.fromEntries(new FormData(e.target)); };
const F = ({ n, l, v, ...p }) => <label>{l}<input name={n} defaultValue={v} required {...p} /></label>;
const Sel = ({ l, children, ...p }) => <label>{l}<select {...p}>{children}</select></label>;

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(sessionStorage.getItem('user'))), [data, setData] = useState(null), [tab, setTab] = useState('Biblioteca'), [msg, setMsg] = useState(''), [selectedStd, setSelectedStd] = useState('29110-5-1-2');
  async function api(path, body, method = body ? 'POST' : 'GET', token = user?.token) {
    const r = await fetch('/api' + path, { method, headers: { 'content-type': 'application/json', authorization: token || '' }, body: body && JSON.stringify(body) });
    const j = await r.json(); if (!r.ok) { setMsg(j.error); throw Error(j.error); } return j;
  }
  const load = async t => setData(await api('/data', null, 'GET', t));
  useEffect(() => { if (user && !data) load(user.token).catch(() => { sessionStorage.clear(); setUser(null); }); }, []);
  const send = async (p, body, method) => { await api(p, body, method); await load(user.token); setMsg('Guardado'); };
  if (!user || !data) return <main className="login"><h1>ISO-Guía 29110</h1><form onSubmit={async e => { const u = await api('/login', form(e)); setUser(u); sessionStorage.setItem('user', JSON.stringify(u)); setMsg(''); await load(u.token); }}>
    <F n="email" l="Usuario o correo" autoComplete="username" /><F n="password" l="Contraseña" type="password" autoComplete="current-password" /><button>Ingresar</button></form><p role="alert">{msg}</p></main>;
  const tabs = ['Biblioteca', ...(user.role === 'evaluador' ? ['Evaluar'] : []), 'Tablero', ...(user.role === 'administrador' ? ['Administrar'] : [])];
  const P = { data, send, user, setMsg };
  return <><nav><b>ISO-Guía 29110</b>{tabs.map(t => <button key={t} aria-current={tab === t} onClick={() => { setTab(t); setMsg(''); }}>{t}</button>)}<span>{user.name} ({user.role})</span><button onClick={async () => { try { await api('/logout', {}, 'POST'); } finally { sessionStorage.clear(); setUser(null); setData(null); } }}>Salir</button></nav>
    <p role="status">{msg}</p><main>{tab === 'Biblioteca' ? <Library {...P} onEvaluate={id => { setSelectedStd(id); setTab('Evaluar'); }} /> : tab === 'Evaluar' ? <Evaluate {...P} selectedStd={selectedStd} /> : tab === 'Tablero' ? <Board {...P} /> : <Admin {...P} />}</main></>;
}

function Library({ data, user, onEvaluate }) {
  const [q, setQ] = useState('');
  const list = data.standards.filter(s => `${s.id} ${s.title} ${s.purpose}`.toLowerCase().includes(q.toLowerCase()));
  const groups = [...new Set(list.map(s => s.family_id + ' / ' + s.category))];
  return <><input aria-label="Buscar norma" placeholder="Buscar norma" value={q} onChange={e => setQ(e.target.value)} />
    <h2>Mapa normativo</h2><div className="map"><b>Familias y documentos</b>{groups.map(g => <div key={g}><strong>{data.families.find(f => f.id === g.split(' / ')[0])?.name || g.split(' / ')[0]} · {g.split(' / ')[1]}</strong>{list.filter(s => s.family_id + ' / ' + s.category === g).map(s => <button key={s.id} onClick={() => { const d = document.getElementById('n' + s.id); d.open = true; d.scrollIntoView(); }}>{s.id}</button>)}</div>)}</div>
    <p>{groups.map(g => <button key={g} onClick={() => document.getElementById(g).scrollIntoView()}>{g}</button>)}</p>
    {groups.map(g => <section key={g} id={g}><h2>{g}</h2>{list.filter(s => s.family_id + ' / ' + s.category === g).map(s => <details key={s.id} id={'n' + s.id}><summary>{s.id}: {s.title}</summary>
      <p><strong>Propósito.</strong> {s.purpose}</p><p><strong>Introducción.</strong> {s.introduction || 'Pendiente de ampliar con fuente verificada.'}</p><p><strong>Contenido principal.</strong> {s.main_content || 'Pendiente de documentar.'}</p><p><strong>Audiencia.</strong> {s.audience || 'Sin registrar'} · <strong>Edición.</strong> {s.edition} · <strong>Acceso.</strong> {s.access_type}</p><p><strong>Perfiles relacionados.</strong> {s.profiles || 'Por determinar'} · <strong>Normas vinculadas.</strong> {s.related || 'Por determinar'}</p><p><strong>Fuentes.</strong> {s.sources || s.official_url}</p>
      <a href={s.official_url} target="_blank" rel="noreferrer">Descargar o consultar norma</a>{user.role === 'evaluador' && <button onClick={() => onEvaluate(s.id)}>Evaluar esta parte</button>}</details>)}</section>)}</>;
}

function Evaluate({ data, send, user, setMsg, selectedStd }) {
  const [orgId, setOrg] = useState(data.orgs[0]?.id || 0), [std, setStd] = useState(selectedStd), [draft, setDraft] = useState(null);
  const items = data.items.filter(i => i.standard_id === std).sort((a, b) => a.id.localeCompare(b.id, 'es', { numeric: true }));
  const groups = items.reduce((acc, item) => {
    const section = data.sections.find(s => s.id === item.section_id);
    const parent = data.sections.find(s => s.id === section?.parent_id);
    const activity = item.code.match(/^(GP|IS)\.\d+/)?.[0];
    const key = section ? `${parent?.title || section.standard_id} · ${section.id} ${section.title}` : (activity ? `${activity.startsWith('GP') ? 'Gestión del Proyecto' : 'Implementación de Software'} · ${activity}` : 'Criterios generales');
    (acc[key] ||= []).push(item); return acc;
  }, {});
  const last = data.evaluations.filter(e => e.orgId === orgId && e.standardId === std).at(-1);
  const answers = draft || last?.answers || {}, r = summarize(items, answers), readOnly = user.role === 'consultor';
  const set = (id, k, v) => setDraft({ ...answers, [id]: { ...answers[id], [k]: v } });
  const upload = (id, f) => { if (!f) return; if (f.size > 500000) return setMsg('El archivo supera 500 KB; use un enlace'); const x = new FileReader(); x.onload = () => setDraft(d => ({ ...(d || answers), [id]: { ...(d || answers)[id], file: x.result, fileName: f.name } })); x.readAsDataURL(f); };
  return <>
    {!readOnly && <details open={!data.orgs.length}><summary>Registrar organización</summary><form onSubmit={e => { send('/orgs', form(e)); e.target.reset(); }}><F n="name" l="Nombre" /><F n="size" l="Personas" type="number" min="1" max="25" /><F n="profile" l="Perfil objetivo" v="Básico" /><button>Registrar</button></form></details>}
    <Sel l="Organización" value={orgId} onChange={e => { setOrg(+e.target.value); setDraft(null); }}><option value="0">Elegir</option>{data.orgs.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</Sel>
    <Sel l="Norma" value={std} onChange={e => { setStd(e.target.value); setDraft(null); }}>{data.standards.map(s => <option key={s.id} value={s.id}>{s.id}: {s.title}</option>)}</Sel>
    <h2>{r.percentage}% · {r.status}</h2><p>{r.evaluated} de {items.length} ítems evaluados · {r.counts.pending} pendientes</p><progress max="100" value={r.percentage} aria-label="Cumplimiento" />
    <fieldset disabled={readOnly || !orgId}>{Object.entries(groups).map(([group, groupItems]) => <details key={group} open={groupItems.some(i => !answers[i.id]?.answer)} className="check-group"><summary>{group} · {groupItems.filter(i => answers[i.id]?.answer).length}/{groupItems.length} evaluados</summary>{groupItems.map(i => { const a = answers[i.id] || {}; return <article key={i.id} className={'answer-' + (a.answer || 'pending')}><h3>{i.code} {i.question}</h3><p>Evidencia esperada: {i.evidence}</p>
      {Object.entries(opts).map(([v, l]) => <button key={v} aria-pressed={a.answer === v} onClick={() => set(i.id, 'answer', v)}>{l}</button>)}
      {a.answer && <details><summary>Evidencia y seguimiento</summary>{[['evidence_note', 'Evidencia'], ['link', 'Enlace'], ['owner', 'Responsable'], ['due', 'Fecha', 'date'], ['note', 'Observaciones'], ['action', 'Acción de mejora']].map(([k, l, t]) => <label key={k}>{l}<input type={t || 'text'} value={a[k] || ''} onChange={e => set(i.id, k, e.target.value)} /></label>)}
        <label>Archivo<input type="file" onChange={e => upload(i.id, e.target.files[0])} /></label>{a.file && <a href={a.file} download={a.fileName}>{a.fileName}</a>}</details>}</article>; })}</details>)}
      <button disabled={!draft} onClick={async () => { await send('/evaluations', { orgId, standardId: std, answers }); setDraft(null); }}>Guardar evaluación</button></fieldset></>;
}

function Board({ data, user, setMsg }) {
  const [orgId, setOrg] = useState(data.orgs[0]?.id || 0);
  const org = data.orgs.find(o => o.id === orgId), all = data.evaluations.filter(e => e.orgId === orgId);
  const latest = Object.values(Object.fromEntries(all.map(e => [e.standardId, e])));
  const selectedItems = latest.flatMap(e => e.item_snapshot || data.items.filter(i => i.standard_id === e.standardId));
  const selectedAnswers = Object.assign({}, ...latest.map(e => e.answers));
  const total = summarize(selectedItems, selectedAnswers);
  const gaps = selectedItems.filter(i => ['no_cumple', 'parcial'].includes(selectedAnswers[i.id]?.answer)).map(i => ({ ...i, ...selectedAnswers[i.id] })).sort((a, b) => a.answer.localeCompare(b.answer));
  const procsMap = selectedItems.reduce((groups, i) => { const key = `${i.standard_id} ${i.code.split('.')[0]}`; (groups[key] ||= []).push({ ...i, a: selectedAnswers[i.id] }); return groups; }, {});
  const procs = Object.entries(procsMap);
  function csv() {
    const rows = [['Organización', 'Norma', 'Fecha', 'Responsable', '%', 'Estado'], ...all.map(e => [org.name, e.standardId, e.date.slice(0, 10), e.evaluator, e.percentage, e.status])];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(v => `"${String(v).replace(/^[=+@-]/, "'$&").replaceAll('"', '""')}"`).join(';')).join('\n')])); a.download = 'reporte-29110.csv'; a.click();
  }
  async function downloadPdf(e) {
    const response = await fetch(`/api/reports/${e.id}.pdf`, { headers: { authorization: user.token } });
    if (!response.ok) return setMsg('No se pudo descargar el reporte');
    const url = URL.createObjectURL(await response.blob()), a = document.createElement('a');
    a.href = url; a.download = `evaluacion-${e.id}.pdf`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  return <><Sel l="Organización" value={orgId} onChange={e => setOrg(+e.target.value)}><option value="0">Elegir</option>{data.orgs.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</Sel>
    {org && <><button onClick={csv}>Exportar hoja de cálculo</button>
      <h2>{org.name}: {total.percentage}% global</h2><p>{total.status} · {total.evaluated} de {selectedItems.length} ítems evaluados. Las normas sin evaluación quedan fuera del consolidado.</p>
      <h2>Por norma</h2>{latest.map(e => <label key={e.id}>{e.standardId}: {e.percentage}% {e.status}<progress max="100" value={e.percentage} /></label>)}
      <h2>Por proceso</h2>{procs.map(([k, v]) => { const p = summarize(v, Object.fromEntries(v.map(i => [i.id, i.a]))); return <label key={k}>{k}: {p.percentage}% · {p.status}<progress max="100" value={p.percentage} /></label>; })}
      <h2>Distribución de respuestas</h2><p>Cumple: {total.counts.cumple} · Parcial: {total.counts.parcial} · No cumple: {total.counts.no_cumple} · No aplica: {total.counts.no_aplica} · Pendiente: {total.counts.pending}</p>
      <h2>Siguientes pasos ({gaps.length} brechas)</h2><ol>{gaps.map(g => <li key={g.id}>{g.code} {g.question} ({opts[g.answer]}). {g.action || 'Falta definir la acción de mejora'}</li>)}</ol>
      <h2>Historial</h2><table><thead><tr><th>Fecha</th><th>Norma</th><th>Evaluador</th><th>Cumplimiento</th><th>Reporte</th></tr></thead><tbody>{all.map(e => <tr key={e.id}><td>{new Date(e.date).toLocaleString('es-EC')}</td><td>{e.standardId}</td><td>{e.evaluator}</td><td>{e.percentage}%</td><td><button onClick={() => downloadPdf(e)}>Descargar PDF</button></td></tr>)}</tbody></table></>}</>;
}

function Admin({ data, send }) {
  const [std, setStd] = useState(null), [item, setItem] = useState(null), [editedUser, setEditedUser] = useState(null), [family, setFamily] = useState(null), [section, setSection] = useState(null);
  const del = (p, what) => confirm(`¿Eliminar ${what}?`) && send(p, null, 'DELETE');
  return <><h2>Usuarios</h2>{data.users.map(u => <p key={u.id}>{u.name}, {u.email}, {u.role} <button onClick={() => setEditedUser(u)}>Editar</button><button onClick={() => del('/users/' + u.id, u.email)}>Eliminar</button></p>)}
    <form key={editedUser?.id || 'new-user'} onSubmit={e => { send(editedUser ? '/users/' + editedUser.id : '/users', form(e), editedUser ? 'PUT' : 'POST'); e.target.reset(); setEditedUser(null); }}><F n="name" l="Nombre" v={editedUser?.name} /><F n="email" l="Correo" type="email" v={editedUser?.email} /><F n="password" l={editedUser ? 'Nueva contraseña (opcional)' : 'Contraseña'} type="password" minLength="8" required={!editedUser} /><Sel l="Rol" name="role" defaultValue={editedUser?.role || 'evaluador'}><option>evaluador</option><option>consultor</option><option>administrador</option></Sel><button>{editedUser ? 'Guardar usuario' : 'Crear usuario'}</button>{editedUser && <button type="button" onClick={() => setEditedUser(null)}>Cancelar</button>}</form>
    <h2>Familias</h2>{data.families.map(f => <p key={f.id}>{f.id}: {f.name} <button onClick={() => setFamily(f)}>Editar</button><button onClick={() => del('/families/' + f.id, f.name)}>Eliminar</button></p>)}
    <form key={family?.id || 'new-family'} onSubmit={e => { const f = form(e); send('/families/' + encodeURIComponent(f.id), f, 'PUT'); e.target.reset(); setFamily(null); }}><F n="id" l="Código de familia" v={family?.id} readOnly={!!family} /><F n="name" l="Nombre" v={family?.name} /><F n="description" l="Descripción" v={family?.description} required={false} /><button>Guardar familia</button>{family && <button type="button" onClick={() => setFamily(null)}>Cancelar</button>}</form>
    <h2>Normas</h2><Sel l="Editar" onChange={e => setStd(data.standards.find(s => s.id === e.target.value))}><option value="">Nueva norma</option>{data.standards.map(s => <option key={s.id}>{s.id}</option>)}</Sel>
    <form key={std?.id || 'n'} onSubmit={e => { const f = form(e); send('/standards/' + encodeURIComponent(f.id), f, 'PUT'); }}>{[['id', 'Código'], ['title', 'Título'], ['edition', 'Edición'], ['purpose', 'Propósito'], ['introduction', 'Introducción'], ['main_content', 'Contenido principal'], ['audience', 'Audiencia'], ['profiles', 'Perfiles relacionados'], ['related', 'Normas vinculadas'], ['sources', 'Fuentes consultadas'], ['category', 'Grupo'], ['access_type', 'Tipo de acceso'], ['official_url', 'Enlace oficial']].map(([n, l]) => <F key={n} n={n} l={l} v={std?.[n]} required={!['introduction', 'main_content', 'profiles', 'related', 'sources'].includes(n)} />)}<Sel l="Familia" name="family_id" defaultValue={std?.family_id || 'iso29110'}>{data.families.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}</Sel><button>Guardar norma</button>{std && <button type="button" onClick={() => del('/standards/' + std.id, std.id)}>Eliminar norma</button>}</form>
    <h2>Apartados y actividades</h2><ul>{data.sections.map(s => <li key={s.id}>{s.id}: {s.title} <button onClick={() => setSection(s)}>Editar</button><button onClick={() => del('/sections/' + s.id, s.title)}>Eliminar</button></li>)}</ul>
    <form key={section?.id || 'new-section'} onSubmit={e => { const f = form(e); send('/sections/' + encodeURIComponent(f.id), f, 'PUT'); e.target.reset(); setSection(null); }}><F n="id" l="Código del apartado" v={section?.id} readOnly={!!section} /><Sel l="Norma" name="standard_id" defaultValue={section?.standard_id}>{data.standards.map(s => <option key={s.id} value={s.id}>{s.id}</option>)}</Sel><F n="parent_id" l="Código de apartado superior (opcional)" v={section?.parent_id} required={false} /><F n="title" l="Nombre" v={section?.title} /><F n="sort_order" l="Orden" type="number" v={section?.sort_order ?? '0'} /><button>Guardar apartado</button>{section && <button type="button" onClick={() => setSection(null)}>Cancelar</button>}</form>
    <h2>Ítems</h2><Sel l="Editar" onChange={e => setItem(data.items.find(i => i.id === e.target.value))}><option value="">Nuevo ítem</option>{data.items.map(i => <option key={i.id} value={i.id}>{i.standard_id} {i.code}: {i.question}</option>)}</Sel>
    <form key={item?.id || 'i'} onSubmit={e => { const f = form(e); send('/items/' + (item?.id || Date.now()), f, 'PUT'); }}>{[['standard_id', 'Código de norma'], ['section_id', 'Código de apartado (opcional)'], ['code', 'Código'], ['question', 'Enunciado'], ['evidence', 'Evidencia esperada'], ['role', 'Rol']].map(([n, l]) => <F key={n} n={n} l={l} v={item?.[n]} required={!['section_id', 'evidence', 'role'].includes(n)} />)}<button>Guardar ítem</button>{item && <button type="button" onClick={() => del('/items/' + item.id, item.code)}>Eliminar ítem</button>}</form></>;
}
