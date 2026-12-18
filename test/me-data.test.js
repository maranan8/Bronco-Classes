import test from 'node:test';
import assert from 'node:assert/strict';
import { departmentDefinitions } from '../src/data.js';
import { gpaData, gpaSourceUrl } from '../src/gpa-data.js';
import { rankCourses } from '../src/course-search.js';
import { filterProfessors, professorsForSchedule, ratingFor } from '../src/professor-search.js';
import { defaultScheduleTermId } from '../src/schedule-data-terms.js';

const me = departmentDefinitions.ME;

test('Mechanical Engineering includes each CPP section once in the correct term', () => {
  assert.equal(me.college, 'College of Engineering');
  assert.equal(me.name, 'Mechanical Engineering');
  assert.equal(defaultScheduleTermId, '2273');
  for (const [term, courseCount, sectionCount] of [['2273', 48, 190], ['2267', 44, 194], ['2265', 28, 39]]) {
    const schedule = me.scheduleDataByTerm[term];
    const courses = me.coursesByTerm[term];
    assert.equal(courses.length, courseCount);
    assert.deepEqual(courses.map((course) => course.code), Object.keys(schedule.courses));
    const sections = courses.flatMap(({ code }) => schedule.courses[code]);
    assert.equal(sections.length, sectionCount);
    assert.equal(new Set(sections.map((section) => section.classNumber)).size, sectionCount);
    for (const course of courses) {
      assert.match(course.code, /^ME \d{4}[AL]?$/);
      assert.ok(course.terms.includes(schedule.metadata.term.split(' ')[0]));
      assert.ok(me.areas.includes(course.area));
      for (const section of schedule.courses[course.code]) {
        assert.equal(section.code, course.code);
        assert.ok(section.section && section.classNumber && section.instructor);
        assert.ok(section.title.startsWith(course.title));
        if (typeof course.units === 'number') assert.equal(course.units, section.units);
      }
    }
  }
});

test('ME special topics reflect the selected term and include every topic in search', () => {
  const spring = me.coursesByTerm['2273'];
  assert.equal(rankCourses(spring, 'ME 1001L')[0].title, 'Engineering Graphics and Visualization Laboratory');
  assert.equal(rankCourses(spring, 'engineering electrochemistry')[0].code, 'ME 4990');
  assert.equal(rankCourses(spring, 'ME 4990')[0].units, '2–3');
  assert.equal(rankCourses(spring, 'nanotechnology').length, 0);
  assert.equal(rankCourses(me.coursesByTerm['2265'], 'nanotechnology')[0].code, 'ME 4990');
});

test('ME combines faculty and adjuncts with scheduled instructors without duplicating aliases', () => {
  const professors = professorsForSchedule(me, me.scheduleDataByTerm['2273']);
  assert.equal(professors.filter((p) => p.courses.length).length, 56);
  assert.equal(professors.filter((p) => p.verifiedProfile).length, 46);
  assert.equal(professors.filter((p) => p.title === 'Adjunct Faculty').length, 18);
  assert.ok(professors.every((p) => p.name !== 'Staff'));
  assert.ok(professors.some((p) => p.name === 'Alex Figueroa' && p.courses.includes('ME 1001L')));
  for (const query of ['Matt Fronk', 'Carlos Castro Candelas', 'Alejandra Hormaza', 'Kevin Anderson']) {
    const matches = filterProfessors(professors, query);
    assert.equal(matches.length, 1);
    assert.ok(matches[0].courses.length);
    assert.match(matches[0].email, /@cpp\.edu$/);
    assert.equal(matches[0].source, 'https://www.cpp.edu/engineering/me/faculty.shtml');
  }
  assert.equal(filterProfessors(professors, 'renewable energy ME 3070')[0].name, 'Alejandra Hormaza Mejia');
});

test('ME historical GPAs use the distribution for the exact course code', () => {
  const unavailable = [];
  for (const { code } of me.courses) {
    const record = gpaData.courses[code];
    if (record === null) {
      unavailable.push(code);
      continue;
    }
    assert.ok(record.average >= 0 && record.average <= 4);
    assert.ok(Number.isInteger(record.records) && record.records > 0);
    assert.equal(gpaSourceUrl(code), `https://myclassgrades.com/school/cpp/course/${code.replace(' ', '-')}`);
  }
  assert.deepEqual(unavailable, ['ME 2401', 'ME 2401L', 'ME 4000', 'ME 6940', 'ME 6950', 'ME 6960', 'ME 6990']);
  assert.deepEqual(gpaData.courses['ME 2150'], { average: 1.87, records: 3270 });
  assert.deepEqual(gpaData.courses['ME 2331L'], { average: 3.31, records: 2490 });
});

test('ME instructor ratings resolve consistently in the directory and the schedule', () => {
  const names = new Set();
  const urls = new Set();
  for (const schedule of Object.values(me.scheduleDataByTerm)) {
    for (const professor of professorsForSchedule(me, schedule)) {
      names.add(professor.name);
      const rating = ratingFor(professor.name);
      if (professor.scheduleName) assert.equal(ratingFor(professor.scheduleName), rating);
      if (!rating) continue;
      assert.match(rating.url, /^https:\/\/www\.ratemyprofessors\.com\/professor\/\d+$/);
      assert.ok(rating.rating >= 1 && rating.rating <= 5);
      assert.ok(rating.difficulty >= 1 && rating.difficulty <= 5);
      assert.ok(Number.isInteger(rating.count) && rating.count > 0);
      assert.ok(rating.wouldTakeAgain >= 0 && rating.wouldTakeAgain <= 100);
      urls.add(rating.url);
    }
  }
  assert.equal(names.size, 67);
  assert.equal(urls.size, 57);
  assert.equal(ratingFor('Paul Nissenson').count, 18);
  assert.equal(ratingFor('Matt Fronk').url, 'https://www.ratemyprofessors.com/professor/3162125');
  assert.equal(ratingFor('Josef Velten'), undefined);
  assert.equal(ratingFor('Staff'), undefined);
});
