export const topics = {
  mixed: ['Alles door elkaar', 'Mixed practice'],
  '1.1': ['Haakjes wegwerken', 'Expanding brackets'],
  '1.2': ['Herleiden van breuken', 'Simplifying algebraic fractions'],
  '1.3': ['Machten vermenigvuldigen, optellen en aftrekken', 'Multiplying, adding and subtracting terms with powers'],
  '1.4': ['Machten herleiden', 'Simplifying powers'],
  '1.5': ['De wetenschappelijke notatie', 'Scientific notation'],
};

const simplify = ['Herleid de uitdrukking.', 'Simplify the expression.'];
const collect = ['Neem gelijksoortige termen samen.', 'Collect like terms.'];
const distribute = ['Vermenigvuldig elke term in de haakjes met de factor ervoor, inclusief het teken.', 'Multiply every term in the brackets by the factor in front, including its sign.'];
const expand = ['Vermenigvuldig elke term uit het eerste paar haakjes met elke term uit het tweede. Werk een kwadraat uit als twee gelijke factoren.', 'Multiply each term in the first bracket by each term in the second. Expand a square as two identical factors.'];
const subtraction = ['Trek de hele tweede teller af. Het minteken geldt voor elke term.', 'Subtract the entire second numerator. The minus sign applies to every term.'];
const denominator = ['Maak de noemers gelijk. Vermenigvuldig teller en noemer met dezelfde factor.', 'Use a common denominator. Multiply each numerator and denominator by the same factor.'];
const cancel = ['Schrijf de gedeelde factor in teller en noemer en schrap die factor. Die mag niet nul zijn.', 'Write the common factor in the numerator and denominator and cancel it. It must be nonzero.'];
const addPowers = ['Tel exponenten op bij het vermenigvuldigen van machten met hetzelfde grondtal.', 'Add exponents when multiplying powers with the same base.'];
const powerPower = ['Vermenigvuldig de exponenten bij een macht van een macht.', 'Multiply the exponents for a power of a power.'];
const productPower = ['Verhef elke factor binnen de haakjes tot de gegeven macht. Een negatief grondtal geeft een positief resultaat bij een even exponent en een negatief resultaat bij een oneven exponent.', 'Raise each factor inside the brackets to the stated power. A negative base gives a positive result for an even exponent and a negative result for an odd exponent.'];
const dividePowers = ['Deel de coëfficiënten en trek per gelijk grondtal de exponent in de noemer af van die in de teller.', 'Divide the coefficients and, for each matching base, subtract the denominator exponent from the numerator exponent.'];
const reciprocal = ['Schrijf een macht met een negatieve exponent als het omgekeerde van de macht met een positieve exponent.', 'Rewrite a negative power as the reciprocal of the corresponding positive power.'];
const normalize = ['Schrijf het getal als een factor vanaf 1 en kleiner dan 10, maal een macht van 10.', 'Write the number as a factor from 1 up to but excluding 10, times a power of 10.'];
const scientific = ['Schrijf in wetenschappelijke notatie.', 'Write in scientific notation.'];
const groups = [
  [simplify, [distribute, collect], [
    ['3(x+4)','3x+12'],
    ['−(a−7)','−a+7'],
    ['4y(2y−3)','8y^2−12y'],
    ['−2b(3a−b)','−6ab+2b^2'],
    ['3(x−2)−2(x+5)','3x−6−2x−10','x−16'],
    ['−(2a−3b)+4(a−b)','−2a+3b+4a−4b','2a−b'],
  ]],
  [simplify, [expand, distribute, collect], [
    ['(x+2)(x+5)','x^2+5x+2x+10','x^2+7x+10'],
    ['(a−4)^2','a^2−4a−4a+16','a^2−8a+16'],
    ['(2p+q)(p−3q)','2p^2−6pq+pq−3q^2','2p^2−5pq−3q^2'],
    ['(3x−2)(x+4)','3x^2+12x−2x−8','3x^2+10x−8'],
    ['(x+3)^2−(x−2)(x+2)','(x^2+6x+9)−(x^2−4)','x^2+6x+9−x^2+4','6x+13'],
    ['(a+b)(a−b)−(a−2b)^2','(a^2−b^2)−(a^2−4ab+4b^2)','a^2−b^2−a^2+4ab−4b^2','4ab−5b^2'],
  ]],
  [simplify, [cancel, collect], [
    ['[12x^2|8x]','[(4x)·3x|(4x)·2]','[3x|2]',':x'],
    ['[15ab|5a]','[(5a)·3b|5a]','3b',':a'],
    ['[18p^3|24p]','[(6p)·3p^2|(6p)·4]','[3p^2|4]',':p'],
    ['[21m^2n|14mn]','[(7mn)·3m|(7mn)·2]','[3m|2]',':m,n'],
    ['[20a^2|5a]−7a','[(5a)·4a|5a]−7a','4a−7a','−3a',':a'],
    ['[8xy^2|12xy^2]+[1|3]','[(4xy^2)·2|(4xy^2)·3]+[1|3]','[2|3]+[1|3]','1',':x,y'],
  ]],
  [simplify, [denominator, subtraction, collect], [
    ['[a|7]+[2a|7]','[a+2a|7]','[3a|7]'],
    ['[p|3]−[p|5]','[5p|15]−[3p|15]','[5p−3p|15]','[2p|15]'],
    ['2+[x|5]','[10|5]+[x|5]','[10+x|5]'],
    ['[3|x]+[2|3x]','[9|3x]+[2|3x]','[11|3x]',':x'],
    ['[2a−1|3]−[a+2|4]','[4(2a−1)|12]−[3(a+2)|12]','[4(2a−1)−3(a+2)|12]','[8a−4−3a−6|12]','[5a−10|12]'],
    ['[a+1|2a]−[a−3|4a]','[2(a+1)|4a]−[a−3|4a]','[2(a+1)−(a−3)|4a]','[2a+2−a+3|4a]','[a+5|4a]',':a'],
  ]],
  [simplify, [
    ['Vermenigvuldig de tellers en de noemers. Bij delen vermenigvuldig je met het omgekeerde van de deler.', 'Multiply the numerators and denominators. For division, multiply by the reciprocal of the divisor.'], cancel,
  ], [
    ['[2x|3]·[3|5]','[2x·3|3·5]','[2x|5]'],
    ['[8a|3]÷4','[8a|3]·[1|4]','[8a|12]','[2a|3]'],
    ['[p+2|5]·[10p|3]','[10p(p+2)|15]','[2p(p+2)|3]'],
    ['[9x^2|4]÷(3x)','[9x^2|4]·[1|3x]','[9x^2|12x]','[3x|4]',':x'],
    ['[a+2|a]÷[a+2|5]','[a+2|a]·[5|a+2]','[5(a+2)|a(a+2)]','[5|a]',':a,a+2'],
    ['[b−3|2b]÷[b−3|b+1]','[b−3|2b]·[b+1|b−3]','[(b−3)(b+1)|2b(b−3)]','[b+1|2b]',':b,b+1,b−3'],
  ]],
  [simplify, [addPowers, collect], [
    ['3x^2·4x^3','12x^(2+3)','12x^5'],
    ['7a^2−2a^2','(7−2)a^2','5a^2'],
    ['−2ab^2·5a^3b','−10a^(1+3)b^(2+1)','−10a^4b^3'],
    ['8p^2q−3pq^2+2p^2q','(8+2)p^2q−3pq^2','10p^2q−3pq^2'],
    ['2x^2·3x−4x^2+x^3','6x^3−4x^2+x^3','7x^3−4x^2'],
    ['−3ab·2a+4ab^2+5a^2b','−6a^2b+4ab^2+5a^2b','−a^2b+4ab^2'],
  ]],
  [simplify, [distribute, collect], [
    ['2x(x+3)+x^2','2x^2+6x+x^2','3x^2+6x'],
    ['3a·2b−4ab','6ab−4ab','2ab'],
    ['−2p(p−2q)+pq','−2p^2+4pq+pq','−2p^2+5pq'],
    ['(2x)^2−3x(x−1)','4x^2−3x^2+3x','x^2+3x'],
    ['2ab(a−b)−a(3ab−2b^2)','2a^2b−2ab^2−3a^2b+2ab^2','−a^2b'],
    ['(a+b)^2−2a(a+b)','a^2+2ab+b^2−2a^2−2ab','b^2−a^2'],
  ]],
  [simplify, [powerPower, collect], [
    ['(x^2)^3+2x^6','x^6+2x^6','3x^6'],
    ['(a^3)^2−a^6','a^6−a^6','0'],
    ['(b^2)^4·b^3','b^8·b^3','b^11'],
    ['4(p^3)^2−(p^2)^3','4p^6−p^6','3p^6'],
    ['(x^2)^3·(x^3)^2−4x^12','x^6·x^6−4x^12','x^12−4x^12','−3x^12'],
    ['3(a^2)^4−2(a^4)^2+a^6','3a^8−2a^8+a^6','a^8+a^6'],
  ]],
  [simplify, [productPower, collect], [
    ['(3x)^2','3^2x^2','9x^2'],
    ['(−2a)^3','(−2)^3a^3','−8a^3'],
    ['(−3pq)^2','(−3)^2p^2q^2','9p^2q^2'],
    ['(2xy^2)^3','2^3x^3y^(2·3)','8x^3y^6'],
    ['(−2b)^4−(−2b)^3','16b^4−(−8b^3)','16b^4+8b^3'],
    ['−(−3a^2b)^2+(−2ab)^3','−9a^4b^2−8a^3b^3'],
  ]],
  [simplify, [productPower, addPowers, collect], [
    ['2(x^2)^3·x','2x^6·x','2x^7'],
    ['(2x^2)^3·x','8x^6·x','8x^7'],
    ['3(a^2)^2+(3a^2)^2','3a^4+9a^4','12a^4'],
    ['(−2p^2q)^2·3pq^2','4p^4q^2·3pq^2','12p^5q^4'],
    ['2(−3x^2)^2−(2x^2)^2','2·9x^4−4x^4','18x^4−4x^4','14x^4'],
    ['(2ab^2)^2·(−ab)−2(a^2b)^2','4a^2b^4·(−ab)−2a^4b^2','−4a^3b^5−2a^4b^2'],
  ]],
  [simplify, [dividePowers, collect], [
    ['[x^7|x^2]','x^(7−2)','x^5',':x'],
    ['[12a^6|3a^2]','4a^(6−2)','4a^4',':a'],
    ['[18a^5b^4|6a^2b]','3a^(5−2)b^(4−1)','3a^3b^3',':a,b'],
    ['[−20p^4q^3|5p^4q]','−4p^(4−4)q^(3−1)','−4q^2',':p,q'],
    ['[8x^5−2x^5|3x^2]','[6x^5|3x^2]','2x^(5−2)','2x^3',':x'],
    ['[3ab·4a^2b^2−2a^3b^3|5ab^2]','[12a^3b^3−2a^3b^3|5ab^2]','[10a^3b^3|5ab^2]','2a^2b',':a,b'],
  ]],
  [['Schrijf als één macht van x.', 'Write as a single power of x.'], [powerPower, addPowers, dividePowers], [
    ['x^3·x^4','x^(3+4)','x^7'],
    ['(x^2)^5','x^(2·5)','x^10'],
    ['[x^3|x^8]','x^(3−8)','x^-5',':x'],
    ['(x^3)^2·x^4','x^6·x^4','x^10'],
    ['[(x^2)^3·x^2|(x^3)^3]','[x^6·x^2|x^9]','[x^8|x^9]','x^-1',':x'],
    ['([x^2|x^5])^2·x^7','(x^-3)^2·x^7','x^-6·x^7','x^1',':x'],
  ]],
  [['Schrijf zonder negatieve exponenten.', 'Rewrite without negative exponents.'], [addPowers, reciprocal], [
    ['x^-4','[1|x^4]',':x'],
    ['3a^-2','[3|a^2]',':a'],
    ['p^-5·p^2','p^-3','[1|p^3]',':p'],
    ['2a^-3b^2','[2b^2|a^3]',':a'],
    ['(x^-2)^3·x^4','x^-6·x^4','x^-2','[1|x^2]',':x'],
    ['[6a^-3b^2|2ab^-2]','3a^-4b^4','[3b^4|a^4]',':a,b'],
  ]],
  [scientific, [normalize], [
    ['48000','4.8×10^4'],
    ['0.0062','6.2×10^-3'],
    ['{{ 7.35 miljoen | 7.35 million }}','7350000','7.35×10^6'],
    ['{{ 0.042 miljard | 0.042 billion }}','42000000','4.2×10^7'],
    ['0.000000083','8.3×10^-8'],
    ['{{ 1250 miljoen | 1250 million }}','1250000000','1.25×10^9'],
  ]],
];

