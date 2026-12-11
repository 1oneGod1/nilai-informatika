const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const c={URL};c.window=c;vm.createContext(c);
for(const n of ['assessment-config','grade8-game-assessment'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../js',n+'.js'),'utf8'),c);
const run=s=>vm.runInContext(s,c);
assert.equal(run('dcGetCourseConfig(2,8).assessments.map(a=>a.weight).join()'),'22.5,22.5,22.5,22.5,10');
for(const [i,w] of [22.5,22.5,22.5,22.5,10].entries()){
 c.i=i;
 const out=run(`(()=>{const d=dcCreateEmptyDraft(2,8),a=G8_GAME_ASSESSMENTS[i];d.reviewed[a.id]=true;for(const k of a.criteria)d.rubricScores[a.id].criteria[k.id]=k.max;return dcBuildGradebookFields(dcBuildStoredRecord(d,2,'test',8),2,8)})()`);
 assert.equal(out.q2_sumatif,w);
 assert.equal(out['q2_f'+(i+1)],100);
}
assert.equal(run(`(()=>{const d=dcCreateEmptyDraft(2,8);for(const a of G8_GAME_ASSESSMENTS){d.reviewed[a.id]=true;for(const k of a.criteria)d.rubricScores[a.id].criteria[k.id]=k.max}return dcBuildGradebookFields(dcBuildStoredRecord(d,2,'test',8),2,8).q2_sumatif})()`),100);
console.log('Grade 8 Q2: project weights, maximum Sumatif, and formative scores verified');
