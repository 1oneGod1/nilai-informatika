const {readFileSync} = require('node:fs');
const {resolve} = require('node:path');
const assert = require('node:assert/strict');
const test = require('node:test');
const vm = require('node:vm');
const root = resolve(__dirname, '..');

function setup() {
  const content = {innerHTML:''};
  const c = {URL, escHtml: String, allSiswa: [{id:'demo', nama:'Synthetic', kelas:'8A'}],
    document: {getElementById: id => id === 'dcAssessmentContent' ? content : ['dcAssessmentNav','dcAssessmentSummary'].includes(id) ? {classList:{remove(){}}} : null, querySelector:()=>null, addEventListener(){}}};
  c.window = c; vm.createContext(c);
  for (const name of ['assessment-config', 'grade11-ai-assessment', 'grade8-game-assessment', 'teacher-assessment'])
    vm.runInContext(readFileSync(resolve(root, 'js', `${name}.js`), 'utf8'), c, {filename:name});
  const run = code => vm.runInContext(code, c);
  const json = code => JSON.parse(run(`JSON.stringify(${code})`));
  run(`Object.assign(dcTeacherState,{grade:8,quarter:2,studentId:'demo',draft:dcCreateEmptyDraft(2,8),selectedAssessmentId:'g8Game_platformer'});`);
  c.old = {courseId:'grade8MobileGameDeveloperQ2', assessmentVersion:'g8-bsd-games-v4', reviewed:{g8Game_platformer:true},
    f1Late:{daysLate:1,penaltyPerDay:5,kkm:73}, rubricScores:{
      g8Game_platformer:{criteria:{explore:11.43,platformer:68.57,levelChange:6,prediction:4,testing:1,explain:0,reflection:1}, note:'Pertahankan'},
      g8Game_traffic:{criteria:{traffic:80,speedChange:2,controls:0,compare:0,explain:0,reflection:0}},
      g8Game_nonogram:{criteria:{nonogram:40,pattern:0,peerTest:0,testing:0,explain:0,reflection:0}}
    }};
  const alerts = [], writes = [];
  c.auth = {currentUser:{email:'synthetic@example.test'}};
  c.siswaRef = {child:()=>({update:async data=>writes.push(data)})};
  c.showAlert = (message, kind) => alerts.push({message,kind});
  c.renderTableBody = () => {};
  return {run,json,content,alerts,writes};
}

