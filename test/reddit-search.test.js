import test from 'node:test';
import assert from 'node:assert/strict';
import { redditSearchQuery, redditSearchUrl } from '../src/reddit-search.js';

test('builds a course and instructor Reddit query', () => {
  assert.equal(
    redditSearchQuery('CS 2400', ['Yu Sun', 'Hisham Elzabadani']),
    'CS2400 OR "CS 2400" OR "Yu Sun" OR "Hisham Elzabadani"'
  );
});

test('deduplicates instructors and omits Staff placeholders', () => {
  assert.equal(
    redditSearchQuery('CS 1300', ['Staff', 'Antoine Si', 'Antoine Si']),
    'CS1300 OR "CS 1300" OR "Antoine Si"'
  );
});

test('targets the CalPolyPomona subreddit with an encoded query', () => {
  assert.equal(
    redditSearchUrl('CS 2400', ['Yu Sun']),
    'https://www.reddit.com/r/CalPolyPomona/search/?q=CS2400%20OR%20%22CS%202400%22%20OR%20%22Yu%20Sun%22'
  );
});
