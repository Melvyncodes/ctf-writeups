import {cases, judge, record} from './cases.mjs?v=7';
const byId = id => document.getElementById(id);
let active = 0;
let solved = new Set();

function showCase(index) {
  active = index;
  const entry = cases[index];
  for (const [i, button] of [...byId('tabs').children].entries()) {
    button.setAttribute('aria-pressed', String(i === index));
  }
  for (const field of ['title', 'question', 'evidence', 'hint']) byId(field).textContent = entry[field];
  byId('steps').replaceChildren(...entry.steps.map(step => {
    const item = document.createElement('li');
    item.textContent = step;
    return item;
  }));
  document.querySelectorAll('details').forEach(panel => panel.open = false);
  byId('guess').value = '';
  byId('feedback').textContent = solved.has(index) ? 'Already solved this session.' : '';
}

cases.forEach((entry, index) => {
  const button = document.createElement('button');
  button.textContent = entry.title;
  button.onclick = () => showCase(index);
  byId('tabs').append(button);
});
byId('attempt').onsubmit = event => {
  event.preventDefault();
  const verdict = judge(cases[active], byId('guess').value);
  solved = record(solved, active, verdict);
  const tab=byId('tabs').children[active];
  tab.toggleAttribute('data-solved',solved.has(active));
  tab.setAttribute('aria-label',cases[active].title+(solved.has(active)?', solved':''));
  byId('feedback').textContent = {empty:'Enter an answer first.', correct:'Correct. The evidence supports your answer.', retry:'Try again, or open the hint.'}[verdict];
  byId('progress').textContent = solved.size + ' / ' + cases.length + ' solved';
};
byId('progress').textContent = '0 / ' + cases.length + ' solved';
showCase(0);


