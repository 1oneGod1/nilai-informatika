const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const area = { classList: { remove() {} }, innerHTML: '' };
const ctx = { URL, document: { getElementById: () => area, addEventListener() {} }, escHtml: String };
ctx.window = ctx;
vm.createContext(ctx);
for (const name of ['assessment-config','grade8-game-assessment','teacher-assessment']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../js', name+'.js'),'utf8'),ctx);
}
function check(points, reviewed, expectedLabel, expectedScore) {
  ctx.fixture = {points,reviewed};
  const book = vm.runInContext(`(() => {
    const student = {nama:'Synthetic',kelas:'8C'};
    const d=dcCreateEmptyDraft(2,8);
    d.rubricScores.g8Game_platformer.criteria.platformer=fixture.points;
    for(let i=0;i<fixture.reviewed;i++) d.reviewed[G8_GAME_ASSESSMENTS[i].id]=true;
    Object.assign(dcTeacherState,{grade:8,quarter:2,draft:d});
    renderDcSummary(dcCalculateSummary(d,2,8),student);
    return dcBuildGradebookFields(dcBuildStoredRecord(d,2,'test',8),2,8).q2_sumatif;
  })()`,ctx);
  assert.equal(book,expectedScore);
  const card = area.innerHTML.match(/class="dc-summary-card dc-summary-final"><span>([^<]+)<\/span><strong>([^<]+)<\/strong>/);
  assert.equal(card?.[1],expectedLabel);
  if (expectedScore === undefined) assert.equal(card?.[2],'—');
  else {
    assert.notEqual(card?.[2],'—','Rubrik must show the same amount as Buku Nilai when scores exist');
    assert.equal(Number(card[2].replace(',','.')),book);
  }
}
check(35,0,'Nilai sementara',7.9);
check(0,0,'Nilai sementara',undefined);
check(0,1,'Nilai sementara',0);
check(35,5,'Nilai akhir',7.9);
console.log('Grade 8 Q2 summary: partial, empty, explicit zero, and final passed');