// Plain-text bilingual prompts use {{ Dutch | English }}. Algebra uses
// [numerator|denominator], ^integer or ^(calculation), and :nonzero factors.
const maths = source => source
  .replace(/\[([^|]+)\|([^\]]+)\]/g, '⟦$1¦$2⟧')
  .replace(/\^(?:\(([^)]+)\)|(-?\d+))/g, (_, calculation, exponent) => `^{${calculation ?? exponent}}`);
const localized = source => source.slice(2, -2).split('|').map(s => s.trim());
const topicByGroup = ['1.1','1.1','1.2','1.2','1.2','1.3','1.3','1.4','1.4','1.4','1.4','1.4','1.4','1.5','1.5'];

function exercise(group, index, instruction, prompt, parts, restrictions = []) {
  const topic = topicByGroup[group - 1];
  return {
    id: `${topic}-${String(group).padStart(2,'0')}-0${index + 1}`,
    topic, group, difficulty: ['direct','standard','combined'][Math.floor(index / 2)],
    instruction, prompt, parts, restrictions: restrictions.map(maths),
  };
}

function explanation(group, index, position, count, defaults) {
  switch (group) {
    case 2: return defaults[position === 0 ? 0 : position === count - 1 ? 2 : 1];
    case 3: return position === 0 ? ['Splits teller en noemer in factoren.', 'Factor the numerator and denominator.'] : position === 1 ? cancel : collect;
    case 4:
      if (index === 0) return collect;
      return position === 0 ? denominator : position === count - 1 ? collect :
        position === 2 ? distribute : subtraction;
    case 5:
      if (position === 0) return defaults[0];
      if (position < count - 1) return ['Vermenigvuldig de tellers en de noemers.', 'Multiply the numerators and denominators.'];
      return cancel;
    case 6:
      if (position === count - 1 && index >= 3) return [
        'Neem alleen termen met precies dezelfde letters en exponenten samen. De andere termen blijven staan.',
        'Combine only terms with exactly the same letters and exponents. Leave the other terms separate.',
      ];
      return index === 1 || index === 3 ? collect : position === 0 ? addPowers : index <= 2 ?
      ['Reken de nieuwe exponenten uit.', 'Evaluate the new exponents.'] : collect;
    case 9: return position === 0 ? productPower : index === 4 ?
      ['Trek de negatieve term af door hem op te tellen.', 'Subtract the negative term by adding its opposite.'] :
      ['Reken de machten van de getallen en eventuele exponentberekeningen uit.', 'Evaluate the numerical powers and any exponent calculations.'];
    case 7: return position ? collect : index === 0 || index === 2 ? distribute : [
      'Werk eerst de producten en kwadraten uit. Let bij het wegwerken van haakjes op het teken.',
      'Expand the products and squares first. Keep track of the sign when removing brackets.',
    ];
    case 8: return position === 0 ? powerPower : index === 2 || (index === 4 && position === 1) ? addPowers : collect;
    case 10: return position === 0 ? ['Werk eerst de machten uit. Een factor buiten de haakjes behoudt zijn exponent.', 'Evaluate the powers first. A factor outside the brackets keeps its exponent.'] : index === 4 ? collect : addPowers;
    case 11: return index < 4 || position >= count - 2 ? dividePowers : index === 5 && position === 0 ? addPowers : collect;
    case 12: return index === 0 ? addPowers : index === 2 || (index === 5 && position === 0) || (index === 4 && position === count - 1) ? dividePowers : position === 0 || (index === 5 && position === 1) || index === 1 ? powerPower : addPowers;
    case 13: return position === count - 1 ? reciprocal : index === 4 && position === 0 ? powerPower : index === 5 ? dividePowers : addPowers;
    case 14: return position === count - 1 ? normalize : ['Schrijf de hoeveelheid eerst volledig uit.', 'Write out the full quantity first.'];
    default: return defaults[Math.min(position, defaults.length - 1)];
  }
}

