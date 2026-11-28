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
