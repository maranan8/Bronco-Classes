import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from '../src/data.js';
import { rankCourses } from '../src/course-search.js';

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
