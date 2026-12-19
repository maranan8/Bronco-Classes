import test from 'node:test';
import assert from 'node:assert/strict';
import { departmentDefinitions } from '../src/data.js';
import { filterProfessors, professorsForSchedule, ratingFor } from '../src/professor-search.js';
import { sectionInstructors } from '../src/department-courses.js';
import { buildCourseIndex, rankCourses } from '../src/course-search.js';
import { gpaData, gpaSourceUrl } from '../src/gpa-data.js';
import { namesMatch } from '../src/name-matching.js';

// CPP public schedule, December 18, 2026. Each tuple counts codes, sections and named instructors.
const audited = {
  CS: { 2273: [51, 118, 36], 2267: [56, 149, 40], 2265: [22, 24, 13] },
  ECE: { 2273: [54, 165, 52], 2267: [50, 159, 50], 2265: [33, 40, 14] },
  CIS: { 2273: [20, 73, 31], 2267: [21, 69, 32], 2265: [12, 14, 7] },
  ARO: { 2273: [41, 96, 35], 2267: [32, 81, 30], 2265: [11, 11, 9] },
  MHR: { 2273: [28, 73, 25], 2267: [25, 58, 24], 2265: [17, 23, 10] },
  MAT: { 2273: [51, 250, 93], 2267: [51, 268, 95], 2265: [13, 18, 11] }
};

const { CS, ECE, CIS } = departmentDefinitions;
for (const [subject, terms] of Object.entries(audited)) {
  const department = departmentDefinitions[subject];
  test(`${subject} preserves CPP sections and teaching assignments across terms`, () => {
    const union = new Set();
    let roster;
    for (const [term, [courses, sections, instructors]] of Object.entries(terms)) {
      const schedule = department.scheduleDataByTerm[term];
      const rows = Object.values(schedule.courses).flat();
      const people = professorsForSchedule(department, schedule);
      const codes = department.coursesByTerm[term].map(course => course.code);
      assert.equal(codes.length, courses);
      assert.deepEqual(codes, Object.keys(schedule.courses));
      codes.forEach(code => union.add(code));
      assert.equal(rows.length, sections);
      assert.equal(new Set(rows.map(row => row.classNumber)).size, sections);
      assert.equal(people.filter(p => p.courses.length).length, instructors);
      const names = people.map(p => p.name);
      if (roster) assert.deepEqual(names, roster);
      roster = names;
      assert.ok(!names.includes('Staff'));
      for (const row of rows) {
        assert.match(row.dates, /^\d{4}-\d{2}-\d{2} to \d{4}-\d{2}-\d{2}$/);
        for (const name of sectionInstructors(row)) {
          if (name === 'Staff') continue;
          const matches = people.filter(p => namesMatch(p.name, name) || p.scheduleName === name);
          assert.equal(matches.length, 1, name);
          assert.ok(matches[0].courses.includes(row.code));
          assert.equal(ratingFor(matches[0].name), ratingFor(name));
        }
      }
    }
    assert.deepEqual(new Set(department.courses.map(c => c.code)), union);
  });
}

test('CS preserves intersession dates, summer-only courses and advising guidance', () => {
  const spring = Object.values(CS.scheduleDataByTerm[2273].courses).flat();
  assert.equal(spring.filter(row => row.dates === '2026-12-28 to 2027-01-20').length, 14);
  const index = buildCourseIndex(departmentDefinitions, '2273');
  assert.equal(index.get('CS 4651').schedule.metadata.termId, '2265');
  assert.equal(index.get('CS 2400').prerequisite, 'CS 1300, CS 1400 and MAT 1140');
  assert.equal(index.get('CS 4410').units, '1–2');
  assert.equal(index.get('CIS 2100').title, 'Programming for Business Analytics');
  assert.equal(CIS.coursesByTerm[2265].find(c => c.code === 'CIS 2100').title, 'Programming for Business');
});

test('ECE shows all section topics and the correct unit range for each term', () => {
  const spring = ECE.coursesByTerm[2273];
  const fall = ECE.coursesByTerm[2267];
  assert.equal(rankCourses(spring, 'computer vision')[0].code, 'ECE 4990');
  assert.equal(rankCourses(fall, 'database management')[0].code, 'ECE 4990');
  assert.equal(rankCourses(spring, 'database management').length, 0);
  assert.equal(spring.find(c => c.code === 'ECE 6960').units, '2–3');
  assert.equal(fall.find(c => c.code === 'ECE 6960').units, '1–3');
  assert.equal(rankCourses(spring, 'ECE4990L')[0].units, 1);
});

test('CIS co-instructors share a single section', () => {
  const rows = CIS.scheduleDataByTerm[2267].courses['CIS 2100'].filter(row => row.classNumber === '71140');
  assert.equal(rows.length, 1);
  assert.deepEqual(sectionInstructors(rows[0]), ['Mehrdad Koohikamali', 'Manish Shrivastav']);
});

test('directory matches verified aliases, accents, titles and department-specific offices', () => {
  const prof = (department, query) => {
    const matches = filterProfessors(professorsForSchedule(department, department.scheduleDataByTerm[2273]), query);
    assert.equal(matches.length, 1, query);
    return matches[0];
  };
  assert.equal(prof(CS, 'Danica Cariaga').email, 'dcariaga@cpp.edu');
  assert.equal(prof(CS, 'Edwin Rodriguez').name, 'Edwin Rodríguez');
  assert.equal(prof(CS, 'Qichao Dong').name, 'Matt Dong');
  assert.equal(prof(ECE, 'Sean Monemi').name, 'Saeed Monemi');
  assert.equal(prof(CS, 'Devika Maini').title, 'Lecturer');
  assert.equal(prof(CIS, 'Devika Maini').title, 'Adjunct Professor');
  assert.equal(prof(CIS, 'Indira Guzman').title, 'Associate Professor');
  assert.equal(prof(CIS, 'Deepti Agrawal').office, 'Building 164, Room 3027');
  assert.equal(ratingFor('Sean Monemi').url, 'https://www.ratemyprofessors.com/professor/848939');
  assert.equal(ratingFor('Daisy Tang').url, 'https://www.ratemyprofessors.com/professor/1886393');
});

test('newly matched historical grades use their exact source code', () => {
  for (const code of ['CS 4651', 'ECE 4301', 'CS 3750W', 'CIS 3252W']) {
    assert.ok(gpaData.courses[code].records > 0);
    assert.ok(gpaSourceUrl(code).endsWith('/' + code.replace(' ', '-')));
  }
});
