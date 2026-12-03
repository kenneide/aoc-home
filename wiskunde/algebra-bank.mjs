export const topics = {
  mixed: ['Alles door elkaar', 'Mixed practice'],
  '1.1': ['Haakjes wegwerken', 'Expanding brackets'],
  '1.2': ['Herleiden van breuken', 'Simplifying algebraic fractions'],
  '1.3': ['Machten vermenigvuldigen, optellen en aftrekken', 'Multiplying, adding and subtracting terms with powers'],
  '1.4': ['Machten herleiden', 'Simplifying powers'],
  '1.5': ['De wetenschappelijke notatie', 'Scientific notation'],
};

const simplify = ['Herleid de uitdrukking.', 'Simplify the expression.'];
const scientific = ['Schrijf in wetenschappelijke notatie.', 'Write in scientific notation.'];
const stepText = {
  d: ["Vermenigvuldig de factor met elke term in de haakjes. Neem het teken mee.", "Multiply the factor by each term in the brackets. Keep each sign."],
  s: ["Werk het minteken uit: vermenigvuldig elke term met −1.", "Apply the minus sign: multiply every term by −1."],
  q: ["Schrijf een kwadraat als twee gelijke haakjes.", "Write the square as two identical brackets."],
  k: ["Zet de coëfficiënten van gelijksoortige termen bij elkaar. Tel ook losse getallen bij elkaar op.", "Group the coefficients of like terms. Group any constant terms too."],
  f: ["Schrijf de gemeenschappelijke factor zichtbaar in teller en noemer.", "Show the common factor in the numerator and denominator."],
  c: ["Schrap dezelfde factor boven en onder de breukstreep. De factor mag niet nul zijn.", "Cancel the same factor from numerator and denominator. It must not be zero."],
  l: ["Schrijf een gelijkwaardige breuk: vermenigvuldig teller en noemer met dezelfde factor.", "Write an equivalent fraction: multiply numerator and denominator by the same factor."],
  l1: ["Schrijf het hele getal als een breuk met noemer 1.", "Write the whole number as a fraction with denominator 1."],
  n: ["Zet de tellers op één breukstreep. Bij aftrekken gaat het om de hele tweede teller.", "Put the numerators over a single bar. Subtract the entire second numerator."],
  m: ["Vermenigvuldig de tellers met elkaar en de noemers met elkaar.", "Multiply the numerators together and the denominators together."],
  r: ["Delen is vermenigvuldigen met het omgekeerde van de deler.", "To divide, multiply by the reciprocal of the divisor."],
  p: ["Vermenigvuldig de getallen. Tel bij gelijke grondtallen de exponenten op. Eén losse letter heeft exponent 1.", "Multiply the numbers. Add exponents for matching bases. A single letter has exponent 1."],
  h: ["Vermenigvuldig de exponenten bij een macht van een macht.", "For a power of a power, multiply the exponents."],
  t: ["Verhef elke factor binnen de haakjes tot de gegeven macht.", "Raise each factor inside the brackets to the stated power."],
  v: ["Deel de coëfficiënten. Trek bij gelijke grondtallen de exponent in de noemer af van die in de teller.", "Divide the coefficients. For matching bases, subtract the denominator exponent from the numerator exponent."],
  z: ["Een niet-nul grondtal tot de macht 0 is 1.", "A nonzero base raised to the power 0 is 1."],
  i: ["Een negatieve exponent betekent delen door de macht met de positieve exponent.", "A negative exponent means dividing by the power with the corresponding positive exponent."],
  w: ["Schrijf de plaatswaarde als een vermenigvuldiging of een deling.", "Write the place value as a multiplication or division."],
  u: ["Reken de getallen en exponenten uit en vereenvoudig.", "Work out the numbers and exponents, then simplify."],
  a: ["Schrijf de uitkomst.", "Write the result."],
  e: ["Gebruik een getal vanaf 1 en kleiner dan 10, maal een macht van 10.", "Use a number from 1 up to but excluding 10, times a power of 10."],
};

