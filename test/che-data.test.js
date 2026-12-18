import test from 'node:test';
import assert from 'node:assert/strict';
import { departmentDefinitions } from '../src/data.js';
import { sectionInstructors } from '../src/department-courses.js';
import { gpaData, gpaSourceUrl } from '../src/gpa-data.js';
import { filterProfessors, professorsForSchedule, ratingFor } from '../src/professor-search.js';

const che = departmentDefinitions.CHE;
const spring = che.scheduleDataByTerm['2273'];
const fall = che.scheduleDataByTerm['2267'];

test('Chemical Engineering preserves the CPP course and section lists for each term', () => {
  assert.equal(che.college, 'College of Engineering');
  assert.equal(che.name, 'Chemical Engineering');
  assert.equal(che.courses.length, 27);
  for (const [term, codes, count] of [['2273', 26, 57], ['2267', 20, 42], ['2265', 2, 2]]) {
    const schedule = che.scheduleDataByTerm[term];
    const courses = che.coursesByTerm[term];
    assert.equal(courses.length, codes);
    assert.deepEqual(courses.map(c => c.code), Object.keys(schedule.courses));
    const sections = Object.values(schedule.courses).flat();
    assert.equal(sections.length, count);
    assert.equal(new Set(sections.map(s => s.classNumber)).size, count);
    for (const course of courses) {
      assert.ok(course.code.startsWith('CHE '));
      assert.ok(course.terms.includes(schedule.metadata.term.split(' ')[0]));
      assert.ok(che.areas.includes(course.area));
      for (const section of schedule.courses[course.code]) {
        assert.equal(section.title, course.title);
        assert.equal(section.units, course.units);
        assert.ok(section.section && section.instructor && section.classNumber);
      }
    }
  }
});

test('CHE 1311 keeps both co-instructors on a single Fall section', () => {
  const shared = fall.courses['CHE 1311'].filter(s => s.classNumber === '73636');
  assert.equal(shared.length, 1);
  assert.deepEqual(sectionInstructors(shared[0]), ['Laila Jallo', 'Christianto Wibowo']);
  const instructors = filterProfessors(professorsForSchedule(che, fall), 'CHE1311');
  assert.deepEqual(instructors.map(p => p.name), ['Alan Fuchs', 'Christianto Wibowo', 'Laila J. Jallo']);
});

test('CHE grades link to exact codes, including both writing and laboratory suffixes', () => {
  const unavailable = che.courses.filter(c => !gpaData.courses[c.code]);
  assert.ok(unavailable.every(c => ['CHE 4000', 'CHE 4321'].includes(c.code)));
  for (const { code } of che.courses) {
    const record = gpaData.courses[code];
    if (record === null) continue;
    assert.ok(Number.isInteger(record.records) && record.records > 0);
    assert.equal(gpaSourceUrl(code), 'https://myclassgrades.com/school/cpp/course/' + code.replace(' ', '-'));
  }
});

test('CHE directory includes lecturers and keeps verified profiles even before the first review', () => {
  const professors = professorsForSchedule(che, spring);
  assert.equal(professors.length, 17);
  assert.equal(professors.filter(p => p.courses.length).length, 14);
  assert.equal(professors.filter(p => p.title === 'Lecturer').length, 4);
  assert.equal(professors.filter(p => p.career && p.source.startsWith('https://www.cpp.edu/')).length, 14);
  assert.equal(filterProfessors(professors, 'aerogels')[0].name, 'Winny Dong');
  assert.equal(ratingFor('Laila Jallo'), ratingFor('Laila J. Jallo'));
  const profiles = professors.map(p => ratingFor(p.name)).filter(Boolean);
  assert.equal(new Set(profiles.map(p => p.url)).size, 14);
  assert.ok(profiles.filter(p => p.count > 0).length >= 12);
  assert.equal(ratingFor('Musa Najimu').url, 'https://www.ratemyprofessors.com/professor/5209444');
  assert.equal(ratingFor('Christianto Wibowo').url, 'https://www.ratemyprofessors.com/professor/3165453');
  assert.equal(ratingFor('Joshua Wilson'), undefined);
});
