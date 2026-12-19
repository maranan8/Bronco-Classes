import { departmentCourses } from './department-courses.js';
import { scheduleData as summer } from './mat-schedule-data-summer-2026.js';
import { scheduleData as fall } from './mat-schedule-data.js';
import { scheduleData as spring } from './mat-schedule-data-spring-2027.js';

const schedules = [summer, fall, spring];
const name = 'Mathematics';
const topics = {
  'Foundations & General Education': {
    1050: 'Basic mathematical concepts and quantitative reasoning.',
    1051: 'College algebra and functions.',
    1052: 'Trigonometry and analytic geometry.',
    1055: 'Quantitative reasoning and mathematical problem solving.',
    1060: 'Mathematics for liberal arts and general education.',
    1070: 'Introduction to mathematical ideas and applications.',
    1140: 'Differential calculus and its applications.',
    1145: 'Differential calculus with applications for business and economics.',
    1150: 'Integral calculus and its applications.',
    1200: 'Calculus for business and economics.',
    1250: 'Calculus for life and social sciences.',
    1300: 'Calculus I.',
    1310: 'Calculus II.'
  },
  'Analysis & Differential Equations': {
    2140: 'Multivariable calculus.',
    2240: 'Ordinary differential equations.',
    2250: 'Linear algebra and applications.',
    3060: 'Advanced calculus and analysis.',
    3140: 'Differential equations and mathematical modeling.',
    3250: 'Linear algebra and matrix theory.',
    4000: 'Real analysis.',
    4010: 'Complex analysis.',
    4020: 'Abstract algebra.',
    4140: 'Partial differential equations.',
    4170: 'Numerical analysis.',
    4190: 'Advanced ordinary differential equations.'
  },
  'Statistics & Applied Mathematics': {
    2010: 'Introduction to probability and statistics.',
    '3100W': 'Writing-intensive applied mathematics.',
    3300: 'Probability theory.',
    3310: 'Mathematical statistics.',
    3470: 'Introduction to operations research.',
    3800: 'Mathematical modeling and applications.',
    4210: 'Advanced probability.',
    4280: 'Mathematical statistics and inference.',
    4310: 'Applied regression analysis.',
    4320: 'Design of experiments.',
    4410: 'Stochastic processes.',
    4630: 'Operations research and optimization.'
  },
  'Research & Special Topics': {
    4990: 'Special topics in mathematics.',
    5990: 'Graduate special topics in mathematics.',
    6910: 'Directed research in mathematics.',
    6960: 'Master’s thesis or project work.',
    6970: 'Graduate independent study.',
    6990: 'Continuation of graduate study.'
  }
};

const faculty = [...new Set(schedules.flatMap(schedule => Object.values(schedule.courses).flat().flatMap(section => [section.instructor, ...(section.coInstructors || [])]).filter(name => name && name !== 'Staff')))].sort();

export const matDepartment = {
  id: 'MAT', college: 'College of Science', name, monogram: 'MAT',
  description: 'Calculus, analysis, statistics, applied mathematics, and mathematical modeling',
  ...departmentCourses(schedules, name, { topics, specialTitles: { 'MAT 4990': 'Special Topics for Upper Division Students', 'MAT 5990': 'Special Topics for Graduate Students' } }),
  faculty,
  researchTopics: ['Applied mathematics', 'Statistics', 'Analysis', 'Mathematical modeling'],
  metadata: { department: name, directorySource: 'https://www.cpp.edu/sci/mathematics-statistics/faculty-and-staff/research-areas.shtml', checked: 'December 18, 2026' }
};
