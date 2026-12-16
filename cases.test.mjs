import test from 'node:test';
import assert from 'node:assert/strict';
import {cases, judge, record} from './cases.mjs';
test('evidence reproduces all three solutions', () => {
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