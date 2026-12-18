export function sectionInstructors({ instructor, coInstructors = [] }) {
  return [instructor, ...coInstructors];
}

function courseForSections(sections, schedules, name, { topics = {}, specialTitles = {}, details = {} }) {
  const { code, title, units } = sections[0];
  const number = code.match(/\d+/)[0];
  const area = Object.keys(topics).find((key) => topics[key][number]);
  const course = {
    code, title, units, level: number[0] + '000', area: area || name,
    terms: schedules.filter((term) => term.courses[code]).map((term) => term.metadata.term.split(' ')[0]),
    prerequisite: 'Verify in the official CPP catalog',
    description: topics[area]?.[number] || 'See the CPP catalog for course details.',
    tags: [name.toLowerCase(), sections[0].mode.split(',')[0].toLowerCase()],
    ...details[code]
  };

  // CPP lists several different topics and unit counts under one course code.
  if (specialTitles[code] && new Set(sections.map((section) => section.title)).size > 1) {
    course.title = specialTitles[code];
    course.sectionTopics = Object.fromEntries(sections.map((section) =>
      [section.classNumber, section.title.replace(course.title, '').trim()]
    ));
    course.description = [...new Set(Object.values(course.sectionTopics))].join(' · ');
  }
  const credits = sections.map((section) => section.units);
  if (Math.min(...credits) !== Math.max(...credits)) course.units = `${Math.min(...credits)}–${Math.max(...credits)}`;
  return course;
}

export function departmentCourses(schedules, name, options) {
  const coursesByTerm = Object.fromEntries(schedules.map(({ metadata, courses }) => [
    metadata.termId,
    Object.values(courses).map((sections) => courseForSections(sections, schedules, name, options))
  ]));
  const courses = [...new Map(Object.values(coursesByTerm).flat().map((course) => [course.code, course])).values()]
    .sort((a, b) => a.code.localeCompare(b.code));
  return {
    courses, coursesByTerm,
    areas: ['All areas', ...new Set(courses.map((course) => course.area))],
    scheduleDataByTerm: Object.fromEntries(schedules.map((schedule) => [schedule.metadata.termId, schedule]))
  };
}
