import { scheduleData as fall } from './me-schedule-data.js';
import { scheduleData as spring } from './me-schedule-data-spring-2027.js';
import { scheduleData as summer } from './me-schedule-data-summer-2026.js';
import { meDirectorySource, meFaculty } from './me-faculty.js';

const schedules = [summer, fall, spring];

// Short browsing summaries shared by corresponding lectures, labs and activities.
const topics = {
  'Design & Computing': {
    1001: 'Represent mechanical parts and assemblies using engineering drawings and spatial visualization.',
    1101: 'Use computational tools to solve numerical problems in mechanical engineering.',
    2331: 'Develop and evaluate design concepts against engineering requirements.',
    3250: 'Select and size machine components to carry loads and transmit motion.',
    3401: 'Combine methods from several areas of mechanical engineering to solve design and analysis problems.',
    4330: 'Apply numerical methods to engineering models and interpret the results.',
    4450: 'Identify product hazards and evaluate how design choices affect safety.',
    4510: 'Apply mechanical design principles to entertainment equipment and systems.'
  },
  'Mechanics & Materials': {
    2141: 'Use force and moment balances to analyze structures and bodies in equilibrium.',
    2150: 'Relate forces and moments to the motion of particles and rigid bodies.',
    2191: 'Analyze stress, strain and deformation in loaded components.',
    3150: 'Compare the structure and properties of materials used in engineering.',
    3190: 'Determine how loads and geometry affect stress in mechanical components.',
    3501: 'Measure material behavior and use test results to guide material selection.',
    4060: 'Divide a mechanical system into finite elements to approximate its response to loads.',
    5200: 'Study the relationships between stress, strain and displacement in elastic bodies.',
    5400: 'Examine advanced methods for analyzing stress and deformation in solids.',
    5431: 'Build and evaluate finite element models of complex mechanical systems.'
  },
  'Thermal & Fluid Systems': {
    3011: 'Apply energy and entropy balances to processes involving heat and work.',
    3070: 'Compare technologies for converting alternative energy sources into useful power.',
    3111: 'Study pressure, momentum and energy in fluids at rest and in motion.',
    3121: 'Combine thermodynamics and fluid mechanics to analyze thermal systems.',
    3131: 'Measure flow and thermal behavior and compare experimental results with engineering models.',
    4080: 'Explore nuclear energy, reactor operation and power generation.',
    4150: 'Analyze heat flow by conduction, convection and radiation.',
    4180: 'Study how air conditioning systems control temperature and humidity.',
    4271: 'Design systems that move or convert thermal energy.',
    4441: 'Examine how air pollutants form and how engineers can reduce emissions.',
    5300: 'Use advanced thermodynamic methods to analyze energy conversion processes.',
    5320: 'Study how fluid motion affects heat transfer at a surface.',
    5600: 'Explore the connections between momentum, heat and mass transport.'
  },
  'Dynamics & Control': {
    2401: 'Analyze electrical circuits and their applications in mechanical systems.',
    4050: 'Study sound propagation and methods for reducing noise.',
    4131: 'Model oscillation, resonance and damping in mechanical systems.',
    4210: 'Analyze motion and dynamic forces in machinery.',
    4351: 'Use sensors and instrumentation to measure mechanical quantities and evaluate uncertainty.',
    4391: 'Model mechanical systems and examine how feedback changes their response.',
    4801: 'Explore miniature devices that combine mechanical components and electronic circuits.',
    5711: 'Study the motion and control of robotic mechanisms.',
    5721: 'Analyze the behavior of dynamic systems through their input and output signals.',
    5731: 'Explore how robots use sensors to detect motion and interpret their surroundings.'
  },
  'Research & Special Topics': {
    4000: 'Individual study of an upper-division mechanical engineering topic.',
    4622: 'Undergraduate seminar on topics in mechanical engineering.',
    4990: 'Upper-division topics vary by section.',
    5990: 'Graduate topics vary by section.',
    6940: 'Conduct research for a master’s thesis or project.',
    6950: 'Complete a graduate project in mechanical engineering.',
    6960: 'Prepare a master’s thesis based on mechanical engineering research.',
    6990: 'Maintain enrollment while completing master’s degree requirements.'
  }
};

function courseForSections(sections) {
  const { code, title, units } = sections[0];
  const number = code.match(/\d+/)[0];
  const area = Object.keys(topics).find((key) => topics[key][number]);
  const course = {
    code, title, units, level: number[0] + '000', area: area || 'Mechanical Engineering',
    terms: schedules.filter((term) => term.courses[code]).map((term) => term.metadata.term.split(' ')[0]),
    prerequisite: 'Verify in the official CPP catalog',
    description: topics[area]?.[number] || 'See the CPP catalog for course details.',
    tags: ['mechanical engineering', sections[0].mode.split(',')[0].toLowerCase()]
  };

  // CPP lists several different topics and unit counts under one course code.
  if (code === 'ME 4990' && new Set(sections.map((section) => section.title)).size > 1) {
    course.title = 'Special Topics for Upper Division Students';
    course.sectionTopics = Object.fromEntries(sections.map((section) =>
      [section.classNumber, section.title.replace(course.title, '').trim()]
    ));
    course.description = [...new Set(Object.values(course.sectionTopics))].join(' · ');
    const credits = sections.map((section) => section.units);
    if (Math.min(...credits) !== Math.max(...credits)) course.units = `${Math.min(...credits)}–${Math.max(...credits)}`;
  }
  return course;
}

const coursesByTerm = Object.fromEntries(schedules.map(({ metadata, courses }) =>
  [metadata.termId, Object.values(courses).map(courseForSections)]
));
const courses = [...new Map(Object.values(coursesByTerm).flat().map((course) => [course.code, course])).values()]
  .sort((a, b) => a.code.localeCompare(b.code));

export const meDepartment = {
  id: 'ME', college: 'College of Engineering', name: 'Mechanical Engineering', monogram: 'ME',
  description: 'Machine design, mechanics, materials, thermal systems, and robotics',
  courses, coursesByTerm,
  areas: ['All areas', ...new Set(courses.map((course) => course.area))],
  scheduleDataByTerm: Object.fromEntries(schedules.map((schedule) => [schedule.metadata.termId, schedule])),
  faculty: Object.keys(meFaculty),
  researchTopics: ['Renewable energy', 'Robotics', 'Computational mechanics'],
  metadata: { department: 'Mechanical Engineering', directorySource: meDirectorySource, checked: 'December 18, 2026' }
};
