const SUBREDDIT_SEARCH_URL = 'https://www.reddit.com/r/CalPolyPomona/search/';

function quoteSearchTerm(term) {
  return `"${term.replaceAll('"', '\\"')}"`;
}

export function redditSearchQuery(courseCode, instructors = []) {
  const normalizedCode = courseCode.trim().replace(/\s+/g, ' ');
  const compactCode = normalizedCode.replaceAll(' ', '');
  const uniqueInstructors = [...new Set(
    instructors
      .map((name) => name.trim())
      .filter((name) => name && name.toLowerCase() !== 'staff')
  )];

  return [
    compactCode,
    quoteSearchTerm(normalizedCode),
    ...uniqueInstructors.map(quoteSearchTerm)
  ].join(' OR ');
}

export function redditSearchUrl(courseCode, instructors = []) {
  return `${SUBREDDIT_SEARCH_URL}?q=${encodeURIComponent(redditSearchQuery(courseCode, instructors))}`;
}
