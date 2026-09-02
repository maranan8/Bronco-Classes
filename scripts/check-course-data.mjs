import { courses } from '../src/data.js';
import { scheduleData } from '../src/schedule-data.js';
import { gpaData } from '../src/gpa-data.js';

const errors = [];

for (const course of courses) {
  if (!(course.code in gpaData.courses)) {
    errors.push(`${course.code} has no explicit GPA-data entry.`);
    continue;
  }
  const gradeRecord = gpaData.courses[course.code];
  if (gradeRecord && (!(gradeRecord.average >= 0 && gradeRecord.average <= 4) || !Number.isInteger(gradeRecord.records) || gradeRecord.records < 1)) {
    errors.push(`${course.code} has an invalid historical GPA record.`);
  }
}

for (const code of Object.keys(gpaData.courses)) {
  if (!courses.some((course) => course.code === code)) errors.push(`${code} has GPA data but is not displayed.`);
}
for (const course of courses) {
  const section = scheduleData.courses[course.code]?.[0];
  if (!section) {
    errors.push(`${course.code} is not present in the ${scheduleData.metadata.term} schedule snapshot.`);
    continue;
  }
  if (course.title !== section.title) {
    errors.push(`${course.code} title is "${course.title}" but CPP lists "${section.title}".`);
  }
  if (course.units !== section.units) {
    errors.push(`${course.code} has ${course.units} units but CPP lists ${section.units}.`);
  }
  if (!course.terms.includes('Fall')) {
    errors.push(`${course.code} is scheduled for ${scheduleData.metadata.term} but its term filter omits Fall.`);
  }
}

if (errors.length) {
  console.error(`Course data check failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

const gpaCount = Object.values(gpaData.courses).filter(Boolean).length;
console.log(`Verified ${courses.length} displayed courses against the ${scheduleData.metadata.term} CPP schedule snapshot; ${gpaCount} have historical GPA data.`);
