import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProfessors } from '../src/professor-search.js';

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
});

test('requires every search word to match', () => {
  assert.deepEqual(filterProfessors(professors, 'machine web'), []);
});
