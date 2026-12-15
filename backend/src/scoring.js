// Reglas de la guía: sección 4.5 y Tabla 4. Compartido por API e interfaz.
export function summarize(items, answers) {
  const counts = { cumple: 0, parcial: 0, no_cumple: 0, no_aplica: 0, pending: 0 };
  let sinEvidencia = 0;
  for (const item of items) {
    const a = answers[item.id];
    if (!a?.answer) { counts.pending++; continue; }
    counts[a.answer]++;
    if (a.answer === 'cumple' && !a.evidence_note?.trim() && !a.link?.trim() && !a.file) sinEvidencia++;
  }
  const applicable = items.length - counts.no_aplica;
  const raw = applicable ? (counts.cumple + 0.5 * counts.parcial) * 100 / applicable : 0;
  const percentage = Math.round(raw * 100) / 100;
  return { counts, percentage, status: statusFor(raw, counts, items.length, sinEvidencia), applicable, evaluated: items.length - counts.pending };
}
function statusFor(p, counts, total, sinEvidencia) {
  if (total > 0 && counts.no_aplica === total) return 'No aplica';
  if (counts.pending === total) return 'No iniciado';
  if (p < 40) return 'En inicio';
  if (p < 80) return 'En progreso';
  if (p < 100 || sinEvidencia) return 'Casi conforme';
  return 'Conforme';
}
