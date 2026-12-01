'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process');
function load(src){const c={console,document:{getElementById:()=>null,addEventListener(){}},escHtml:String};c.window=c;vm.createContext(c);vm.runInContext(src,c);return c;}
const src=fs.readFileSync('js/assessment-config.js','utf8'),c=load(src),old=load(cp.execFileSync('git',['show','0ce797eb4e7d333a4600fe2058932a115d866e26:js/assessment-config.js'],{encoding:'utf8'}));
const run=s=>vm.runInContext(s,c),plain=x=>JSON.parse(JSON.stringify(x));let n=0;
function test(name,f){f();n++;console.log('PASS',name);}
test('Grade 12 Q2 has exactly three unchanged formative assignments at equal full weights',()=>{
 const course=c.dcGetCourseConfig(2,12),prev=old.dcGetCourseConfig(2,12);
 assert.equal(course.assessments.length,3);
 assert.deepEqual(course.assessments.map(a=>a.id).join(','),'bootstrapAssignment1,newsWebsiteDatabase,courseCompletion');
 assert.ok(Math.abs(course.assessments.reduce((s,a)=>s+a.weight,0)-100)<1e-8);
 course.assessments.forEach((a,i)=>{assert.equal(a.type,'Formatif');assert.equal(a.weight,100/3);assert.deepEqual(plain(a.criteria),plain(prev.assessments[i].criteria));});
});
c.sample=run(`(()=>{const d=dcCreateEmptyDraft(2,12);for(const a of dcGetCourseConfig(2,12).assessments)for(const k of a.criteria)d.rubricScores[a.id].criteria[k.id]=k.max;d.rubricScores.bootstrapAssignment1.criteria.layout-=3;const r=dcBuildStoredRecord(d,2,'test',12);r.rubricScores.summativeMiniWebApp={criteria:{bootstrapUi:20},note:'old evidence'};r.rawScores.summativeMiniWebApp=20;r.overallScore=67.4;r.finalScore=67.4;r.summativeScore=8;return r;})()`);
test('existing 97/100/100 scores derive formative total 99 and summative grade 99',()=>{
 const before=JSON.stringify(c.sample);
 assert.equal(c.dcCalculateSummary(c.dcDraftFromStored(c.sample,2,12),2,12).formative,99);
 assert.equal(c.dcCalculateSummary(c.dcDraftFromStored(c.sample,2,12),2,12).finalScore,99);
 assert.deepEqual(plain(c.dcBuildGradebookFields(c.sample,2,12)),{q2_f1:97,q2_f2:100,q2_f3:100,q2_sumatif:99});
 assert.equal(JSON.stringify(c.sample),before);
});
test('retired component survives a save and reload without influencing grades',()=>{
 const saved=c.dcBuildStoredRecord(c.dcDraftFromStored(c.sample,2,12),2,'test',12);
 assert.ok(saved.retiredAssessments?.summativeMiniWebApp,'retired rubric was lost on save');
 assert.deepEqual(plain(saved.retiredAssessments?.summativeMiniWebApp?.rubricScore),plain(c.sample.rubricScores.summativeMiniWebApp));
 assert.equal(saved.retiredAssessments.summativeMiniWebApp.rawScore,20);
 assert.equal(saved.overallScore,99);
 assert.deepEqual(plain(c.dcBuildGradebookFields(saved,2,12)),{q2_f1:97,q2_f2:100,q2_f3:100,q2_sumatif:99});
 const again=c.dcBuildStoredRecord(c.dcDraftFromStored(saved,2,12),2,'test',12);
 assert.deepEqual(plain(again.retiredAssessments),plain(saved.retiredAssessments));
});
test('other grades and other Grade 12 quarters keep their exact configurations',()=>{
 for(const grade of [7,8,9,10,11,12])for(const quarter of [1,2,3,4]){
  if(grade===12&&quarter===2)continue;
  assert.deepEqual(plain(c.dcGetCourseConfig(quarter,grade)??null),plain(old.dcGetCourseConfig(quarter,grade)??null));
 }
});
test('100 stays 100 and retired scores never enter the result',()=>{
 const x=plain(c.sample);for(const a of c.dcGetCourseConfig(2,12).assessments)for(const k of a.criteria)x.rubricScores[a.id].criteria[k.id]=k.max;
 x.rawScores.bootstrapAssignment1=100;x.rubricScores.summativeMiniWebApp.criteria.bootstrapUi=0;x.rawScores.summativeMiniWebApp=0;
 assert.equal(c.dcCalculateSummary(c.dcDraftFromStored(x,2,12),2,12).finalScore,100);
 assert.equal(c.dcBuildGradebookFields(x,2,12).q2_sumatif,100);
 x.rawScores.summativeMiniWebApp=100;x.rubricScores.summativeMiniWebApp.criteria.bootstrapUi=20;
 assert.equal(c.dcBuildGradebookFields(x,2,12).q2_sumatif,100);
});
test('an explicitly recorded zero remains zero, not full marks',()=>{
 const x=plain(c.sample);for(const a of c.dcGetCourseConfig(2,12).assessments){for(const k of a.criteria)x.rubricScores[a.id].criteria[k.id]=0;x.rubricScores[a.id].note='dinilai';x.rawScores[a.id]=0;}
 assert.equal(c.dcCalculateSummary(c.dcDraftFromStored(x,2,12),2,12).finalScore,0);
 assert.deepEqual(plain(c.dcBuildGradebookFields(x,2,12)),{q2_f1:0,q2_f2:0,q2_f3:0,q2_sumatif:0});
});
console.log(n,'tests passed');
