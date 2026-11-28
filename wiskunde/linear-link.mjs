// Share the generated inputs so a link survives changes to the generator.
// Validate URL input before passing it to lesson or graph rendering.
const integer = (n, min = -10000, max = 10000) => Number.isInteger(n) && n >= min && n <= max;
const pair = value => Array.isArray(value) && value.length === 2 &&
  integer(value[0]) && integer(value[1], 1, 12);
const line = value => value && pair(value.m) && pair(value.b);
const lines = (value, min, max) => Array.isArray(value) && integer(value.length, min, max) && value.every(line);
const setting = p => integer(p.setting, 0, 2);
const positive = n => integer(n, 1);

const fields = {
  plot: ['lines'],
  points: ['l','points','x'],
  compare: ['lines'],
  read: ['dx','dy','lines'],
  parallel: ['l','x','y'],
  intersection: ['lines'],
  balance: ['stage','x','a','b','c','d','reverse'],
  context: ['setting','b','rate','changeRate','changed'],
  word: ['kind','shift','gap','total','askOlder','setting','b','rate'],
};
const valid = {
  plot: p => lines(p.lines, 2, 3),
  points: p => line(p.l) && integer(p.x) && Array.isArray(p.points) && p.points.length === 3 &&
    p.points.every(point => Array.isArray(point) && point.length === 2 && point.every(n => integer(n))),
  compare: p => lines(p.lines, 4, 4),
  read: p => lines(p.lines, 1, 2) && positive(p.dx) && positive(p.dy),
  parallel: p => line(p.l) && integer(p.x) && integer(p.y) && p.y * p.l.b[1] * p.l.m[1] !==
    p.l.m[0] * p.x * p.l.b[1] + p.l.b[0] * p.l.m[1],
  intersection: p => lines(p.lines, 2, 2) && p.lines[0].m[0] * p.lines[1].m[1] !== p.lines[1].m[0] * p.lines[0].m[1],
  balance: p => integer(p.stage, 0, 3) && integer(p.x, -9, 12) &&
    integer(p.a, -5, 5) && p.a !== 0 && integer(p.b, -9, 9) &&
    integer(p.c, -4, 4) && p.c !== p.a && integer(p.d, 2, 5) && typeof p.reverse === 'boolean',
  context: p => setting(p) && positive(p.b) && positive(p.rate) && positive(p.changed) &&
    typeof p.changeRate === 'boolean',
  word: p => positive(p.total) && (p.kind === 'age' ?
    integer(p.shift) && positive(p.gap) && typeof p.askOlder === 'boolean' :
    p.kind === 'duration' && setting(p) && positive(p.b) && positive(p.rate) && p.total > p.b),
};

export function encodeLinear(p) {
  return '1.' + btoa(JSON.stringify([p.family, ...fields[p.family].map(key => p[key])]))
    .replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

export function decodeLinear(value) {
  if (!value || value.length > 700 || !/^1\.[\w-]+$/.test(value)) return null;
  try {
    const [family, ...values] = JSON.parse(atob(value.slice(2).replace(/-/g, '+').replace(/_/g, '/')));
    if (!Object.hasOwn(fields, family) || fields[family].length !== values.length) return null;
    const p = {family};
    fields[family].forEach((key, i) => {
      if (values[i] !== null) p[key] = values[i];
    });
    return valid[family](p) ? p : null;
  } catch {
    return null;
  }
}
