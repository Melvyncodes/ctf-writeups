import test from 'node:test';
import assert from 'node:assert/strict';
import {cases, judge, record} from './cases.mjs';
test('evidence reproduces the original three solutions', () => {
  const digits = cases[0].evidence.split('\n')[1].trim().split(/\s+/).map(Number);
  assert.equal(String.fromCharCode(...digits), cases[0].solution);
  const arrivals = cases[1].evidence.split('\n').slice(1).map(row => {
    const [label, time, offset] = row.split(/\s+/);
    return [Date.parse('2026-01-01T' + time + ':00' + offset), label];
  });
  assert.equal(arrivals.sort((a,b) => b[0]-a[0])[0][1], cases[1].solution);
  const parts = cases[2].evidence.split('\n').slice(1).map(row => row.split(/\s+/));
  assert.equal(parts.sort((a,b) => a[1]-b[1]).map(row => row.at(-1)).join(''), cases[2].solution);
});
test('answers tolerate spaces and case', () => assert.equal(judge(cases[0], ' moth '), 'correct'));
test('empty and incorrect submissions differ', () => {
  assert.equal(judge(cases[0], ' '), 'empty');
  assert.equal(judge(cases[1], 'IRIS'), 'retry');
});
test('only distinct correct findings count', () => {
  const old = new Set([0]);
  assert.deepEqual([...record(old, 0, 'correct')], [0]);
  assert.deepEqual([...record(old, 1, 'retry')], [0]);
  assert.deepEqual([...record(old, 1, 'correct')], [0,1]);
  assert.equal(old.size, 1);
});
test('ledger entries expose exactly one duplicate', () => {
  const rows = cases[3].evidence.split('\n').slice(1).map(s => s.split(/\s+/).at(-1));
  assert.deepEqual([...new Set(rows.filter((x,i) => rows.indexOf(x) !== i))], [cases[3].solution]);
});
test('the return register leaves exactly one unmatched checkout', () => {
  const rows = cases[4].evidence.split('\n').slice(1).map(s => s.split(/\s+/));
  const pending = new Set();
  for (const [event, label] of rows) {
    if (event === 'CHECKOUT') pending.add(label);
    else pending.delete(label);
  }
  assert.deepEqual([...pending], [cases[4].solution]);
});
test('overlay code respects the printed cell order', () => {
  const lines = cases[5].evidence.split('\n');
  const rows = Object.fromEntries(lines.slice(1,5).map(line => {
    const [name,...cells] = line.trim().split(/\s+/);
    return [name,cells];
  }));
  const keys = lines.at(-1).split(': ')[1].split(' ');
  assert.equal(keys.map(([row,col]) => rows[row][Number(col)-1]).join(''), cases[5].solution);
});
test('audit filters jointly identify one entry', () => {
  const rows = cases[6].evidence.split('\n').slice(1,5).map(s => s.split(/\s+/));
  assert.deepEqual(rows.filter(([,box,shelf,pieces]) => box==='9' && shelf==='C' && pieces==='3').map(([x])=>x), [cases[6].solution]);
});
test('all seven cases are distinct, with hints and full write-ups', () => {
  assert.equal(cases.length,7);
  assert.equal(new Set(cases.map(x=>x.title)).size,cases.length);
  for (const entry of cases) {
    assert.ok(entry.hint && entry.steps.length >= 3);
    assert.equal(judge(entry, ' ' + entry.solution.toLowerCase() + ' '), 'correct');
  }
});
