export function writeMath(target, text) {
  for(const chunk of text.split(/(⟦[^⟦⟧]+⟧)/g)){
    if(!chunk.startsWith('⟦')) { target.append(chunk); continue; }
    const ns='http://www.w3.org/1998/Math/MathML';
    const math=document.createElementNS(ns,'math');
    const stack=document.createElementNS(ns,'mfrac');
    for(const value of chunk.slice(1,-1).split('¦')){
      const token=document.createElementNS(ns,'mtext');
      token.textContent=value;
      stack.append(token);
    }
    math.append(stack);
    target.append(math);
  }
}

// Algebra uses the same fraction markers, with ^{...} for superscripts.
export function algebraMath(target, source, lang) {
  const ns = 'http://www.w3.org/1998/Math/MathML';
  const node = (name, ...children) => {
    const element = document.createElementNS(ns, name);
    element.append(...children);
    return element;
  };
  function row(input) {
    const tokens = input.match(/⟦[^⟦⟧]+⟧|\^\{[^}]+\}|\d+(?:\.\d+)?|[a-zA-Z]|[^\s]/gu) ?? [];
    const groups = [[]];
    for (const token of tokens) {
      const parts = groups.at(-1);
      if (token === '(') {
        groups.push([node('mo', token)]);
      } else if (token === ')') {
        parts.push(node('mo', token));
        groups.pop();
        groups.at(-1).push(node('mrow', ...parts));
      } else if (token.startsWith('⟦')) {
        parts.push(node('mfrac', ...token.slice(1,-1).split('¦').map(row)));
      } else if (token.startsWith('^{')) {
        parts.push(node('msup', parts.pop(), row(token.slice(2,-1))));
      } else if (/^\d/.test(token)) {
        parts.push(node('mn', lang === 'nl' ? token.replace('.', ',') : token));
      } else {
        parts.push(node(/[a-zA-Z]/.test(token) ? 'mi' : 'mo', token === '-' ? '−' : token));
      }
    }
    return node('mrow', ...groups[0]);
  }
  target.append(node('math', row(source)));
}
