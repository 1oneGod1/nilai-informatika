const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const assets = [...read('dashboard.html').matchAll(/src="(js\/(?:assessment-config|grade11-ai-assessment|grade8-game-assessment|teacher-assessment)\.[a-f0-9]{12}\.js)"/g)].map(match => match[1]);
assert.equal(assets.length, 4, 'load the rubric assets referenced by the dashboard');

function setup() {
  const score = { textContent: '' };
  const els = {
    dcAssessmentNav: { innerHTML: '' },
    dcAssessmentSummary: { innerHTML: '', classList: { remove() {} } },
    dcAssessmentContent: {
      set innerHTML(html) {
        score.textContent = html.match(/<span>Nilai proyek<\/span><strong>([^<]+)<\/strong>/)?.[1] || '';
      },
    },
  };
  const ctx = {
    URL,
    escHtml: String,
    allSiswa: [{ id: 'synthetic', nama: 'Synthetic', kelas: '8A' }],
    document: {
      addEventListener() {},
      getElementById: id => els[id] || null,
      querySelector: selector => selector === '#dcAssessmentContent .dc-unit-score > strong' ? score : null,
    },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const asset of assets) vm.runInContext(read(asset), ctx, { filename: asset });
  const run = code => vm.runInContext(code, ctx);
  run(`Object.assign(dcTeacherState, {
    grade: 8, quarter: 2, draft: dcCreateEmptyDraft(2, 8),
    studentId: 'synthetic', selectedAssessmentId: 'g8Game_platformer'
  });`);
  return {
    run,
    nav: (id = 'g8Game_platformer') => els.dcAssessmentNav.innerHTML.split('</button>')
      .find(row => row.includes(`dcSelectAssessment('${id}')`))?.match(/<b>([^<]+)<\/b>/)?.[1],
    projectScore: () => String(score.textContent),
  };
}

test('stored F1 shows the same 86 in the list and rubric without requiring review', () => {
  const { run, nav, projectScore } = setup();
  run(`(() => {
    const draft = dcTeacherState.draft;
    Object.assign(draft.rubricScores.g8Game_platformer.criteria, {explore: 11.43, platformer: 54.57, challengeDone: 15, reflectionSentence: 5});
    dcTeacherState.draft = dcDraftFromStored(dcBuildStoredRecord(draft, 2, 'test', 8), 2, 8);
    renderDcAssessmentPanel();
  })()`);
  assert.equal(projectScore(), '86');
  assert.equal(nav(), projectScore());
  assert.equal(run('dcTeacherState.draft.reviewed.g8Game_platformer'), false);
  assert.equal(nav('g8Game_traffic'), 'Belum dinilai');
});

test('editing a score updates both displays before the numeric input loses focus', () => {
  const { run, nav, projectScore } = setup();
  run(`dcToggleCriterion('g8Game_platformer', 'challengeDone', 15, true);
    dcSetCriterionScore('g8Game_platformer', 'platformer', 68.57, 60);
    dcSetCriterionScore('g8Game_platformer', 'explore', 11.43, 10.5, false);`);
  assert.equal(projectScore(), '85.5');
  assert.equal(nav(), projectScore());
  run(`dcToggleCriterion('g8Game_platformer', 'challengeDone', 15, false);
    dcCompleteGroup('g8Game_platformer', 'steps', false);`);
  assert.equal(nav(), 'Belum dinilai');
});

test('a reviewed zero is displayed as a grade, not as empty', () => {
  const { run, nav, projectScore } = setup();
  run(`dcSetAssessmentReviewed('g8Game_platformer', true);`);
  assert.equal(nav(), '0');
  assert.equal(projectScore(), '0');
});

test('Grade 11 still hides unreviewed scores in its list', () => {
  const { run, nav } = setup();
  run(`(() => {
    const draft = dcCreateEmptyDraft(2, 11);
    const id = 'g11AiFormative1';
    const first = dcGetCourseConfig(2, 11).assessments.find(a => a.id === id).criteria[0];
    draft.rubricScores[id].criteria[first.id] = first.max;
    Object.assign(dcTeacherState, { grade: 11, draft });
    renderDcAssessmentNav(dcCalculateSummary(draft, 2, 11));
  })()`);
  assert.equal(nav('g11AiFormative1'), 'Belum dinilai');
});
