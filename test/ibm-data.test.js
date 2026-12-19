import test from 'node:test';
import assert from 'node:assert/strict';
import { departmentDefinitions } from '../src/data.js';
import { findMajor } from '../src/majors.js';
import { buildCourseIndex } from '../src/course-search.js';
import { professorsForSchedule, ratingFor } from '../src/professor-search.js';
import { gpaData, gradeUrl } from '../src/gpa-data.js';

const { IBM } = departmentDefinitions;
const index = buildCourseIndex(departmentDefinitions, '2273');

test('MM uses one shared IBM schedule, including International Business courses', () => {
  assert.equal(findMajor('MM').department, IBM);
  assert.equal(IBM.college, 'College of Business Administration');
  assert.equal(IBM.courses.length, 45);
  for (const [term, count, sections] of [['2273', 32, 68], ['2267', 26, 54], ['2265', 14, 18]]) {
    const { courses } = IBM.scheduleDataByTerm[term];
    const rows = Object.values(courses).flat();
    assert.equal(Object.keys(courses).length, count);
    assert.equal(rows.length, sections);
    assert.equal(new Set(rows.map(row => row.classNumber)).size, sections);
    assert.ok(rows.every(row => row.code.startsWith('IBM ')));
  }
  assert.equal(index.get('IBM 3101W').departmentId, 'IBM');
  assert.equal(index.get('CIS 3100').departmentId, 'CIS');
});

test('IBM grades use the shared course snapshot and source links', () => {
  assert.ok(IBM.courses.every(({ code }) => Object.hasOwn(gpaData.courses, code)));
  assert.equal(gradeUrl('IBM 3102W'), 'https://myclassgrades.com/school/cpp/course/IBM-3102W');
  assert.ok(gpaData.courses['IBM 3012'].records > 0);
});

test('IBM preserves co-instructors, aliases, source links and the shared CIS profile', () => {
  const people = professorsForSchedule(IBM, IBM.scheduleDataByTerm['2265']);
  assert.equal(people.length, 36);
  assert.ok(people.find(p => p.name === "Xuesong (Sonya) Zhang").career);
  assert.ok(!people.some(p => p.name === 'Staff'));
  assert.equal(people.filter(p => p.name.endsWith('Wang')).length, 1);
  assert.equal(people.find(p => p.name === 'Fan (Ann) Wang').scheduleName, 'Ann Wang');
  for (const name of ['Ali Kowsari', 'L. Lin Ong']) {
    assert.ok(people.find(p => p.name === name).courses.includes('IBM 4141'));
  }
  assert.equal(ratingFor('Xuesong Zhang'), ratingFor('Xuesong (Sonya) Zhang'));
  assert.match(ratingFor('Anthony Kim').url, /professor\/2579575$/);
  assert.ok(people.every(p => p.source.startsWith('https://www.cpp.edu/')));
});
