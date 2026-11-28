import {bank, topics} from './algebra-bank.mjs';

export const key = 'aoc-wiskunde-algebra-v1';
export const byId = new Map(bank.map(question => [question.id, question]));
const families = Object.keys(topics).filter(topic => topic !== 'mixed');
const idsByTopic = Object.fromEntries(families.map(topic =>
  [topic, bank.filter(question => question.topic === topic).map(question => question.id)]));
export const fresh = () => ({topic:'mixed', id:null, revealed:false, round:[], decks:{}});

function shuffle(values, random) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function next(state, random = Math.random) {
  const previous = state.id;
  state.revealed = false;
  if (state.topic === 'mixed' && !state.round.length) {
    state.round = shuffle(families, random);
    if (state.round.at(-1) === byId.get(previous)?.topic) state.round.unshift(state.round.pop());
  }
  const family = state.topic === 'mixed' ? state.round.pop() : state.topic;
  if (!state.decks[family]?.length) {
    state.decks[family] = shuffle(idsByTopic[family], random);
    if (state.decks[family].at(-1) === previous) state.decks[family].unshift(state.decks[family].pop());
  }
  state.id = state.decks[family].pop();
}

export function restore(raw) {
  try {
    const saved = JSON.parse(raw);
    const state = fresh();
    const validList = (list, predicate) => Array.isArray(list) && list.every(predicate);
    if (!saved || !Object.hasOwn(topics, saved.topic)) return state;
    state.topic = saved.topic;
    if (validList(saved.round, topic => families.includes(topic))) state.round = [...new Set(saved.round)];
    for (const topic of families) {
      const deck = saved.decks?.[topic];
      if (validList(deck, id => byId.get(id)?.topic === topic)) state.decks[topic] = [...new Set(deck)];
    }
    if (byId.has(saved.id) && (state.topic === 'mixed' || byId.get(saved.id).topic === state.topic)) {
      state.id = saved.id;
      state.revealed = saved.revealed === true;
    }
    return state;
  } catch {
    return fresh();
  }
}
