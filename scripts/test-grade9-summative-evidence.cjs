// Grade 9 Q2: rubric components 04 (VR Diorama) and 05 (Walkthrough) show the student's
// meeting-6 submission in the rubric workspace (view + feedback, no lateness calculator).
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const mk=()=>({innerHTML:'',contains:()=>false,querySelector:()=>({addEventListener(){},dataset:{},value:''}),scrollIntoView(){}});
const panel=mk(),list=mk();
const c={document:{addEventListener(){},activeElement:null,getElementById:id=>id==='g9EvidencePanel'?panel:id==='g9VrMonitorList'?null:null},escHtml:s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]))};
c.window=c;c.URL=URL;vm.createContext(c);
for(const f of ['assessment-config','grade9-vr-submissions','teacher-assessment'])vm.runInContext(fs.readFileSync(`js/${f}.js`,'utf8'),c);
const run=s=>vm.runInContext(s,c);
run(`var allSiswa=[{id:'s1',nama:'DAVE ALFONSO',kelas:'9A'}];
Object.assign(dcTeacherState,{grade:9,quarter:2,studentId:'s1',draft:dcCreateEmptyDraft(2,9)});
G9VrMonitor.onProgress({s1:{grade9Vr:{student:{lessons:{6:{projectUrl:'https://app.bsd.education/x/diorama',evidence:'Diorama hutan',reflection:'r',submission:{version:2,submittedAt:1796900000000,projectUrl:'https://app.bsd.education/x/diorama',evidence:'Diorama hutan',reflection:'r'}}}}}}});`);
for(const id of ['vrDiorama','vrWalkthrough']){
  panel.innerHTML='';run(`dcTeacherState.selectedAssessmentId='${id}';G9VrMonitor.renderEvidence(true);`);
  assert.match(panel.innerHTML,/Kiriman siswa/,id);
  assert.match(panel.innerHTML,/Kiriman v2/,id);
  assert.match(panel.innerHTML,/https:\/\/app\.bsd\.education\/x\/diorama/,id);
  assert.match(panel.innerHTML,/Diorama hutan/,id);
  assert.match(panel.innerHTML,/<option value="6" selected>/,id);
  assert.match(panel.innerHTML,/Kirim feedback pertemuan 6/,id);
  assert.doesNotMatch(panel.innerHTML,/g9vr-apply|Terapkan keterlambatan/,id+' has no lateness calculator');
}
// Panel container is rendered for 04/05 in the rubric workspace.
const ta=fs.readFileSync('js/teacher-assessment.js','utf8');
assert.match(ta,/"vrDiorama","vrWalkthrough"\]\.includes\(assessment\.id\)/);
// F1 still uses the lateness calculator, and no grade fields change for 04/05.
panel.innerHTML='';run(`dcTeacherState.selectedAssessmentId='vrFundamentals';G9VrMonitor.renderEvidence(true);`);
assert.match(panel.innerHTML,/Terapkan keterlambatan/);
// Student without meeting-6 submission: clear message, no feedback button.
run(`G9VrMonitor.onProgress({});dcTeacherState.selectedAssessmentId='vrDiorama';G9VrMonitor.renderEvidence(true);`);
assert.match(panel.innerHTML,/Belum ada bukti di CS\.Report/);
assert.doesNotMatch(panel.innerHTML,/Kirim feedback/);
console.log('PASS grade 9 Q2 rubric 04/05 show meeting-6 submission');
