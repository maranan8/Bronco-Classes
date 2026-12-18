function normalize(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9+#]+/g, ' ')
    .trim();
}

export function spaceCourseCodes(query) {
  return query.replace(/\b([a-z]+)(\d+[a-z]*)\b/gi, '$1 $2');
}

// Keep a single result per code, including courses only offered in an older term.
export function buildCourseIndex(departments, defaultTermId) {
  const index = new Map();
  for (const department of Object.values(departments)) {
    const schedules = Object.values(department.scheduleDataByTerm)
      .sort((a, b) => Number(b.metadata.termId) - Number(a.metadata.termId));
    const preferred = department.scheduleDataByTerm[defaultTermId] || schedules[0];
    for (const course of department.courses) {
      const schedule = preferred.courses[course.code] ? preferred
        : schedules.find((term) => term.courses[course.code]) || preferred;
      const termCourse = department.coursesByTerm?.[schedule.metadata.termId]?.find((item) => item.code === course.code);
      index.set(course.code, { ...(termCourse || course), departmentId: department.id, schedule });
    }
  }
  return index;
}

function relevanceScore(course, normalizedQuery, extraText = '') {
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
  const normalizedQuery = normalize(spaceCourseCodes(query));
  if (!normalizedQuery) return [...courses];

  const codeQuery = /^[a-z]+ \d+[a-z]*$/.test(normalizedQuery);
  return courses
    .filter((course) => !codeQuery || normalize(course.code).startsWith(normalizedQuery))
    .map((course, index) => ({
      course,
      index,
      score: relevanceScore(course, normalizedQuery, getExtraText(course))
    }))
    .filter(({ score }) => score !== null)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ course }) => course);
}