export const bank = groups.flatMap(([instruction, explanations, rows], g) => rows.map(([source, ...lines], index) => {
  const restrictions = lines.at(-1).startsWith(':') ? lines.pop().slice(1).split(',') : [];
  const group = g + 1;
  return exercise(group, index, instruction,
    source.startsWith('{{') ? {text: localized(source)} : {math: maths(source)}, [{
      steps: lines.map((line, position) => ({
        explanation: explanation(group, index, position, lines.length, explanations),
        math: maths(line),
      })),
    }], restrictions);
}));

const problems = [
  [['Een pomp vult een zwemvijver met 240 liter water per minuut. Hoeveel liter pompt hij in 350 minuten?', 'A pump fills a swimming pond at 240 litres per minute. How many litres does it pump in 350 minutes?'],
    [[['Vermenigvuldig het aantal liters per minuut met het aantal minuten.', 'Multiply the litres per minute by the number of minutes.'], '240×350=84000', '8.4×10^4', 'L']]],
  [['Een machine drukt 3200 stickers per uur. Hoeveel stickers drukt die in 150 uur?', 'A machine prints 3,200 stickers per hour. How many stickers does it print in 150 hours?'],
    [[['Vermenigvuldig het aantal per uur met het aantal uren.', 'Multiply the number per hour by the number of hours.'], '3200×150=480000', '4.8×10^5', 'stickers']]],
  [['Een regenton bevat 0.036 m³ water. Hoeveel liter is dat? Gebruik 1 m³ = 1000 L.', 'A rain barrel holds 0.036 m³ of water. How many litres is that? Use 1 m³ = 1,000 L.'],
    [[['Vermenigvuldig het volume in kubieke meters met 1000.', 'Multiply the volume in cubic metres by 1,000.'], '0.036×1000=36', '3.6×10^1', 'L']]],
  [['Van 2.4 miljoen zaden ontkiemt 7.5%. Hoeveel zaden ontkiemen?', 'Of 2.4 million seeds, 7.5% germinate. How many seeds germinate?'],
    [[['Schrijf het percentage als decimaal getal en vermenigvuldig met het totaal.', 'Write the percentage as a decimal and multiply by the total.'], ['7.5÷100=0.075', '2400000×0.075=180000'], '1.8×10^5', ['zaden','seeds']]]],
  [['Een drukker verdeelt 0.84 liter inkt gelijkmatig over 1200 kaarten. Gebruik 1 L = 1000 mL.', 'A printer divides 0.84 litres of ink equally among 1,200 cards. Use 1 L = 1,000 mL.'],
    [[['Zet liters om naar milliliters door met 1000 te vermenigvuldigen.', 'Convert litres to millilitres by multiplying by 1,000.'], '0.84×1000=840', '8.4×10^2', 'mL', ['Hoeveel milliliter inkt gebruikt de drukker in totaal?', 'How many millilitres of ink does the printer use in total?']],
     [['Deel het totale aantal milliliters door het aantal kaarten.', 'Divide the total number of millilitres by the number of cards.'], '840÷1200=0.7', '7×10^-1', ['mL per kaart','mL per card'], ['Hoeveel milliliter inkt zit er op één kaart?', 'How many millilitres of ink are on one card?']]]],
  [['Een pomp in een buurttuin levert 0.024 m³ water per minuut en draait 125 minuten. De tuinders gebruiken 4% van dat water voor de bloemen. Gebruik 1 m³ = 1000 L.', 'A pump in a community garden supplies 0.024 m³ of water per minute and runs for 125 minutes. The gardeners use 4% of that water for the flowers. Use 1 m³ = 1,000 L.'],
    [[['Vermenigvuldig eerst het aantal kubieke meters per minuut met het aantal minuten. Vermenigvuldig daarna met 1000 om liters te krijgen.', 'First multiply the cubic metres per minute by the number of minutes. Then multiply by 1,000 to get litres.'], ['0.024×125=3', '3×1000=3000'], '3×10^3', 'L', ['Hoeveel liter levert de pomp in totaal?', 'How many litres does the pump supply in total?']],
     [['Deel 4 door 100 en vermenigvuldig het totale aantal liters met die factor.', 'Divide 4 by 100 and multiply the total number of litres by that factor.'], ['4÷100=0.04', '3000×0.04=120'], '1.2×10^2', 'L', ['Hoeveel liter gebruiken de tuinders voor de bloemen?', 'How many litres do the gardeners use for the flowers?']]]],
];

