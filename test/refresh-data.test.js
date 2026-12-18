import test from 'node:test';
import assert from 'node:assert/strict';
import { parseGrade, parseRating, refresh, selectedSources, serialize } from '../scripts/refresh-data.mjs';
import { gradeUrl, gpaSourceUrl } from '../src/gpa-data.js';
import { profileUrl } from '../src/ratings-data.js';

const date = '2026-12-18';
const gradePage = code => `<meta name="description" content="${code} at Cal Poly Pomona: average GPA 3.30 across 2,235 students. Grade distribution by term." />`;
function profilePage(fields = {}, schoolId = 13914) {
  const store = {
    teacher: {
      __typename: 'Teacher', legacyId: 123, school: { __ref: 'cpp' },
      avgRating: 4.1, numRatings: 43, avgDifficulty: 2.9, wouldTakeAgainPercent: 72.093,
      ...fields
    },
    cpp: { __typename: 'School', legacyId: schoolId }
  };
  return `<script>window.__RELAY_STORE__ = ${JSON.stringify(store)};\n window.process = {};</script>`;
}

test('accepts only the requested CPP course and valid grade distribution', () => {
  const html = gradePage('CHE 3221LW');
  assert.deepEqual(parseGrade(html, 'CHE 3221LW'), { average: 3.3, records: 2235 });
  assert.throws(() => parseGrade(html, 'CHE 3221L'));
  for (const invalid of ['Just a moment', html.replace('Pomona', 'Humboldt'), html.replace('3.30', '4.1'), html.replace('2,235', '0')]) {
    assert.throws(() => parseGrade(invalid, 'CHE 3221LW'));
  }
});

test('writing courses link to their own grade distributions', () => {
  for (const code of ['CS 3750W', 'CIS 3252W', 'CHE 3111W']) {
    assert.equal(gpaSourceUrl(code), gradeUrl(code));
  }
});

test('verifies RMP identity, CPP campus and score ranges', () => {
  assert.deepEqual(parseRating(profilePage(), 123), { rating: 4.1, count: 43, difficulty: 2.9, wouldTakeAgain: 73 });
  assert.equal(parseRating(profilePage({ wouldTakeAgainPercent: -1 }), 123).wouldTakeAgain, null);
  assert.equal(parseRating(profilePage({ wouldTakeAgainPercent: 0 }), 123).wouldTakeAgain, 0);
  assert.throws(() => parseRating(profilePage(), 456));
  assert.throws(() => parseRating(profilePage({}, 1), 123));
  for (const invalid of [{ avgRating: 6 }, { avgDifficulty: null }, { numRatings: 1.5 }, { wouldTakeAgainPercent: 101 }]) {
    assert.throws(() => parseRating(profilePage(invalid), 123));
  }
});

test('keeps zero-review profiles, imports first reviews and guards against a blank replacement', async () => {
  const empty = profilePage({ numRatings: 0, avgRating: 0, avgDifficulty: 0, wouldTakeAgainPercent: -1 });
  assert.deepEqual(parseRating(empty, 123), { count: 0 });
  const source = { keys: [123], snapshot: { 123: { count: 0 } }, parse: parseRating, url: profileUrl };
  const result = await refresh(source, { date, request: async () => ({ status: 200, html: profilePage() }) });
  assert.equal(result.next[123].count, 43);
  assert.equal(result.next[123].checkedAt, date);
  const retry = await refresh({ ...source, snapshot: result.next }, { request: async () => ({ status: 200, html: empty }) });
  assert.equal(retry.errors.length, 1);
  assert.deepEqual(retry.next, result.next);
});

test('retries unavailable codes, deduplicates and preserves values and dates on partial failure', async () => {
  const old = { average: 2, records: 18, checkedAt: '2026-10-01' };
  const snapshot = { 'CS 1000': null, 'CS 2000': old, 'CS 3000': old, 'CS 5000': old };
  const keys = ['CS 1000', 'CS 1000', 'CS 2000', 'CS 3000', 'CS 4000', 'CS 5000'];
  const request = async url => {
    if (url.endsWith('1000')) return { status: 200, html: gradePage('CS 1000') };
    if (url.endsWith('2000')) return { status: 200, html: 'invalid' };
    if (url.endsWith('5000')) throw new Error('timeout');
    return { status: 404 };
  };
  const result = await refresh({ keys, snapshot, url: gradeUrl, parse: parseGrade }, { date, pause: 0, request });
  assert.equal(result.attempted, 5);
  assert.equal(result.checked, 1);
  assert.deepEqual(result.changed, ['CS 1000']);
  assert.equal(result.errors.length, 3);
  assert.deepEqual(result.missing, ['CS 4000']);
  assert.deepEqual(result.next, { ...snapshot, 'CS 1000': { average: 3.3, records: 2235, checkedAt: date } });
  assert.equal(snapshot['CS 1000'], null);
  const module = await import('data:text/javascript,' + encodeURIComponent(serialize('grades', result.next)));
  assert.deepEqual(module.grades, result.next);
});

test('rechecking the same data advances only the verification date', async () => {
  const source = {
    keys: ['CS 3010'], url: gradeUrl, parse: parseGrade,
    snapshot: { 'CS 3010': { average: 3.3, records: 2235, checkedAt: '2026-11-29' } }
  };
  const result = await refresh(source, { date, request: async () => ({ status: 200, html: gradePage('CS 3010') }) });
  assert.deepEqual(result.changed, []);
  assert.equal(result.next['CS 3010'].checkedAt, date);
});

test('stops on rate limits or repeated failures without discarding good records', async () => {
  const source = { keys: [1, 2, 3, 4, 5, 6], snapshot: { 1: { count: 4 } }, url: profileUrl, parse: parseRating };
  for (const status of [403, 429, 503]) {
    const result = await refresh(source, { pause: 0, request: async () => ({ status }) });
    assert.equal(result.attempted, status === 503 ? 5 : 1);
    assert.deepEqual(result.next, source.snapshot);
  }
});

test('RMP requires explicit opt-in and grades run independently', () => {
  assert.deepEqual(selectedSources('all'), ['grades']);
  assert.deepEqual(selectedSources('ratings', 'false'), []);
  assert.deepEqual(selectedSources('grades', 'true'), ['grades']);
  assert.deepEqual(selectedSources('ratings', 'true'), ['ratings']);
  assert.deepEqual(selectedSources('all', 'true'), ['grades', 'ratings']);
});