// Each recipe is a chain in the form rule~expression;rule~expression.
// Keep the intermediate expressions explicit; never infer a step from the answer.
const groups = [
  // Een factor over één of meer haakjes verdelen
  [simplify, [
    ["3(x+4)", "d~3·x+3·4;a~3x+12"],
    ["−(a−7)", "s~(−1)·a+(−1)·(−7);a~−a+7"],
    ["4y(2y−3)", "d~4y·2y+4y·(−3);p~(4·2)y^(1+1)−(4·3)y;a~8y^2−12y"],
    ["−2b(3a−b)", "d~(−2b)·3a+(−2b)·(−b);p~(−2·3)ab+(−2)·(−1)b^(1+1);a~−6ab+2b^2"],
    ["3(x−2)−2(x+5)", "d~3·x−3·2−2(x+5);u~3x−6−2(x+5);d~3x−6+(−2)·x+(−2)·5;u~3x−6−2x−10;k~(3−2)x+(−6−10);a~x−16"],
    ["−(2a−3b)+4(a−b)", "s~(−1)·2a+(−1)·(−3b)+4(a−b);u~−2a+3b+4(a−b);d~−2a+3b+4·a−4·b;u~−2a+3b+4a−4b;k~(−2+4)a+(3−4)b;a~2a−b"],
  ]],
  // Twee haakjes of een kwadraat uitwerken
  [simplify, [
    ["(x+2)(x+5)", "d~x·x+x·5+2·x+2·5;u~x^2+5x+2x+10;k~x^2+(5+2)x+10;a~x^2+7x+10"],
    ["(a−4)^2", "q~(a−4)(a−4);d~a·a+a·(−4)+(−4)·a+(−4)·(−4);u~a^2−4a−4a+16;k~a^2+(−4−4)a+16;a~a^2−8a+16"],
    ["(2p+q)(p−3q)", "d~2p·p+2p·(−3q)+q·p+q·(−3q);u~2p^2−6pq+pq−3q^2;k~2p^2+(−6+1)pq−3q^2;a~2p^2−5pq−3q^2"],
    ["(3x−2)(x+4)", "d~3x·x+3x·4+(−2)·x+(−2)·4;u~3x^2+12x−2x−8;k~3x^2+(12−2)x−8;a~3x^2+10x−8"],
    ["(x+3)^2−(x−2)(x+2)", "q~(x+3)(x+3)−(x−2)(x+2);d~(x·x+x·3+3·x+3·3)−(x·x+x·2−2·x−2·2);u~(x^2+3x+3x+9)−(x^2+2x−2x−4);k~(x^2+(3+3)x+9)−(x^2+(2−2)x−4);u~(x^2+6x+9)−(x^2−4);s~x^2+6x+9+(−1)·x^2+(−1)·(−4);u~x^2+6x+9−x^2+4;k~(1−1)x^2+6x+(9+4);a~6x+13"],
    ["(a+b)(a−b)−(a−2b)^2", "q~(a+b)(a−b)−(a−2b)(a−2b);d~(a·a−a·b+b·a−b·b)−(a·a−a·2b−2b·a+(−2b)·(−2b));u~(a^2−ab+ab−b^2)−(a^2−2ab−2ab+4b^2);k~(a^2+(−1+1)ab−b^2)−(a^2+(−2−2)ab+4b^2);u~(a^2−b^2)−(a^2−4ab+4b^2);s~a^2−b^2+(−1)·a^2+(−1)·(−4ab)+(−1)·4b^2;u~a^2−b^2−a^2+4ab−4b^2;k~(1−1)a^2+4ab+(−1−4)b^2;a~4ab−5b^2"],
  ]],
  // Gemeenschappelijke factoren schrappen
  [simplify, [
    ["[12x^2|8x]", "f~[(4x)·3x|(4x)·2];c~[3x|2]", ":x"],
    ["[15ab|5a]", "f~[(5a)·3b|(5a)·1];c~[3b|1];a~3b", ":a"],
    ["[18p^3|24p]", "f~[(6p)·3p^2|(6p)·4];c~[3p^2|4]", ":p"],
    ["[21m^2n|14mn]", "f~[(7mn)·3m|(7mn)·2];c~[3m|2]", ":m,n"],
    ["[20a^2|5a]−7a", "f~[(5a)·4a|(5a)·1]−7a;c~4a−7a;k~(4−7)a;a~−3a", ":a"],
    ["[8xy^2|12xy^2]+[1|3]", "f~[(4xy^2)·2|(4xy^2)·3]+[1|3];c~[2|3]+[1|3];n~[2+1|3];u~[3|3];a~1", ":x,y"],
  ]],
  // Breuken optellen en aftrekken
  [simplify, [
    ["[a|7]+[2a|7]", "n~[a+2a|7];k~[(1+2)a|7];a~[3a|7]"],
    ["[p|3]−[p|5]", "l~[p·5|3·5]−[p·3|5·3];u~[5p|15]−[3p|15];n~[5p−3p|15];k~[(5−3)p|15];a~[2p|15]"],
    ["2+[x|5]", "l1~[2|1]+[x|5];l~[2·5|1·5]+[x|5];u~[10|5]+[x|5];n~[10+x|5]"],
    ["[3|x]+[2|3x]", "l~[3·3|x·3]+[2|3x];u~[9|3x]+[2|3x];n~[9+2|3x];a~[11|3x]", ":x"],
    ["[2a−1|3]−[a+2|4]", "l~[(2a−1)·4|3·4]−[(a+2)·3|4·3];u~[4(2a−1)|12]−[3(a+2)|12];n~[4(2a−1)−3(a+2)|12];d~[4·2a−4·1+(−3)·a+(−3)·2|12];u~[8a−4−3a−6|12];k~[(8−3)a+(−4−6)|12];a~[5a−10|12]"],
    ["[a+1|2a]−[a−3|4a]", "l~[(a+1)·2|2a·2]−[a−3|4a];u~[2(a+1)|4a]−[a−3|4a];n~[2(a+1)−(a−3)|4a];d~[2·a+2·1+(−1)·a+(−1)·(−3)|4a];u~[2a+2−a+3|4a];k~[(2−1)a+(2+3)|4a];a~[a+5|4a]", ":a"],
  ]],
  // Breuken vermenigvuldigen en delen
  [simplify, [
    ["[2x|3]·[3|5]", "m~[2x·3|3·5];c~[2x|5]"],
    ["[8a|3]÷4", "r~[8a|3]·[1|4];m~[8a·1|3·4];u~[8a|12];f~[4·2a|4·3];c~[2a|3]"],
    ["[p+2|5]·[10p|3]", "m~[(p+2)·10p|5·3];u~[10p(p+2)|15];f~[5·2p(p+2)|5·3];c~[2p(p+2)|3]"],
    ["[9x^2|4]÷(3x)", "r~[9x^2|4]·[1|3x];m~[9x^2·1|4·3x];u~[9x^2|12x];f~[(3x)·3x|(3x)·4];c~[3x|4]", ":x"],
    ["[a+2|a]÷[a+2|5]", "r~[a+2|a]·[5|a+2];m~[(a+2)·5|a·(a+2)];c~[1·5|a·1];a~[5|a]", ":a,a+2"],
    ["[b−3|2b]÷[b−3|b+1]", "r~[b−3|2b]·[b+1|b−3];m~[(b−3)·(b+1)|(2b)·(b−3)];c~[1·(b+1)|(2b)·1];a~[b+1|2b]", ":b,b+1,b−3"],
  ]],
  // Machten vermenigvuldigen en termen samenvoegen
  [simplify, [
    ["3x^2·4x^3", "p~(3·4)x^(2+3);u~12x^(2+3);a~12x^5"],
    ["7a^2−2a^2", "k~(7−2)a^2;a~5a^2"],
    ["−2ab^2·5a^3b", "p~((−2)·5)a^(1+3)b^(2+1);u~−10a^(1+3)b^(2+1);a~−10a^4b^3"],
    ["8p^2q−3pq^2+2p^2q", "k~(8+2)p^2q−3pq^2;a~10p^2q−3pq^2"],
    ["2x^2·3x−4x^2+x^3", "p~(2·3)x^(2+1)−4x^2+x^3;u~6x^3−4x^2+x^3;k~(6+1)x^3−4x^2;a~7x^3−4x^2"],
    ["−3ab·2a+4ab^2+5a^2b", "p~((−3)·2)a^(1+1)b+4ab^2+5a^2b;u~−6a^2b+4ab^2+5a^2b;k~(−6+5)a^2b+4ab^2;a~−a^2b+4ab^2"],
  ]],
  // Machten en haakjes combineren
  [simplify, [
    ["2x(x+3)+x^2", "d~2x·x+2x·3+x^2;p~2x^(1+1)+6x+x^2;u~2x^2+6x+x^2;k~(2+1)x^2+6x;a~3x^2+6x"],
    ["3a·2b−4ab", "p~(3·2)ab−4ab;u~6ab−4ab;k~(6−4)ab;a~2ab"],
    ["−2p(p−2q)+pq", "d~(−2p)·p+(−2p)·(−2q)+pq;p~−2p^(1+1)+((−2)·(−2))pq+pq;u~−2p^2+4pq+pq;k~−2p^2+(4+1)pq;a~−2p^2+5pq"],
    ["(2x)^2−3x(x−1)", "t~2^2x^2−3x(x−1);u~4x^2−3x(x−1);d~4x^2+(−3x)·x+(−3x)·(−1);u~4x^2−3x^2+3x;k~(4−3)x^2+3x;a~x^2+3x"],
    ["2ab(a−b)−a(3ab−2b^2)", "d~2ab·a+2ab·(−b)+(−a)·3ab+(−a)·(−2b^2);p~2a^(1+1)b−2ab^(1+1)−3a^(1+1)b+2ab^2;u~2a^2b−2ab^2−3a^2b+2ab^2;k~(2−3)a^2b+(−2+2)ab^2;a~−a^2b"],
    ["(a+b)^2−2a(a+b)", "q~(a+b)(a+b)−2a(a+b);d~a·a+a·b+b·a+b·b+(−2a)·a+(−2a)·b;u~a^2+ab+ab+b^2−2a^2−2ab;k~(1−2)a^2+(1+1−2)ab+b^2;a~b^2−a^2"],
  ]],
  // Macht van een macht
  [simplify, [
    ["(x^2)^3+2x^6", "h~x^(2·3)+2x^6;u~x^6+2x^6;k~(1+2)x^6;a~3x^6"],
    ["(a^3)^2−a^6", "h~a^(3·2)−a^6;u~a^6−a^6;k~(1−1)a^6;u~0·a^6;a~0"],
    ["(b^2)^4·b^3", "h~b^(2·4)·b^3;u~b^8·b^3;p~b^(8+3);a~b^11"],
    ["4(p^3)^2−(p^2)^3", "h~4p^(3·2)−p^(2·3);u~4p^6−p^6;k~(4−1)p^6;a~3p^6"],
    ["(x^2)^3·(x^3)^2−4x^12", "h~x^(2·3)·x^(3·2)−4x^12;u~x^6·x^6−4x^12;p~x^(6+6)−4x^12;u~x^12−4x^12;k~(1−4)x^12;a~−3x^12"],
    ["3(a^2)^4−2(a^4)^2+a^6", "h~3a^(2·4)−2a^(4·2)+a^6;u~3a^8−2a^8+a^6;k~(3−2)a^8+a^6;a~a^8+a^6"],
  ]],
  // Macht van een product
  [simplify, [
    ["(3x)^2", "t~3^2x^2;u~(3·3)x^2;a~9x^2"],
    ["(−2a)^3", "t~(−2)^3a^3;u~((−2)·(−2)·(−2))a^3;u~(4·(−2))a^3;a~−8a^3"],
    ["(−3pq)^2", "t~(−3)^2p^2q^2;u~((−3)·(−3))p^2q^2;a~9p^2q^2"],
    ["(2xy^2)^3", "t~2^3x^3(y^2)^3;h~2^3x^3y^(2·3);u~(2·2·2)x^3y^6;a~8x^3y^6"],
    ["(−2b)^4−(−2b)^3", "t~(−2)^4b^4−(−2)^3b^3;u~((−2)·(−2)·(−2)·(−2))b^4−((−2)·(−2)·(−2))b^3;u~16b^4−(−8b^3);s~16b^4+(−1)·(−8b^3);a~16b^4+8b^3"],
    ["−(−3a^2b)^2+(−2ab)^3", "t~−(−3)^2(a^2)^2b^2+(−2)^3a^3b^3;h~−(−3)^2a^(2·2)b^2+(−2)^3a^3b^3;u~−((−3)·(−3))a^4b^2+((−2)·(−2)·(−2))a^3b^3;u~−9a^4b^2+(−8a^3b^3);a~−9a^4b^2−8a^3b^3"],
  ]],
  // Meerdere machtsregels
  [simplify, [
    ["2(x^2)^3·x", "h~2x^(2·3)·x;u~2x^6·x;p~2x^(6+1);a~2x^7"],
    ["(2x^2)^3·x", "t~2^3(x^2)^3·x;h~2^3x^(2·3)·x;u~8x^6·x;p~8x^(6+1);a~8x^7"],
    ["3(a^2)^2+(3a^2)^2", "t~3(a^2)^2+3^2(a^2)^2;h~3a^(2·2)+3^2a^(2·2);u~3a^4+9a^4;k~(3+9)a^4;a~12a^4"],
    ["(−2p^2q)^2·3pq^2", "t~(−2)^2(p^2)^2q^2·3pq^2;h~(−2)^2p^(2·2)q^2·3pq^2;u~4p^4q^2·3pq^2;p~(4·3)p^(4+1)q^(2+2);a~12p^5q^4"],
    ["2(−3x^2)^2−(2x^2)^2", "t~2·(−3)^2(x^2)^2−2^2(x^2)^2;h~2·(−3)^2x^(2·2)−2^2x^(2·2);u~2·9x^4−4x^4;u~18x^4−4x^4;k~(18−4)x^4;a~14x^4"],
    ["(2ab^2)^2·(−ab)−2(a^2b)^2", "t~2^2a^2(b^2)^2·(−ab)−2(a^2)^2b^2;h~2^2a^2b^(2·2)·(−ab)−2a^(2·2)b^2;u~4a^2b^4·(−ab)−2a^4b^2;p~(4·(−1))a^(2+1)b^(4+1)−2a^4b^2;a~−4a^3b^5−2a^4b^2"],
  ]],
  // Machten delen
  [simplify, [
    ["[x^7|x^2]", "v~x^(7−2);a~x^5", ":x"],
    ["[12a^6|3a^2]", "v~(12÷3)a^(6−2);u~4a^(6−2);a~4a^4", ":a"],
    ["[18a^5b^4|6a^2b]", "v~(18÷6)a^(5−2)b^(4−1);u~3a^(5−2)b^(4−1);a~3a^3b^3", ":a,b"],
    ["[−20p^4q^3|5p^4q]", "v~(−20÷5)p^(4−4)q^(3−1);u~−4p^0q^2;z~−4·1·q^2;a~−4q^2", ":p,q"],
    ["[8x^5−2x^5|3x^2]", "k~[(8−2)x^5|3x^2];u~[6x^5|3x^2];v~(6÷3)x^(5−2);u~2x^(5−2);a~2x^3", ":x"],
    ["[3ab·4a^2b^2−2a^3b^3|5ab^2]", "p~[(3·4)a^(1+2)b^(1+2)−2a^3b^3|5ab^2];u~[12a^3b^3−2a^3b^3|5ab^2];k~[(12−2)a^3b^3|5ab^2];u~[10a^3b^3|5ab^2];v~(10÷5)a^(3−1)b^(3−2);a~2a^2b", ":a,b"],
  ]],
  // Schrijven als één macht van x
  [['Schrijf als één macht van x.', 'Write as a single power of x.'], [
    ["x^3·x^4", "p~x^(3+4);a~x^7"],
    ["(x^2)^5", "h~x^(2·5);a~x^10"],
    ["[x^3|x^8]", "v~x^(3−8);a~x^-5", ":x"],
    ["(x^3)^2·x^4", "h~x^(3·2)·x^4;u~x^6·x^4;p~x^(6+4);a~x^10"],
    ["[(x^2)^3·x^2|(x^3)^3]", "h~[x^(2·3)·x^2|x^(3·3)];u~[x^6·x^2|x^9];p~[x^(6+2)|x^9];u~[x^8|x^9];v~x^(8−9);a~x^-1", ":x"],
    ["([x^2|x^5])^2·x^7", "v~(x^(2−5))^2·x^7;u~(x^-3)^2·x^7;h~x^(−3·2)·x^7;u~x^-6·x^7;p~x^(−6+7);a~x^1", ":x"],
  ]],
  // Negatieve exponenten wegwerken
  [['Schrijf zonder negatieve exponenten.', 'Rewrite without negative exponents.'], [
    ["x^-4", "i~1÷x^4;a~[1|x^4]", ":x"],
    ["3a^-2", "i~3·[1|a^2];a~[3|a^2]", ":a"],
    ["p^-5·p^2", "p~p^(−5+2);u~p^-3;a~[1|p^3]", ":p"],
    ["2a^-3b^2", "i~2·[1|a^3]·b^2;a~[2b^2|a^3]", ":a"],
    ["(x^-2)^3·x^4", "h~x^(−2·3)·x^4;u~x^-6·x^4;p~x^(−6+4);u~x^-2;a~[1|x^2]", ":x"],
    ["[6a^-3b^2|2ab^-2]", "v~(6÷2)a^(−3−1)b^(2−(−2));u~3a^-4b^4;i~3·[1|a^4]·b^4;a~[3b^4|a^4]", ":a,b"],
  ]],
  // Wetenschappelijke notatie
  [scientific, [
    ["48000", "w~4.8×10000;e~4.8×10^4"],
    ["0.0062", "w~6.2÷1000;w~6.2×[1|1000];e~6.2×10^-3"],
    ["{{ 7.35 miljoen | 7.35 million }}", "w~7.35×1000000;e~7.35×10^6"],
    ["{{ 0.042 miljard | 0.042 billion }}", "w~0.042×1000000000;w~42000000;w~4.2×10000000;e~4.2×10^7"],
    ["0.000000083", "w~8.3÷100000000;w~8.3×[1|100000000];e~8.3×10^-8"],
    ["{{ 1250 miljoen | 1250 million }}", "w~1250×1000000;w~1250000000;w~1.25×1000000000;e~1.25×10^9"],
  ]],
];

