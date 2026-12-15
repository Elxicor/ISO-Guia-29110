import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from '../src/scoring.js';
const items = n => Array.from({ length: n }, (_, i) => ({ id: i }));
const fill = (...v) => Object.fromEntries(v.map((answer, i) => [i, { answer, evidence_note: 'acta' }]));
const run = (n, ...v) => summarize(items(n), fill(...v));

test('sin respuestas: No iniciado', () => assert.equal(run(5).status, 'No iniciado'));
test('parcial vale la mitad y No aplica se excluye', () => assert.equal(run(3, 'cumple', 'parcial', 'no_aplica').percentage, 75));
test('los pendientes cuentan en el total', () => assert.equal(run(4, 'cumple').percentage, 25));
test('límites de la Tabla 4', () => {
  assert.equal(run(5, 'cumple').status, 'En inicio');
  assert.equal(run(5, 'cumple', 'cumple').status, 'En progreso');
  assert.equal(run(5, 'cumple', 'cumple', 'cumple', 'cumple').status, 'Casi conforme');
  assert.equal(run(1, 'cumple').status, 'Conforme');
});
test('100 % sin evidencia no es Conforme', () =>
  assert.equal(summarize(items(1), { 0: { answer: 'cumple' } }).status, 'Casi conforme'));
test('el estado usa el porcentaje sin redondear', () => {
  const result = run(201, ...Array(80).fill('cumple'));
  assert.equal(result.status, 'En inicio');
  assert.equal(result.percentage, 39.8);
});
test('todos no aplicables se excluyen', () => {
  const result = run(2, 'no_aplica', 'no_aplica');
  assert.equal(result.status, 'No aplica');
  assert.equal(result.applicable, 0);
});
test('un enlace o archivo adjunto cuenta como evidencia', () => {
  assert.equal(summarize(items(1), { 0: { answer: 'cumple', link: 'https://example.org/acta' } }).status, 'Conforme');
  assert.equal(summarize(items(1), { 0: { answer: 'cumple', file: 'data:application/pdf;base64,AA==' } }).status, 'Conforme');
});
