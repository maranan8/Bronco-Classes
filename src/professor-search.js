import { professorProfiles } from './professors-data.js';
import { firstLastName, namesMatch, normalizeName } from './name-matching.js';
import { professorRatings } from './ratings-data.js';
import { spaceCourseCodes } from './course-search.js';
import { sectionInstructors } from './department-courses.js';

const ratingsByName = new Map();
const ratingsByFirstLast = new Map();
for (const [name, rating] of Object.entries(professorRatings)) {
  ratingsByName.set(normalizeName(name), rating);
  const alias = professorProfiles[name]?.scheduleName;
  if (alias) ratingsByName.set(normalizeName(alias), rating);
  // An abbreviated name is only useful if it identifies a single profile.
  const key = firstLastName(name);
  ratingsByFirstLast.set(key, ratingsByFirstLast.has(key) ? undefined : rating);
}

export function ratingFor(name) {
  return ratingsByName.get(normalizeName(name)) || ratingsByFirstLast.get(firstLastName(name));
}

export function professorsForSchedule(department, scheduleData) {
  const faculty = department.faculty || [];
  const directoryNames = new Map();
  for (const name of faculty) {
    directoryNames.set(firstLastName(name), name);
    const alias = professorProfiles[name]?.scheduleName;
    if (alias) directoryNames.set(firstLastName(alias), name);
  }

  const taughtCourses = Object.values(scheduleData.courses).flat().reduce((result, section) => {
    for (const instructor of sectionInstructors(section)) {
      if (instructor === 'Staff') continue;
      const name = directoryNames.get(firstLastName(instructor)) || instructor;
      result[name] ||= new Set();
      result[name].add(section.code);
    }
    return result;
  }, {});

  for (const name of faculty) taughtCourses[name] ||= new Set();

  return Object.entries(taughtCourses).map(([name, courseSet]) => {
    const profile = professorProfiles[name] || Object.entries(professorProfiles).find(([profileName]) => namesMatch(profileName, name))?.[1];
    return {
      name,
      scheduleName: profile?.scheduleName,
      title: profile?.title || 'Instructor',
      email: profile?.email || '',
      office: profile?.office || '',
      education: profile?.education || [],
      career: profile?.career || '',
      research: profile?.research || [],
      source: profile?.source || department.metadata.directorySource,
      verifiedProfile: Boolean(profile),
      courses: [...courseSet].sort()
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
}

function searchableText(professor) {
  return [
    professor.name,
    professor.scheduleName,
    professor.title,
    professor.career,
    ...(professor.research || []),
    ...(professor.education || []),
    ...(professor.courses || [])
  ].join(' ').toLowerCase();
}

export function filterProfessors(professors, query) {
  const words = spaceCourseCodes(query).toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return professors;

  return professors
    .map((professor) => {
      const text = searchableText(professor);
      if (!words.every((word) => text.includes(word))) return null;
      const name = professor.name.toLowerCase();
      const score = name === query.toLowerCase().trim() ? 100 : words.reduce((total, word) => total + (name.includes(word) ? 10 : 1), 0);
      return { professor, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.professor.name.localeCompare(b.professor.name))
    .map(({ professor }) => professor);
}
