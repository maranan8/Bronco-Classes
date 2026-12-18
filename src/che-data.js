import { departmentCourses, sectionInstructors } from './department-courses.js';
import { namesMatch } from './name-matching.js';
import { scheduleData as summer } from './che-schedule-data-summer-2026.js';
import { scheduleData as fall } from './che-schedule-data.js';
import { scheduleData as spring } from './che-schedule-data-spring-2027.js';
import { cheDirectorySource, cheFaculty } from './che-faculty.js';

const topics = {
  'Foundations & Analysis': {
    1311: 'Explore the work of chemical engineers and how they turn raw materials into products.',
    1321: 'Apply quantitative methods to problems in chemical and materials engineering.',
    1411: 'Use laboratory measurements to investigate chemical engineering processes.',
    1421: 'Collect and analyze experimental data from chemical and materials systems.',
    2011: 'Track material and energy entering, leaving, and accumulating in a process.',
    2021: 'Combine material and energy balances to analyze systems with multiple process steps.',
    2851: 'Use mathematical models to describe chemical processes and material behavior.'
  },
  'Thermodynamics & Reactions': {
    3021: 'Relate energy, heat, work, and fluid properties in chemical processes.',
    3031: 'Apply thermodynamic models to mixtures and phase equilibrium.',
    3040: 'Use reaction rates and material balances to select and size chemical reactors.'
  },
  'Transport & Unit Operations': {
    3111: 'Examine how momentum moves through fluids and how pressure and viscosity affect flow.',
    3121: 'Analyze heat and mass transfer in chemical engineering equipment.',
    3221: 'Measure transport properties and compare experimental results with engineering models.',
    3331: 'Investigate transport in process equipment through laboratory experiments.',
    4251: 'Evaluate separation processes and equipment for reducing pollutant emissions.',
    4361: 'Operate process equipment and measure how control systems respond to disturbances.'
  },
  'Process Design & Control': {
    2301: 'Explore how instrumentation and automation monitor and operate chemical processes.',
    4260: 'Model process dynamics and use feedback to regulate operating conditions.',
    4321: 'Identify chemical hazards and plan for the safe handling and storage of hazardous materials.',
    4450: 'Develop a chemical process flowsheet and evaluate alternative designs.',
    4451: 'Refine a process design and evaluate equipment choices, operating conditions, and costs.'
  },
  'Research & Professional Practice': {
    4000: 'Pursue an individual upper-division study in chemical engineering.',
    4631: 'Investigate an engineering research question with a faculty mentor.',
    4801: 'Explore professional responsibilities through chemical and materials engineering case studies.'
  }
};

const schedules = [summer, fall, spring];
const faculty = Object.keys(cheFaculty);
for (const schedule of schedules) {
  for (const name of Object.values(schedule.courses).flat().flatMap(sectionInstructors)) {
    if (name !== 'Staff' && !faculty.some((entry) => namesMatch(entry, name))) faculty.push(name);
  }
}

export const cheDepartment = {
  id: 'CHE', college: 'College of Engineering', name: 'Chemical Engineering', monogram: 'CHE',
  description: 'Chemical processes, reactor design, thermodynamics, transport, and automation',
  ...departmentCourses(schedules, 'Chemical Engineering', { topics }),
  faculty,
  researchTopics: ['Process control', 'Energy storage', 'Coatings'],
  metadata: { department: 'Chemical Engineering', directorySource: cheDirectorySource, checked: 'December 18, 2026' }
};
