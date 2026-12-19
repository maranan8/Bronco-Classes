import { departmentCourses } from './department-courses.js';
import { scheduleData as summer } from './aro-schedule-data-summer-2026.js';
import { scheduleData as fall } from './aro-schedule-data.js';
import { scheduleData as spring } from './aro-schedule-data-spring-2027.js';

const schedules = [summer, fall, spring];
const name = 'Aerospace Engineering';
const topics = {
  'Foundations & Design': {
    1011: 'Introduction to aerospace engineering and the design of aerospace systems.',
    1021: 'Engineering graphics and computer-aided design for aerospace applications.',
    2011: 'Engineering mechanics and analysis for aerospace systems.',
    2021: 'Engineering materials and manufacturing processes for aerospace applications.',
    2041: 'Introduction to aerospace vehicle design and systems engineering.',
    2150: 'Numerical methods and computational tools used in aerospace engineering.'
  },
  'Aerodynamics & Propulsion': {
    3011: 'Analyze compressible and incompressible flow for aerospace applications.',
    3031: 'Laboratory methods for measuring aerodynamic and fluid-system behavior.',
    3111: 'Study propulsion systems and the thermodynamics of aerospace engines.',
    3120: 'Analyze aircraft and spacecraft propulsion performance.',
    3180: 'Apply aerodynamic principles to aircraft and aerospace vehicle design.',
    3191: 'Use experimental methods to investigate aerodynamics and propulsion.'
  },
  'Structures & Controls': {
    3220: 'Analyze the static and dynamic behavior of aerospace structures.',
    3261: 'Study aircraft flight dynamics and stability.',
    3271: 'Design feedback and control systems for aerospace vehicles.',
    4011: 'Advanced aerospace structural analysis and design.',
    4050: 'Analyze vibrations and dynamic loads in aerospace structures.',
    4060: 'Apply finite-element methods to aerospace engineering problems.'
  },
  'Research & Special Topics': {
    2990: 'Directed study in aerospace engineering.',
    4090: 'Advanced aerospace engineering analysis and design.',
    4990: 'Special topics in aerospace engineering.',
    5990: 'Graduate special topics in aerospace engineering.'
  }
};

const faculty = [...new Set(schedules.flatMap(schedule => Object.values(schedule.courses).flat().flatMap(section => [section.instructor, ...(section.coInstructors || [])]).filter(name => name && name !== 'Staff')))].sort();

export const aroDepartment = {
  id: 'ARO', college: 'College of Engineering', name, monogram: 'ARO',
  description: 'Aircraft, spacecraft, aerodynamics, propulsion, structures, and controls',
  ...departmentCourses(schedules, name, { topics, specialTitles: { 'ARO 4990': 'Special Topics for Upper Division Students', 'ARO 5990': 'Special Topics for Graduate Students' } }),
  faculty,
  researchTopics: ['Aerodynamics', 'Propulsion', 'Aerospace structures', 'Flight controls'],
  metadata: { department: name, directorySource: 'https://www.cpp.edu/engineering/aro/about/faculty.shtml', checked: 'December 18, 2026' }
};
