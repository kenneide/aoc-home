import assert from 'node:assert/strict';
import {bank} from '../wiskunde/algebra-bank.mjs';
import {byId, fresh, next, restore} from '../wiskunde/algebra-session.mjs';

const bilingual = pair => {
  assert.equal(pair.length, 2);
  assert(pair.every(text => typeof text === 'string' && text.trim()));
  assert.notEqual(...pair);
};
const originals = bank.filter(q => !q.id.includes('-v1-'));
const variants = bank.filter(q => q.id.includes('-v1-'));
assert.equal(originals.length, 90);
assert.equal(variants.length, 60);
assert.equal(byId.size, bank.length);
assert.equal(new Set(bank.map(q => JSON.stringify(q.prompt))).size, bank.length);
assert.deepEqual(['1.1','1.2','1.3','1.4','1.5'].map(topic => originals.filter(q => q.topic === topic).length), [12,18,12,36,12]);
for (let group = 1; group <= 15; group++) {
  const questions = originals.filter(q => q.group === group);
  assert.deepEqual(questions.map(q => q.difficulty), ['direct','direct','standard','standard','combined','combined']);
  assert.equal(new Set(questions.map(q => JSON.stringify(q.prompt))).size, 6);
  for (const q of bank.filter(q => q.group === group)) {
    bilingual(q.instruction);
    if (q.prompt.text) bilingual(q.prompt.text);
    else assert(q.prompt.math);
    for (const part of q.parts) {
      if (part.prompt) bilingual(part.prompt);
      if (Array.isArray(part.unit)) bilingual(part.unit);
      for (const step of part.steps) {
        if (step.explanation) bilingual(step.explanation);
        assert(step.math);
      }
      const answer = part.steps.at(-1).math;
      if (group === 12) assert.match(answer, /^x\^\{-?\d+\}$/);
      if (group === 13) assert.doesNotMatch(answer, /\^\{-/);
      if (group >= 14) assert.match(answer, /^[1-9](?:\.\d+)?×10\^\{-?\d+\}$/);
    }
  }
}

const state = fresh();
const random = () => 0.42;
const seen = new Map();
for (let round = 0; round < 48; round++) {
  const topics = new Set();
  for (let i = 0; i < 5; i++) {
    next(state, random);
    const {topic} = byId.get(state.id);
    topics.add(topic);
    if (!seen.has(topic)) seen.set(topic, new Set());
    if (round < bank.filter(q => q.topic === topic).length) {
      assert(!seen.get(topic).has(state.id));
      seen.get(topic).add(state.id);
    }
  }
  assert.equal(topics.size, 5);
}
state.topic = '1.2';
next(state, random);
assert.equal(byId.get(state.id).topic, '1.2');
state.revealed = true;
const restored = restore(JSON.stringify({...state, marks:{[state.id]:'again'}, retry:[]}));
assert.deepEqual(restored, state);
next(restored);
assert.equal(restored.revealed, false);
assert.equal(byId.get(restored.id).topic, '1.2');
assert.deepEqual(restore('invalid'), fresh());
console.log('Checked 150 bilingual exercises, 48 mixed rounds and saved exercise state.');

// Evaluate the bank's small expression language without executing code.
function numeric(source, variables) {
  const clean = source.replace(/\s/gu, '').replaceAll('−','-');
  const tokens = clean.match(/⟦[^⟦⟧]*⟧|\^\{[^}]+\}|\d+(?:\.\d+)?|[a-z]|[()+\-·×÷]/gu) ?? [];
  assert.equal(tokens.join(''), clean, 'Unrecognised maths: ' + source);
  let i = 0;
  function atom() {
    const token = tokens[i++];
    if (token === '(') {
      const value = sum();
      assert.equal(tokens[i++], ')', 'Unbalanced brackets: ' + source);
      return value;
    }
    if (token?.startsWith('⟦')) {
      const [top,bottom] = token.slice(1,-1).split('¦');
      return numeric(top,variables) / numeric(bottom,variables);
    }
    if (/^\d/.test(token ?? '')) return Number(token);
    assert(Object.hasOwn(variables,token), 'Unrecognised term: ' + source);
    return variables[token];
  }
  function signed() {
    if (tokens[i] === '+' || tokens[i] === '-') return (tokens[i++] === '-' ? -1 : 1) * signed();
    const base = atom();
    return tokens[i]?.startsWith('^{') ? base ** numeric(tokens[i++].slice(2,-1),variables) : base;
  }
  function product() {
    let value = signed();
    while (i < tokens.length) {
      const token = tokens[i];
      if (token === '÷') { i++; value /= signed(); }
      else if (token === '·' || token === '×') { i++; value *= signed(); }
      else if (/^(?:[a-z\d(]|⟦)/u.test(token)) value *= signed();
      else break;
    }
    return value;
  }
  function sum() {
    let value = product();
    while (tokens[i] === '+' || tokens[i] === '-') value += (tokens[i++] === '-' ? -1 : 1) * product();
    return value;
  }
  const value = sum();
  assert.equal(i, tokens.length, 'Unexpected tokens: ' + source);
  assert(Number.isFinite(value), 'Non-finite test value: ' + source);
  return value;
}
const names = 'abmnpqxy';
const samples = [
  [2,3,5,7,11,13,17,19], [-3,2,-7,4,5,-2,3,-4],
  [0.5,-4,2.4,-3,1.3,1.7,-2.5,0.75],
].map(values => Object.fromEntries([...names].map((name,i) => [name,values[i]])));
function equalValue(actual, expected, context) {
  assert(Math.abs(actual - expected) <= Math.max(Math.abs(expected),Math.abs(actual),1e-10) * 1e-10,
    context + ': ' + actual + ' is not ' + expected);
}
let checkedSteps = 0;
for (const q of bank) for (const part of q.parts) {
  assert(part.steps.length >= 2, q.id + ' omits its calculation');
  for (const step of part.steps) {
    bilingual(step.explanation);
    if (Array.isArray(step.unit)) bilingual(step.unit);
    checkedSteps++;
  }
  if (q.group === 15) {
    let expected;
    for (const step of part.steps) {
      const actual = numeric(step.math,{});
      if (step.startsCalculation) expected = actual;
      else equalValue(actual,expected,q.id + ' ' + step.math);
    }
    continue;
  }
  const original = q.prompt.math ? q.prompt.math : (() => {
    const [amount,scale] = q.prompt.text[1].split(' ');
    return amount + '×' + (scale === 'million' ? '1000000' : '1000000000');
  })();
  const allowed = samples.filter(variables => q.restrictions.every(factor => numeric(factor,variables) !== 0));
  assert(allowed.length >= 2);
  for (const variables of allowed) {
    const expected = numeric(original,variables);
    for (const step of part.steps) equalValue(numeric(step.math,variables),expected,q.id + ' ' + step.math);
  }
}
assert(bank.find(q => q.id === '1.1-01-05').parts[0].steps.some(step => step.math === '3·x−3·2−2(x+5)'));
console.log('Checked equivalence across ' + checkedSteps + ' explicit worked steps.');
