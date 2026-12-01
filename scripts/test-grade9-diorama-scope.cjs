'use strict';
const assert = require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const ctx={}; ctx.window=ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('js/assessment-config.js','utf8'),ctx);
const course=ctx.dcGetCourseConfig(2,9), a=course.assessments.find(a=>a.id==='vrDiorama');
assert.equal(a.criteria.some(c=>c.id==='animation'),false,'Animation must not be scored');
assert.equal(a.criteria.find(c=>c.id==='model').max,20);
assert.equal(a.criteria.length,10);
assert.equal(a.criteria.reduce((n,c)=>n+c.max,0),100);
assert.equal(a.weight,50);
assert.equal(course.assessments.find(a=>a.id==='vrWalkthrough').weight,10);
const draft=ctx.dcCreateEmptyDraft(2,9);
for(const c of a.criteria) draft.rubricScores[a.id].criteria[c.id]=c.max;
assert.equal(ctx.dcCalculateSummary(draft,2,9).rawScores[a.id],100);
let stored=ctx.dcBuildStoredRecord(draft,2,'test',9);
stored.rubricScores[a.id].criteria.animation=10;
assert.equal(ctx.dcCalculateSummary(ctx.dcDraftFromStored(stored,2,9),2,9).rawScores[a.id],100);
for(const [file,label] of [['data.js','model pihak ketiga'],['data-en.js','third-party model']]) {
 const s=fs.readFileSync(`grade9-vr/${file}`,'utf8');
 const tasks=s.split('"minimumTarget":').at(-1).split('\n')[0];
 assert.match(tasks,new RegExp(label,'i'));
 assert.doesNotMatch(tasks,/interaksi|interaction|animation|animasi/i);
}
console.log('PASS: diorama scope, full 100, unused historical animation, unchanged weights, ID/EN final brief');
