// Grade 9 Q2 VR: the gradebook Sumatif / Nilai akhir column mirrors the rubric's final-score card.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c={document:{addEventListener(){},getElementById:()=>null},escHtml:String};c.window=c;vm.createContext(c);
for(const f of ['assessment-config','grade9-vr-submissions'])vm.runInContext(fs.readFileSync(`js/${f}.js`,'utf8'),c);
const run=s=>vm.runInContext(s,c);
const card=draft=>run(`Number(dcFormatOneDecimal(dcCalculateSummary(${draft},2,9).finalScore))`);
// Steps only on F1 (not reviewed): Nilai akhir already shows a partial score.
run(`var d=dcCreateEmptyDraft(2,9);Object.assign(d.rubricScores.vrFundamentals.criteria,{explore:20,setupAframe:50});var r=dcBuildStoredRecord(d,2,'t',9);var f=dcBuildGradebookFields(r,2,9);`);
assert.equal(run('f.q2_sumatif'),card('dcDraftFromStored(r,2,9)'));
assert.ok(run('f.q2_sumatif')>0);
assert.equal(run('f.q2_f1'),70,'scored F1 follows the rubric even before it is marked checked');
// Reviewed formatives + one summative scored: still mirrors the card, with one decimal.
run(`d.reviewed.vrFundamentals=true;Object.assign(d.rubricScores.modelsAnimation.criteria,{modeling:44});d.rubricScores.vrDiorama.criteria.model=20;r=dcBuildStoredRecord(d,2,'t',9);f=dcBuildGradebookFields(r,2,9);`);
assert.equal(run('f.q2_sumatif'),card('dcDraftFromStored(r,2,9)'));
assert.equal(run('f.q2_f1'),70);
// Empty rubric: no Sumatif written.
assert.equal(run(`Object.hasOwn(dcBuildGradebookFields(dcBuildStoredRecord(dcCreateEmptyDraft(2,9),2,'t',9),2,9),'q2_sumatif')`),false);
// Formative-only builder never carries Sumatif.
assert.equal(run(`Object.hasOwn(dcBuildFormativeGradebookFields(r,2,9),'q2_sumatif')`),false);
// Other grade 9 quarters are untouched.
assert.equal(run(`dcGetCourseConfig(1,9).id!=='codeYourOwnWorldVr'`),true);
console.log('PASS grade 9 Q2 Sumatif mirrors rubric Nilai akhir');