test('all five project rubrics have only the two checks, 15 and 5, plus unchanged BSD steps', () => {
  const {run,json,content} = setup();
  assert.deepEqual(json(`dcGetCourseConfig(2,8).assessments.map(a=>a.criteria.filter(k=>k.group==='challenge').map(k=>[k.id,k.max,k.checkboxOnly]))`),
      Array.from({length:5},()=>[['challengeDone',15,true],['reflectionSentence',5,true]]));
  for (const id of ['platformer','traffic','nonogram','dungeon','wall']) {
    run(`dcSelectAssessment('g8Game_${id}');`);
    const block = content.innerHTML.split('data-group="challenge">')[1];
    assert.ok(block);
    assert.equal([...block.matchAll(/onchange="dcToggleCriterion/g)].length, 2);
    assert.doesNotMatch(block, /type="number"/);
    assert.match(block, /kalimat sendiri/);
    if (id === 'platformer') assert.match(block, /lantai.*coin/i);
  }
});

test('teacher clicks are independent and save/reload at 100 with full steps', () => {
  const {run,json} = setup();
  run(`dcCompleteGroup('g8Game_platformer','steps',true);`);
  const points = () => run(`dcCalculateSummary(dcTeacherState.draft,2,8).rawScores.g8Game_platformer`);
  assert.equal(points(),80);
  run(`dcToggleCriterion('g8Game_platformer','reflectionSentence',5,true);`);
  assert.equal(points(),85);
  run(`dcToggleCriterion('g8Game_platformer','challengeDone',15,true);`);
  assert.equal(points(),100);
  run(`dcToggleCriterion('g8Game_platformer','reflectionSentence',5,false);`);
  assert.equal(points(),95);
  run(`dcToggleCriterion('g8Game_platformer','reflectionSentence',5,true);`);
  assert.deepEqual(json(`(() => {const r=dcBuildStoredRecord(dcTeacherState.draft,2,'test',8);dcTeacherState.draft=dcDraftFromStored(r,2,8);return dcBuildGradebookFields(r,2,8);})()`), {q2_f1:100,q2_sumatif:22.5});
  assert.equal(points(),100);
});

test('old scored projects retain criteria, calculated scores, lateness and review through an unrelated save', () => {
  const {run,json,content} = setup();
  const expected = {q2_f1:87,q2_f2:82,q2_f3:40,q2_sumatif:48.2};
  assert.deepEqual(json('dcBuildGradebookFields(old,2,8)'), expected);
  run('dcTeacherState.draft=dcDraftFromStored(old,2,8);renderDcAssessmentPanel();');
  assert.match(content.innerHTML, /Nilai challenge lama/);
  assert.match(content.innerHTML, /Nilai ulang dengan rubrik 15/);
  assert.deepEqual(json(`dcCalculateSummary(dcTeacherState.draft,2,8).rawScores`), {g8Game_platformer:92,g8Game_traffic:82,g8Game_nonogram:40,g8Game_dungeon:0,g8Game_wall:0});
  run(`dcSetAssessmentNote('g8Game_nonogram','Catatan baru'); var saved=dcBuildStoredRecord(dcTeacherState.draft,2,'test',8);`);
  assert.deepEqual(json('dcBuildGradebookFields(saved,2,8)'),expected);
  assert.deepEqual(json('dcDraftFromStored(saved,2,8).rubricScores.g8Game_platformer.criteria'),json('old.rubricScores.g8Game_platformer.criteria'));
  assert.equal(run('saved.reviewed.g8Game_platformer'),true);
  assert.equal(run('saved.f1Late.daysLate'),1);
  assert.equal(run('saved.rubricScores.g8Game_nonogram.criteria.challengeDone'),0);
});

test('explicit regrade uses no inferred checks, archives only the selected project, and leaves prior record untouched', () => {
  const {run,json,content} = setup();
  run('dcTeacherState.draft=dcDraftFromStored(old,2,8);g8UseChallengeChecklist();');
  assert.doesNotMatch(content.innerHTML, /Nilai ulang dengan rubrik 15/);
  const criteria = json('dcTeacherState.draft.rubricScores.g8Game_platformer.criteria');
  assert.deepEqual(criteria,{explore:11.43,platformer:68.57,challengeDone:0,reflectionSentence:0});
  assert.equal(run('dcTeacherState.draft.reviewed.g8Game_platformer'),false);
  assert.equal(run('old.reviewed.g8Game_platformer'),true);
  assert.equal(run('dcTeacherState.draft.rubricScores.g8Game_traffic.criteria.speedChange'),2);
  run(`dcToggleCriterion('g8Game_platformer','challengeDone',15,true);var updated=dcBuildStoredRecord(dcTeacherState.draft,2,'test',8);`);
  assert.deepEqual(json('dcBuildGradebookFields(updated,2,8)'),{q2_f1:90,q2_f2:82,q2_f3:40,q2_sumatif:48.8});
  assert.deepEqual(json('dcDraftFromStored(updated,2,8).rubricScores.g8Game_platformer.previousChallenge'),{levelChange:6,prediction:4,testing:1,explain:0,reflection:1});
});

function startRegrade(run, book=87) {
  run(`Object.assign(allSiswa[0],{q2_f1:${book},q2_sumatif:48.2,digitalCitizenshipAssessment:{q2:old}});
    dcTeacherState.draft=dcDraftFromStored(old,2,8);
    g8UseChallengeChecklist();`);
}

test('Save does not replace an old grade with a lower regrade, even if another project improved', async () => {
  const {run,alerts,writes}=setup();
  startRegrade(run);
  run(`dcToggleCriterion('g8Game_platformer','reflectionSentence',5,true);
    dcToggleCriterion('g8Game_nonogram','challengeDone',15,true);`);
  await run('saveDcAssessment()');
  assert.equal(writes.length,0);
  assert.match(alerts.at(-1).message,/F1.*nilai lama 87/);
  assert.equal(run('allSiswa[0].q2_f1'),87);
  assert.equal(run('dcTeacherState.dirty'),true);
});

test('Save also keeps a higher or equal score already recorded in Buku Nilai', async () => {
  const {run,writes}=setup();
  startRegrade(run,95);
  run(`dcToggleCriterion('g8Game_platformer','challengeDone',15,true);`);
  await run('saveDcAssessment()');
  assert.equal(writes.length,0);
  run(`dcToggleCriterion('g8Game_platformer','reflectionSentence',5,true);`);
  await run('saveDcAssessment()');
  assert.equal(writes.length,0, '100 minus the unchanged 5-point penalty only ties the published 95');
});

test('Save accepts an increase with the original lateness applied and leaves untouched projects alone', async () => {
  const {run,writes}=setup();
  startRegrade(run);
  run(`dcToggleCriterion('g8Game_platformer','challengeDone',15,true);`);
  await run('saveDcAssessment()');
  assert.equal(writes.length,1);
  const saved = writes[0];
  assert.equal(saved.q2_f1,90);
  assert.equal(saved.q2_f2,82);
  assert.equal(saved.q2_f3,40);
  assert.equal(saved.q2_sumatif,48.8);
  assert.equal(saved['digitalCitizenshipAssessment/q2'].f1Late.daysLate,1);
});

test('canceling a regrade restores only that project and its saved points', () => {
  const {run,json}=setup();
  startRegrade(run);
  run(`dcToggleCriterion('g8Game_platformer','reflectionSentence',5,true);
    dcToggleCriterion('g8Game_nonogram','challengeDone',15,true);
    g8CancelChallengeRegrade();`);
  assert.deepEqual(json('dcTeacherState.draft.rubricScores.g8Game_platformer.criteria'),json('old.rubricScores.g8Game_platformer.criteria'));
  assert.equal(run('dcTeacherState.draft.rubricScores.g8Game_nonogram.criteria.challengeDone'),15);
});

test('the old-grade guard also catches edits to steps on a project already regraded', async () => {
  const {run,writes} = setup();
  startRegrade(run);
  run(`dcToggleCriterion('g8Game_platformer','challengeDone',15,true);`);
  await run('saveDcAssessment()');
  assert.equal(writes.length,1);
  run(`dcSetCriterionScore('g8Game_platformer','platformer',68.57,20);`);
  await run('saveDcAssessment()');
  assert.equal(writes.length,1);
  assert.equal(run('allSiswa[0].q2_f1'),90);
});

test('the legacy protection does not lock normal corrections to a project graded with the new rubric first', async () => {
  const {run,writes} = setup();
  run(`dcCompleteGroup('g8Game_platformer','steps',true);
    dcToggleCriterion('g8Game_platformer','challengeDone',15,true);
    dcToggleCriterion('g8Game_platformer','reflectionSentence',5,true);`);
  await run('saveDcAssessment()');
  assert.equal(writes[0].q2_f1,100);
  run(`dcToggleCriterion('g8Game_platformer','reflectionSentence',5,false);`);
  await run('saveDcAssessment()');
  assert.equal(writes.length,2);
  assert.equal(writes[1].q2_f1,95);
});

test('a steps-only legacy score is protected when the checklist first affects the project', async () => {
  const {run,writes} = setup();
  run(`Object.assign(allSiswa[0],{q2_f3:40,digitalCitizenshipAssessment:{q2:old}});
    dcTeacherState.draft=dcDraftFromStored(old,2,8);
    dcSelectAssessment('g8Game_nonogram');
    dcSetCriterionScore('g8Game_nonogram','nonogram',80,20);`);
  await run('saveDcAssessment()');
  assert.equal(writes.length,0);
  run(`dcSetCriterionScore('g8Game_nonogram','nonogram',80,40);
    dcToggleCriterion('g8Game_nonogram','challengeDone',15,true);`);
  await run('saveDcAssessment()');
  assert.equal(writes.length,1);
  assert.equal(writes[0].q2_f3,55);
});
