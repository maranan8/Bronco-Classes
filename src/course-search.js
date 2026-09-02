function normalize(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9+#]+/g, ' ')
    .trim();
}

function relevanceScore(course, query, extraText = '') {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return 0;

  const words = normalizedQuery.split(/\s+/);
  const code = normalize(course.code);
  const title = normalize(course.title);
  const description = normalize(course.description);
  const area = normalize(course.area);
  const tags = course.tags.map(normalize);
  const extras = normalize(extraText);
  const searchableText = [code, title, description, area, tags.join(' '), extras].join(' ');

  if (!words.every((word) => searchableText.includes(word))) return null;

  let score = 0;
  if (code === normalizedQuery) score += 1200;
  if (title === normalizedQuery) score += 1100;
  if (title.startsWith(normalizedQuery)) score += 900;
  if (code.startsWith(normalizedQuery)) score += 850;
  if (title.includes(normalizedQuery)) score += 700;
  if (tags.some((tag) => tag === normalizedQuery)) score += 600;
  if (tags.some((tag) => tag.includes(normalizedQuery))) score += 450;
  if (description.includes(normalizedQuery)) score += 250;
  if (area.includes(normalizedQuery)) score += 150;
  if (extras.includes(normalizedQuery)) score += 100;

  for (const word of words) {
    if (code.includes(word)) score += 90;
    if (title.includes(word)) score += 80;
    if (tags.some((tag) => tag.includes(word))) score += 50;
    if (description.includes(word)) score += 20;
    if (area.includes(word)) score += 10;
    if (extras.includes(word)) score += 5;
  }

  return score;
}

export function rankCourses(courses, query, getExtraText = () => '') {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [...courses];

  return courses
    .map((course, index) => ({
      course,
      index,
      score: relevanceScore(course, normalizedQuery, getExtraText(course))
    }))
    .filter(({ score }) => score !== null)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ course }) => course);
}
