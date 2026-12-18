import test from 'node:test';
import assert from 'node:assert/strict';
import { courses, departmentDefinitions } from '../src/data.js';
import { buildCourseIndex, rankCourses } from '../src/course-search.js';
import { defaultScheduleTermId } from '../src/schedule-data-terms.js';

const catalog = buildCourseIndex(departmentDefinitions, defaultScheduleTermId);
const allCourses = [...catalog.values()];

test('puts a title match before related tag and description matches', () => {
  const results = rankCourses(courses, 'Machine Learning');

  assert.equal(results[0].code, 'CS 4210');
  assert.deepEqual(new Set(results.slice(1).map(({ code }) => code)), new Set(['CS 4190', 'CS 4200', 'CS 5215']));
});

test('prioritizes an exact course code', () => {
  const results = rankCourses(courses, 'CS 2400');

  assert.equal(results[0].code, 'CS 2400');
});

test('still requires every query word to match', () => {
  const results = rankCourses(courses, 'machine cryptography');

  assert.deepEqual(results, []);
});

test('global search ranks compact and spaced codes identically across departments', () => {
  for (const code of ['CS 3010', 'ECE 1101', 'ECE 1101L', 'CIS 1010', 'CHE 3221LW', 'CHE 4801A', 'ME 1001L', 'CS 3750WH']) {
    const spaced = rankCourses(allCourses, code);
    const compact = rankCourses(allCourses, code.toLowerCase().replace(' ', ''));
    assert.equal(spaced[0].code, code);
    assert.deepEqual(compact, spaced);
  }
  assert.deepEqual(rankCourses(allCourses, '  eCe   1101 ').map(c => c.code), ['ECE 1101', 'ECE 1101L']);
  assert.equal(rankCourses(allCourses, 'ME1101')[0].code, 'ME 1101');
  assert.equal(rankCourses(allCourses, 'ECE11')[0].code, 'ECE 1101');
});

test('global results use the matching department and an available schedule', () => {
  const circuits = catalog.get('ECE 1101');
  assert.equal(circuits.departmentId, 'ECE');
  assert.equal(circuits.schedule, departmentDefinitions.ECE.scheduleDataByTerm[defaultScheduleTermId]);
  assert.ok(circuits.schedule.courses[circuits.code].length);
  const summer = catalog.get('ME 5300');
  assert.equal(summer.schedule.metadata.termId, '2265');
  assert.ok(summer.schedule.courses[summer.code].length);
  const departments = new Set(rankCourses(allCourses, 'machine learning').map(c => c.departmentId));
  assert.ok(departments.has('CS') && departments.has('ECE'));
});
