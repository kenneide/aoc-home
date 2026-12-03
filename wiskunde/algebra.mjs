import {renderShare, sharedQuestion} from './share.mjs';
import {topics} from './algebra-bank.mjs';
import {key, byId, fresh, next, restore} from './algebra-session.mjs';
import {readLanguage, bindLanguage, renderLanguage} from './language.mjs';
import {algebraMath} from './render-math.mjs';

const $ = id => document.getElementById(id);
let state;
try { state = restore(localStorage.getItem(key)); } catch { state = fresh(); }
const linked = byId.get(sharedQuestion());
if (linked && linked.id !== state.id) {
  Object.assign(state, {id:linked.id, topic:linked.topic, revealed:false});
}
if (!state.id) next(state);
let lang = readLanguage();
const t = (nl, en) => lang === 'nl' ? nl : en;
const localized = pair => t(...pair).replace(/\d+\.\d+/g, value => t(value.replace('.', ','), value));

function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
}
function label(id, text) {
  $(id).textContent = text;
}
function paragraph(text, className = '') {
  const element = document.createElement('p');
  element.className = className;
  if (text) element.textContent = text;
  return element;
}
function equation(source) {
  const element = paragraph('', 'equation');
  algebraMath(element, source, lang);
  if (element.firstChild) element.setAttribute('dir', 'ltr');
  return element;
}
function renderSolution(question) {
  const sections = question.parts.map(({steps, unit, prompt}) => {
    const section = document.createElement('section');
    if (prompt) section.append(Object.assign(document.createElement('h3'), {textContent: localized(prompt)}));
    steps.forEach(({explanation, math, unit: stepUnit, startsCalculation}, index) => {
      if (explanation) section.append(paragraph(localized(explanation)));
      const final = index === steps.length - 1;
      const isContinuation = question.prompt.math || (index > 0 && !startsCalculation);
      const row = equation((!final && isContinuation ? '= ' : '') + math);
      if (stepUnit) row.append(' ' + (Array.isArray(stepUnit) ? localized(stepUnit) : stepUnit));
      if (final) {
        row.classList.add('answer');
        row.prepend(t('Antwoord ', 'Answer '));
        if (unit) row.append(' ' + (Array.isArray(unit) ? localized(unit) : unit));
      }
      section.append(row);
    });
    return section;
  });
  if (question.restrictions.length) {
    const domain = paragraph((question.group === 5 ? t('Elke oorspronkelijke noemer en de deler moeten ongelijk zijn aan nul. ', 'Every original denominator and the divisor must be nonzero. ') : t('Voorwaarden van de oorspronkelijke uitdrukking ', 'Restrictions from the original expression ')), 'equation');
    question.restrictions.forEach((factor, index) => {
      if (index) domain.append(', ');
      algebraMath(domain, factor + '≠0', lang);
    });
    sections.push(domain);
  }
  $('solution-parts').replaceChildren(...sections);
}
function render() {
  const title = t('Rekenen met Letters', 'Algebra with Letters');
  renderLanguage(lang, title, t('Naar de opgave', 'Skip to the question'));
  label('practice-title', title);
  label('practice-back', t('Wiskunde oefenen', 'Maths practice'));
  label('topic-label', t('Onderwerp', 'Topic'));
  $('topic').replaceChildren(...Object.entries(topics).map(([id, pair]) => new Option(localized(pair), id)));
  $('topic').value = state.topic;
  const question = byId.get(state.id);
  renderShare(question.id, lang);
  label('family', localized(topics[question.topic]));
  label('instruction', localized(question.instruction) + ' ' +
    t('Werk de opgave eerst uit op papier.', 'Work out the question on paper first.'));
  const source = question.prompt;
  const given = document.createElement('li');
  given.append(source.math ? equation(source.math) : localized(source.text));
  $('given').replaceChildren(given);
  $('prompts').replaceChildren(...question.parts.filter(part => part.prompt).map(part => {
    const item = document.createElement('li');
    item.textContent = localized(part.prompt);
    return item;
  }));
  label('new-question', t('Nieuwe opgave', 'New question'));
  label('reveal', state.revealed ? t('Verberg uitwerking', 'Hide solution') : t('Toon uitwerking', 'Show solution'));
  $('reveal').setAttribute('aria-expanded', String(state.revealed));
  $('solution').hidden = !state.revealed;
  label('solution-title', t('Uitwerking', 'Worked solution'));
  if (!$('solution').hidden) renderSolution(question);
  else $('solution-parts').replaceChildren();
  $('practice-ui').hidden = false;
  save();
}
function changedQuestion() {
  render();
  $('family').focus();
}
$('topic').onchange = () => {
  state.topic = $('topic').value;
  state.round = [];
  next(state);
  changedQuestion();
};
$('new-question').onclick = () => { next(state); changedQuestion(); };
$('reveal').onclick = () => { state.revealed = !state.revealed; render(); };
bindLanguage(value => { lang = value; render(); });
render();
