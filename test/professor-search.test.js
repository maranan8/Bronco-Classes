import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProfessors } from '../src/professor-search.js';
import { firstLastName, namesMatch } from '../src/name-matching.js';
import { professorRatings } from '../src/ratings-data.js';
import { scheduleData as springSchedule } from '../src/schedule-data-spring-2027.js';

const professors = [
  { name: 'Alex Rivera', title: 'Professor', research: ['machine learning'], education: [], courses: ['CS 4200'] },
  { name: 'Jordan Chen', title: 'Lecturer', research: ['web systems'], education: ['Cal Poly Pomona'], courses: ['CS 2250'] }
];

test('finds a professor by name', () => {
  assert.equal(filterProfessors(professors, 'Jordan')[0].name, 'Jordan Chen');
});

test('finds professors by research area, school, or course', () => {
  assert.equal(filterProfessors(professors, 'machine learning')[0].name, 'Alex Rivera');
  assert.equal(filterProfessors(professors, 'Cal Poly')[0].name, 'Jordan Chen');
  assert.equal(filterProfessors(professors, 'CS 4200')[0].name, 'Alex Rivera');
  assert.deepEqual(filterProfessors(professors, 'cs4200'), filterProfessors(professors, 'CS 4200'));
});

test('requires every search word to match', () => {
  assert.deepEqual(filterProfessors(professors, 'machine web'), []);
});

test('matches professor names when one record includes a middle name', () => {
  assert.equal(firstLastName('Edwin José Rodriguez'), 'edwin rodriguez');
  assert.equal(namesMatch('Edwin Rodriguez', 'Edwin José Rodriguez'), true);
});

test('prefers first and last names while ignoring accents', () => {
  assert.equal(namesMatch('Edwin Rodríguez', 'Edwin Rodriguez'), true);
  assert.equal(namesMatch('Edwin Rodriguez', 'Edward Rodriguez'), false);
});

test('includes Rick Ramirez Rate My Professors data', () => {
  assert.deepEqual(professorRatings['Rick Ramirez'], {
    rating: 5.0,
    count: 3,
    difficulty: 2.0,
    wouldTakeAgain: 100,
    url: 'https://www.ratemyprofessors.com/professor/3038180'
  });
});

test('includes CPP Rate My Professors profiles found through school-scoped search', () => {
  assert.equal(professorRatings['Thanh Nguyen'].count, 68);
  assert.equal(professorRatings['Hao Ji'].count, 33);
});

test('keeps the known Spring 2027 CS 4630 section 03 instructor', () => {
  assert.equal(springSchedule.courses['CS 4630'].find(section => section.section === '03').instructor, 'Ericsson Santana Marin');
});

test('does not expose the undocumented CS 4620S schedule row', () => {
  assert.equal(springSchedule.courses['CS 4620S'], undefined);
});