// Plain-text bilingual prompts use {{ Dutch | English }}. Algebra uses
// [numerator|denominator], ^integer or ^(calculation), and :nonzero factors.
const maths = source => source
  .replace(/\[([^|]+)\|([^\]]+)\]/g, '⟦$1¦$2⟧')
  .replace(/\^(?:\(((?:[^()]|\([^()]*\))*)\)|(-?\d+))/g, (_, calculation, exponent) => `^{${calculation ?? exponent}}`);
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

function worked(recipe) {
  return recipe.split(';').map(line => {
    const [key, math] = line.split('~');
    if (!stepText[key] || !math) throw new Error('Invalid algebra step: ' + line);
    return {explanation: stepText[key], math: maths(math)};
  });
}
export const bank = groups.flatMap(([instruction, rows], g) => rows.map(([source, recipe, restriction], index) =>
  exercise(g + 1, index, instruction,
    source.startsWith('{{') ? {text: localized(source)} : {math: maths(source)},
    [{steps: worked(recipe)}], restriction ? restriction.slice(1).split(',') : []),
));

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

function storyWork(index, part, explanation, calculations, answer, unit) {
  const count = [].concat(calculations);
  if (index === 3) count.splice(1,0,'2.4×1000000=2400000');
  const percent = index === 3 || index === 5 && part === 1;
  const [mantissa, power] = answer.split('×10^');
  const magnitude = 10 ** Math.abs(Number(power));
  const terms = [];
  for (const [i, calculation] of count.entries()) {
    const [operation, result] = calculation.split('=');
    const explains = percent && i === 0 ?
      ['Deel het percentage door 100.','Divide the percentage by 100.'] :
      index === 3 && i === 1 ?
        ['Schrijf het totale aantal zaden als 2,4 maal een miljoen.','Write the total as 2.4 times one million.'] :
      percent && i === count.length - 1 ?
        ['Vermenigvuldig het totaal met het uitgerekende deel.','Multiply the total by the decimal fraction.'] :
      i > 0 && index === 5 && part === 0 ?
        ['Vermenigvuldig het aantal kubieke meters met 1000 om liters te krijgen.','Multiply the cubic metres by 1,000 to get litres.'] :
      explanation;
    const resultUnit = index === 5 && part === 0 && i === 0 ? 'm³' :
      index === 3 && i === 1 ? unit : i === count.length - 1 ? unit : undefined;
    terms.push({explanation: explains, math: maths(operation), startsCalculation:true},
      {explanation: stepText.u, math: maths(result), unit:resultUnit});
  }
  terms.push(
    {explanation: stepText.w, math: maths(Number(power) < 0 ?
      `${mantissa}÷${magnitude}` : `${mantissa}×${magnitude}`)},
    {explanation: stepText.e, math: maths(answer)},
  );
  return terms;
}
bank.push(...problems.map(([text, parts], index) => exercise(15, index, scientific, {text},
  parts.map(([explanation, calculations, answer, unit, prompt], partIndex) => ({
    prompt, unit, steps: storyWork(index,partIndex,explanation,calculations,answer,unit),
  })),
)));

