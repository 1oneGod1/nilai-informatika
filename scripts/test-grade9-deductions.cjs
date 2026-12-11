// Grade 9 Q2 VR: one score per project. Nilai proyek = rubric total -> lateness -> manual deduction,
// and the Buku Nilai F1-F3 / Sumatif use exactly that score (no rubric vs gradebook difference).
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const box={innerHTML:'',querySelector:()=>({addEventListener(){},value:''})};
const c={document:{addEventListener(){},getElementById:id=>id==='g9DeductionPanel'?box:null},escHtml:String,URL};c.window=c;vm.createContext(c);
for(const f of ['assessment-config','grade9-vr-submissions','teacher-assessment'])vm.runInContext(fs.readFileSync(`js/${f}.js`,'utf8'),c);
const run=s=>vm.runInContext(s,c),J=s=>JSON.parse(run(`JSON.stringify(${s})`));
const fill=(id,n)=>`(()=>{const a=dcGetCourseConfig(2,9).assessments.find(x=>x.id==='${id}');let left=${n};for(const k of a.criteria){const v=Math.min(k.max,left);d.rubricScores['${id}'].criteria[k.id]=v;left-=v;}})()`;
run(`var d=dcCreateEmptyDraft(2,9);${fill('vrFundamentals',100)};${fill('modelsAnimation',75)};${fill('interactiveVr',79)};${fill('vrDiorama',89)};
d.reviewed.interactiveVr=true;d.f3Late={daysLate:29,penaltyPerDay:5,kkm:74,label:'F3'};
d.deductions={vrDiorama:{points:10,reason:'aset tanpa sumber'}};`);
const s=J('dcCalculateSummary(d,2,9)');
assert.equal(s.rawScores.vrFundamentals,100);
assert.equal(s.rawScores.modelsAnimation,75,'unchecked project still has one score');
assert.equal(s.rawScores.interactiveVr,74,'late: max(KKM, 79 - 145)');
assert.equal(s.rawScores.vrDiorama,79,'manual deduction 10');
assert.deepEqual(s.adjustments.interactiveVr,{total:79,late:-5,daysLate:29,manual:0,reason:'',score:74});
const r=run('var r=dcBuildStoredRecord(d,2,"t",9);r');
assert.deepEqual(J('r.deductions'),{vrDiorama:{points:10,reason:'aset tanpa sumber'}});
assert.equal(J('r.rawScores').vrDiorama,79);
const f=J('dcBuildGradebookFields(r,2,9)');
assert.deepEqual([f.q2_f1,f.q2_f2,f.q2_f3],[100,75,74],'gradebook F = Nilai proyek');
assert.equal(f.q2_sumatif,Number(run('dcFormatOneDecimal(dcCalculateSummary(dcDraftFromStored(r,2,9),2,9).finalScore)')),'Sumatif = Nilai akhir card');
assert.equal(J('dcCalculateSummary(dcDraftFromStored(r,2,9),2,9).rawScores').vrDiorama,79,'deduction survives reload');
// Removing the deduction restores the score; empty project stays out of the gradebook.
run('d.deductions={};var r2=dcBuildStoredRecord(d,2,"t",9);');assert.equal(run('Object.hasOwn(r2,"deductions")'),false);
run('var e=dcCreateEmptyDraft(2,9);');assert.deepEqual(J('dcBuildGradebookFields(dcBuildStoredRecord(e,2,"t",9),2,9)'),{});
// Deduction box renders under the rubric with the chain total -> late -> manual -> score.
run(`Object.assign(dcTeacherState,{grade:9,quarter:2,draft:dcDraftFromStored(r,2,9),selectedAssessmentId:'interactiveVr'});G9VrMonitor.renderDeduction();`);
assert.match(box.innerHTML,/Pengurangan poin/);assert.match(box.innerHTML,/Keterlambatan 29 hari/);assert.match(box.innerHTML,/Buku Nilai F3<\/span><b>74/);
run(`dcTeacherState.selectedAssessmentId='vrDiorama';G9VrMonitor.renderDeduction();`);
assert.match(box.innerHTML,/aset tanpa sumber/);assert.match(box.innerHTML,/Nilai akhir<\/span><b>79/);assert.doesNotMatch(box.innerHTML,/Keterlambatan/);
// Other grades unaffected.
assert.equal(J('dcCalculateSummary(dcCreateEmptyDraft(2,10),2,10)').adjustments,undefined);
console.log('PASS grade 9 Q2 one score per project (lateness + deductions) = buku nilai');
