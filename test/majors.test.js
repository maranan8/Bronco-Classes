import test from 'node:test';
import assert from 'node:assert/strict';
import { departmentDefinitions } from '../src/data.js';
import { majors, findMajor, catalogSelection, profileFields } from '../src/majors.js';
import { buildCourseIndex } from '../src/course-search.js';
import { defaultScheduleTermId } from '../src/schedule-data-terms.js';
import { professorsForSchedule } from '../src/professor-search.js';

const { ECE } = departmentDefinitions;
const select = query => catalogSelection(new URLSearchParams(query));

test('major codes are unique and every major belongs to one registered department', () => {
  assert.equal(new Set(majors.map(m => m.id.toLowerCase())).size, majors.length);
  assert.deepEqual(new Set(majors.map(m => m.department)), new Set(Object.values(departmentDefinitions)));
  for (const major of majors) {
    assert.equal(findMajor(major.name), major);
    assert.equal(select('major=' + major.id).department, major.department);
  }
});

test('EE and CpE browse the same ECE schedules and instructor directory', () => {
  assert.deepEqual(majors.filter(m => m.department === ECE).map(m => m.id), ['EE', 'CpE']);
  assert.equal(findMajor('EE').name, 'Electrical Engineering');
  assert.equal(findMajor('cpe').name, 'Computer Engineering');
  const ee = select('major=EE').department;
  const cpe = select('major=CpE').department;
  assert.equal(ee, ECE);
  assert.equal(cpe, ECE);
  const schedule = ee.scheduleDataByTerm[defaultScheduleTermId];
  const roster = professorsForSchedule(cpe, schedule);
  assert.equal(new Set(roster.map(p => p.name)).size, roster.length);
  const index = buildCourseIndex(departmentDefinitions, defaultScheduleTermId);
  assert.equal(index.get('ECE 1101').schedule, schedule);
  assert.equal([...index.keys()].filter(code => code.startsWith('ECE ')).length, ECE.courses.length);
  assert.ok(!index.has('EE 1101') && !index.has('CpE 1101'));
});

test('legacy department links and unrecognized majors never guess a degree', () => {
  const legacy = select('department=ECE&course=ECE1101');
  assert.equal(legacy.department, ECE);
  assert.equal(legacy.major, undefined);
  assert.equal(select('department=CS').department, departmentDefinitions.CS);
  assert.equal(select('department=constructor').department, null);
  assert.equal(select('major=unknown').department, null);
  assert.equal(findMajor('Electrical & Computer Engineering'), undefined);
});

test('catalog year is optional and independent of class year and schedule term', () => {
  const data = new URLSearchParams({ displayName: ' Sam ', major: 'CpE', classYear: '2029', catalogYear: '2025' });
  assert.deepEqual(profileFields(data), {
    display_name: 'Sam', major: 'Computer Engineering', class_year: 2029, catalog_year: 2025
  });
  data.set('major', 'EE');
  data.set('catalogYear', '2024');
  assert.equal(profileFields(data).major, 'Electrical Engineering');
  assert.equal(profileFields(data).catalog_year, 2024);
  data.set('catalogYear', '');
  assert.equal(profileFields(data).catalog_year, null);
});

test('pre-migration profiles retain custom majors without writing a missing catalog column', () => {
  for (const otherMajor of ['ECE', 'Electrical & Computer Engineering', 'Architecture']) {
    const data = new URLSearchParams({ displayName: 'Sam', major: 'other', otherMajor });
    assert.deepEqual(profileFields(data), { display_name: 'Sam', major: otherMajor, class_year: null });
  }
});
