import { grades } from './grade-snapshot.js';

export function gradeUrl(code) {
  return `https://myclassgrades.com/school/cpp/course/${code.replace(' ', '-')}`;
}

export const gpaData = {
  metadata: { source: 'https://myclassgrades.com/school/cpp', sourceName: 'MyClassGrades' },
  courses: grades
};

export function gpaSourceUrl(code) {
  return grades[code] ? gradeUrl(code) : gpaData.metadata.source;
}
