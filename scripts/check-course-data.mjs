import { departmentDefinitions } from '../src/data.js';
import { scheduleTermOptions } from '../src/schedule-data-terms.js';
import { gpaData } from '../src/gpa-data.js';
import { profileIds } from '../src/ratings-data.js';
import { ratings } from '../src/ratings-snapshot.js';

const errors = [];
const displayedCourses = Object.values(departmentDefinitions).flatMap((department) => department.courses);

const displayedCodes = new Set(displayedCourses.map(course => course.code));

function validDate(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().slice(0, 10) === date;
}

for (const [code, record] of Object.entries(gpaData.courses)) {
  if (!displayedCodes.has(code)) errors.push(`${code} has GPA data but is not displayed.`);
  if (record === null) continue;
  if (!Number.isFinite(record.average) || record.average < 0 || record.average > 4 ||
      (record.records !== undefined && (!Number.isSafeInteger(record.records) || record.records < 1)) ||
      !validDate(record.checkedAt)) {
    errors.push(`${code} has invalid historical GPA data.`);
  }
}

const ids = new Set(Object.values(profileIds));
for (const [name, id] of Object.entries(profileIds)) {
  if (!Number.isSafeInteger(id) || id < 1 || !ratings[id]) errors.push(`${name} has an invalid or missing RMP profile.`);
}
for (const [id, record] of Object.entries(ratings)) {
  const { count, rating, difficulty, wouldTakeAgain, checkedAt } = record;
  const validScores = count === 0
    ? [rating, difficulty, wouldTakeAgain].every(value => value === undefined)
    : [rating, difficulty].every(value => Number.isFinite(value) && value >= 1 && value <= 5) &&
      (wouldTakeAgain === null || (Number.isInteger(wouldTakeAgain) && wouldTakeAgain >= 0 && wouldTakeAgain <= 100));
  if (!ids.has(Number(id)) || !validDate(checkedAt) || !Number.isSafeInteger(count) || count < 0 || !validScores) {
    errors.push(`Invalid RMP snapshot for profile ${id}.`);
  }
}

let sectionCount = 0;
for (const department of Object.values(departmentDefinitions)) {
  for (const { id, label } of scheduleTermOptions) {
    const schedule = department.scheduleDataByTerm[id];
    const courses = department.coursesByTerm[id];
    const prefix = department.id + ' ' + label;
    if (!schedule || !courses || schedule.metadata.term !== label || schedule.metadata.termId !== id) {
      errors.push(`${prefix} has missing or inconsistent term data.`);
      continue;
    }
    const seen = new Set();
    const codes = new Set(courses.map(c => c.code));
    if (codes.size !== courses.length || codes.size !== Object.keys(schedule.courses).length) {
      errors.push(`${prefix} has duplicate or missing courses.`);
    }
    for (const course of courses) {
      const rows = schedule.courses[course.code];
      if (!rows?.length || !course.terms.includes(label.split(' ')[0])) {
        errors.push(`${prefix} has a term mismatch for ${course.code}.`);
        continue;
      }
      const units = rows.map(row => row.units);
      const low = Math.min(...units);
      const high = Math.max(...units);
      if (course.units !== (low === high ? low : `${low}–${high}`)) errors.push(`${prefix} has inconsistent units for ${course.code}.`);
      for (const row of rows) {
        const topic = course.sectionTopics?.[row.classNumber];
        if (!row.classNumber || seen.has(row.classNumber) || !row.instructor || row.code !== course.code ||
            !Number.isFinite(row.units) || row.units < 0 || row.title !== [course.title, topic].filter(Boolean).join(' ')) {
          errors.push(`${prefix} has an invalid or duplicate section for ${course.code} #${row.classNumber}.`);
        }
        seen.add(row.classNumber);
      }
    }
    sectionCount += seen.size;
  }
}

if (errors.length) {
  console.error(`Course data check failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

const gpaCount = Object.values(gpaData.courses).filter(Boolean).length;
console.log(`Validated GPA data for ${gpaCount} of ${displayedCodes.size} courses and ${ids.size} RMP profiles. Checked ${sectionCount} sections across all departments and terms.`);