// Keep parameter values in the IDs. Adding values doesn't change existing links.
function variation(group, parameters, source, recipe) {
  const instruction = group === 14 ? scientific : simplify;
  const question = exercise(group, 2, instruction, {math: maths(source)}, [{steps: worked(recipe)}]);
  question.id = `${question.topic}-${String(group).padStart(2, '0')}-v1-${parameters.join('-')}`;
  return question;
}

const signedConstant = n => n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '';

for (const a of [2, 4, 5]) {
  for (const b of [3, 6, 7, 8]) {
    const den = 2*b;
    bank.push(
      variation(1,[a,b],`${a}(x−${b})−(x+${a})`,
        `d~${a}·x−${a}·${b}−(x+${a});u~${a}x−${a*b}−(x+${a});s~${a}x−${a*b}+(−1)·x+(−1)·${a};u~${a}x−${a*b}−x−${a};k~(${a}−1)x+(−${a*b}−${a});a~${a-1 === 1 ? '' : a-1}x−${a*(b+1)}`),
      variation(4,[a,b],`[x+${a}|${b}]−[x+${b}|${den}]`,
        `l~[(x+${a})·2|${b}·2]−[x+${b}|${den}];u~[2(x+${a})|${den}]−[x+${b}|${den}];n~[2(x+${a})−(x+${b})|${den}];d~[2·x+2·${a}+(−1)·x+(−1)·${b}|${den}];u~[2x+${2*a}−x−${b}|${den}];k~[(2−1)x+(${2*a}−${b})|${den}];a~[x${signedConstant(2*a-b)}|${den}]`),
      variation(6,[a,b],`${a}x^2·${b}x−${a}x^3+${b}x^2`,
        `p~(${a}·${b})x^(2+1)−${a}x^3+${b}x^2;u~${a*b}x^3−${a}x^3+${b}x^2;k~(${a*b}−${a})x^3+${b}x^2;a~${a*(b-1)}x^3+${b}x^2`),
      variation(9,[a,b],`(−${a}x^${b})^3`,
        `t~(−${a})^3(x^${b})^3;h~(−${a})^3x^(${b}·3);u~((−${a})·(−${a})·(−${a}))x^${3*b};u~(${a*a}·(−${a}))x^${3*b};a~−${a**3}x^${3*b}`),
      variation(14,[a,b],`0.${'0'.repeat(b-1)}${a}7`,
        `w~${a}.7÷${10**b};w~${a}.7×[1|${10**b}];e~${a}.7×10^-${b}`),
    );
  }
}
