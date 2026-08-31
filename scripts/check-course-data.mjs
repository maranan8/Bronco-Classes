import { courses } from '../src/data.js';
import { scheduleData } from '../src/schedule-data.js';

const errors = [];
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

console.log(`Verified ${courses.length} displayed courses against the ${scheduleData.metadata.term} CPP schedule snapshot.`);