bank.push(...problems.map(([text, parts], index) => exercise(15, index, scientific, {text},
  parts.map(([explanation, calculations, answer, unit, prompt], partIndex) => ({
    prompt, unit, steps: [
      ...[].concat(calculations).map((line, i) => ({ explanation: i === 0 ? explanation : index === 5 && partIndex === 0 ?
        ['Vermenigvuldig het aantal kubieke meters met 1000.', 'Multiply the number of cubic metres by 1,000.'] :
        ['Vermenigvuldig het totaal met de decimale factor.', 'Multiply the total by the decimal factor.'], math: maths(line) })),
      {explanation: normalize, math: maths(answer)},
    ],
  })),
)));

// Keep parameter values in the IDs. Adding values doesn't change existing links.
function variation(group, parameters, expressions, explanations) {
  const instruction = group === 14 ? scientific : simplify;
  const [source, ...lines] = expressions.map(maths);
  const question = exercise(group, 2, instruction, {math: source}, [{
    steps: lines.map((math, i) => ({math, explanation: explanations[i]})),
  }]);
  question.id = `${question.topic}-${String(group).padStart(2, '0')}-v1-${parameters.join('-')}`;
  return question;
}

const signedConstant = n => n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '';

for (const a of [2, 4, 5]) {
  for (const b of [3, 6, 7, 8]) {
    bank.push(
      variation(1, [a,b], [`${a}(x−${b})−(x+${a})`,
        `${a}x−${a*b}−x−${a}`, `${a-1 === 1 ? '' : a-1}x−${a*(b+1)}`],
      [distribute, collect]),
      variation(4, [a,b], [`[x+${a}|${b}]−[x+${b}|${2*b}]`,
        `[2(x+${a})|${2*b}]−[x+${b}|${2*b}]`,
        `[2x+${2*a}−x−${b}|${2*b}]`,
        `[x${signedConstant(2*a-b)}|${2*b}]`],
      [denominator, subtraction, collect]),
      variation(6, [a,b], [`${a}x^2·${b}x−${a}x^3+${b}x^2`,
        `${a*b}x^3−${a}x^3+${b}x^2`, `${a*(b-1)}x^3+${b}x^2`],
      [addPowers, collect]),
      variation(9, [a,b], [`(−${a}x^${b})^3`, `(−${a})^3x^(${b}·3)`,
        `−${a**3}x^${3*b}`],
      [productPower, ['Reken de machten uit.', 'Evaluate the powers.']]),
      variation(14, [a,b], [`0.${'0'.repeat(b-1)}${a}7`, `${a}.7×10^-${b}`],
      [normalize]),
    );
  }
}
