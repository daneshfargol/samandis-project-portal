const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const catalog = require('../hr-learning-paths.js');
test('every position in the current personnel seed has a curated learning path', () => {
 const source=fs.readFileSync(path.join(__dirname,'../hr-v1.js'),'utf8');
 const positions=[...new Set([...source.matchAll(/position:'([^']+)'/g)].map(m=>m[1]))];
 assert(positions.length>0);
 for(const position of positions)assert(catalog.forPosition(position).length>0,position);
});
test('courses have stable unique IDs and direct HTTPS provider links', () => {
 assert.equal(new Set(catalog.courses.map(c=>c.id)).size,catalog.courses.length);
 for(const role of catalog.paths)for(const step of role.steps){
  const course=catalog.courses.find(c=>c.id===step.id);assert(course,step.id);
  assert.equal(new URL(course.url).protocol,'https:');
  assert(course.source&&course.language&&course.description);
 }
});
test('security staff do not receive engineering courses merely because of their HSE unit', () => {
 for(const role of ['نگهبان','نگهبان روز','نگهبان شب']){
  const courses=catalog.forPosition(role).map(c=>c.id);
  assert(courses.includes('lp-security'));assert(courses.includes('lp-fire'));
  assert(!courses.includes('lp-concrete'));assert(!courses.includes('lp-mep'));
 }
 assert(catalog.forPosition('کارشناس کنترل پروژه').some(c=>c.id==='lp-cost-control'));
 assert.equal(catalog.forPosition('عنوان تعریف‌نشده').length,0);
});
