import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resume, start, step, stepInto, stepOut, type Program } from './engine.ts';

const program: Program = {
  main: {
    id: 'main', name: 'main', file: 'main.ts',
    lines: [
      { code: 'main() {' },
      { code: 'a()', run: true, into: 'a' },
      { code: '' },
      { code: 'b()', run: true },
      { code: '}' },
    ],
  },
  a: {
    id: 'a', name: 'a', file: 'a.ts',
    lines: [{ code: 'a() {' }, { code: 'one', run: true }, { code: 'two', run: true }, { code: '}' }],
  },
};
const at = (fn: string, line: number) => ({ fn, line });

test('starts on the first line that runs', () => {
  assert.deepEqual(start(program, 'main'), [at('main', 1)]);
});
test('step goes over calls and skips blank lines, then exits', () => {
  const s = step(program, start(program, 'main'));
  assert.deepEqual(s, [at('main', 3)]);
  assert.deepEqual(step(program, s), []);
  assert.deepEqual(step(program, []), []);
});
test('step into pushes a frame, its end returns to the caller’s next line', () => {
  let s = stepInto(program, start(program, 'main'));
  assert.deepEqual(s, [at('main', 1), at('a', 1)]);
  s = step(program, s);
  assert.deepEqual(s, [at('main', 1), at('a', 2)]);
  assert.deepEqual(step(program, s), [at('main', 3)]);
});
test('step into a line that calls nothing is a plain step', () => {
  assert.deepEqual(stepInto(program, [at('main', 3)]), []);
});
test('step out leaves the function', () => {
  assert.deepEqual(stepOut(program, [at('main', 1), at('a', 1)]), [at('main', 3)]);
});
test('continue stops at breakpoints, also inside calls, and otherwise runs to the end', () => {
  const s = start(program, 'main');
  assert.deepEqual(resume(program, s, new Set(['main:3'])), [at('main', 3)]);
  assert.deepEqual(resume(program, s, new Set(['a:2'])), [at('main', 1), at('a', 2)]);
  assert.deepEqual(resume(program, s, new Set()), []);
  assert.deepEqual(resume(program, [], new Set()), []);
});
