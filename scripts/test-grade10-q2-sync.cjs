// Grade 10 Q2 (Build Your Tech Startup): buku nilai mengikuti rubrik.
// - Sumatif = kartu Nilai akhir (1 desimal) begitu rubrik memiliki skor.
// - F hanya untuk proyek yang sudah bernilai; proyek kosong (presentasi belum dinilai) tidak ditulis 0.
// - Simpan rubrik tidak menimpa F yang sudah terisi bila rubrik proyek itu tidak berubah.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c={document:{addEventListener(){},getElementById:()=>null},escHtml:String};c.window=c;vm.createContext(c);
for(const f of ['assessment-config','grade9-vr-submissions','grade8-game-assessment'])vm.runInContext(fs.readFileSync(`js/${f}.js`,'utf8'),c);
const run=s=>vm.runInContext(s,c);
const J=s=>JSON.parse(run(`JSON.stringify(${s})`));
assert.equal(run('dcGetCourseConfig(2,10).id'),'buildTechStartup');
// T1-T3 dinilai, T4/T5 belum.
run(`var d=dcCreateEmptyDraft(2,10);
Object.assign(d.rubricScores.techFuture.criteria,{stepsExplore:10,stepsProject:30,titleImage:14,description:12,uses:13,links:9});
Object.assign(d.rubricScores.businessBrainstorm.criteria,{stepsProject:40,titleImage:9,problem:7,ideas:9,prototype:4,testing:7});
Object.assign(d.rubricScores.businessBranding.criteria,{stepsProject:40,mission:18,logo:16,colorTheme:17});
var r=dcBuildStoredRecord(d,2,'t',10);var f=dcBuildGradebookFields(r,2,10);`);
const card=run('Number(dcFormatOneDecimal(dcCalculateSummary(dcDraftFromStored(r,2,10),2,10).finalScore))');
assert.deepEqual(J('f'),{q2_f1:88,q2_f2:76,q2_f3:91,q2_sumatif:card});
assert.equal(card,51);
// Rubrik kosong: tidak ada Sumatif / F (tidak menulis 0).
assert.deepEqual(J(`dcBuildGradebookFields(dcBuildStoredRecord(dcCreateEmptyDraft(2,10),2,'t',10),2,10)`),{});
// Satu desimal seperti kartu.
run(`var d2=dcCreateEmptyDraft(2,10);d2.rubricScores.businessBranding.criteria.stepsProject=33.4;var r2=dcBuildStoredRecord(d2,2,'t',10);`);
assert.equal(run('dcBuildGradebookFields(r2,2,10).q2_sumatif'),6.7);
// Simpan ulang: T4 dinilai (presentasi); F1 berisi potongan telat 85 dan F2 ketetapan guru tidak ikut ditimpa.
run(`var prev=r;var d3=dcDraftFromStored(prev,2,10);Object.assign(d3.rubricScores.businessWebsite.criteria,Object.fromEntries(dcGetCourseConfig(2,10).assessments[3].criteria.map(k=>[k.id,k.max])));
var r3=dcBuildStoredRecord(d3,2,'t',10);var student={q2_f1:85,q2_f2:80,q2_f3:'',q2_f5:''};
var f3=dcKeepUnchangedFormativeFields(dcBuildGradebookFields(r3,2,10),prev,r3,student,2,10);`);
assert.deepEqual(Object.keys(J('f3')).sort(),['q2_f3','q2_f4','q2_sumatif'],'F1/F2 dipertahankan, F3 kosong diisi, F4 baru, F5 tetap kosong');
assert.equal(run('f3.q2_f4'),100);
// Rubrik T1 diubah guru -> F1 mengikuti rubrik.
run(`var d4=dcDraftFromStored(r3,2,10);d4.rubricScores.techFuture.criteria.links=15;var r4=dcBuildStoredRecord(d4,2,'t',10);
var f4=dcKeepUnchangedFormativeFields(dcBuildGradebookFields(r4,2,10),r3,r4,{q2_f1:85,q2_f2:80,q2_f3:91,q2_f4:100},2,10);`);
assert.deepEqual(J('f4'),{q2_f1:94,q2_sumatif:run('Number(dcFormatOneDecimal(dcCalculateSummary(dcDraftFromStored(r4,2,10),2,10).finalScore))')});
// Course lain tidak terpengaruh helper.
run(`var g9=dcBuildStoredRecord(dcCreateEmptyDraft(2,12),2,'t',12);var o={q2_f1:1};`);
assert.deepEqual(J(`dcKeepUnchangedFormativeFields(o,g9,g9,{q2_f1:5},2,12)`),{q2_f1:1});
// teacher.js: Buku Nilai kelas 10 Q2 menampilkan/menyinkronkan Sumatif dari rubrik, tanpa kolom F.
const src=fs.readFileSync('js/teacher.js','utf8');
const fn=src.slice(src.indexOf('function getStudentAutoFormativeFields'),src.indexOf('function usesOverallAssessmentAsSummative'));
run(`var getTeacherStudentGrade=s=>10;var grade10UiUxProgressByStudent={};var buildGrade10AutoGradebookFields=()=>({});${fn}`);
assert.deepEqual(J(`getStudentAutoFormativeFields({digitalCitizenshipAssessment:{q2:r}},2)`),{q2_sumatif:card});
assert.deepEqual(J(`getStudentAutoFormativeFields({digitalCitizenshipAssessment:{}},2)`),{});
assert.deepEqual(J(`getStudentAutoFormativeFields({q1_f1:70},1)`),{q1_f1:70});
const uses=src.slice(src.indexOf('function usesOverallAssessmentAsSummative'),src.indexOf('function getConfiguredFormativeCount'));
run(uses);assert.equal(run('usesOverallAssessmentAsSummative(10,2,r)'),true);
console.log('PASS grade 10 Q2 buku nilai mengikuti rubrik');
