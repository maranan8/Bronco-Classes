import { departmentCourses } from './department-courses.js';
import { scheduleData as summer } from './mhr-schedule-data-summer-2026.js';
import { scheduleData as fall } from './mhr-schedule-data.js';
import { scheduleData as spring } from './mhr-schedule-data-spring-2027.js';

const schedules = [summer, fall, spring];
const name = 'Management and Human Resources';
const topics = {
  'Management': {
    3010: 'Foundations of management and organizational leadership.',
    3020: 'Use management principles to analyze organizational decisions.',
    3030: 'Study teams, communication, motivation, and leadership in organizations.',
    3210: 'Develop and manage operations, projects, and organizational processes.',
    3410: 'Study management information and decision-making in organizations.'
  },
  'Human Resources': {
    4010: 'Recruitment, selection, and staffing practices in organizations.',
    4020: 'Training and development programs for employees and organizations.',
    4030: 'Compensation and benefits systems in the workplace.',
    4040: 'Employment law and the legal environment of human resource management.',
    4050: 'Human resource analytics and evidence-based workforce decisions.',
    4220: 'Strategic human resource management.',
    4230: 'Employee relations and workplace conflict management.',
    4240: 'Performance management and appraisal systems.',
    4250: 'Workforce planning and talent management.',
    4260: 'Global human resource management.',
    4270: 'Contemporary issues in human resource management.'
  },
  'Leadership & Organizations': {
    '4410W': 'Writing-intensive study of management and organizational behavior.',
    '4420W': 'Writing-intensive study of leadership and human resources.',
    4430: 'Organizational behavior and workplace relationships.',
    4450: 'Negotiation and dispute resolution in organizations.',
    4460: 'Diversity, equity, and inclusion in organizations.',
    '4610W': 'Writing-intensive management seminar.'
  },
  'Graduate & Special Topics': {
    6100: 'Advanced topics in management and organizational behavior.',
    6110: 'Advanced human resource management.',
    6120: 'Strategic leadership and organizational change.',
    6130: 'Advanced organizational behavior.',
    6200: 'Graduate topics in human resource management.',
    6210: 'Graduate topics in talent and workforce management.',
    6220: 'Graduate topics in organizational development.',
    6300: 'Graduate seminar in management.',
    6400: 'Graduate seminar in human resources.',
    6500: 'Research methods in management and human resources.',
    6950: 'Graduate project in management and human resources.'
  }
};

const faculty = [...new Set(schedules.flatMap(schedule => Object.values(schedule.courses).flat().flatMap(section => [section.instructor, ...(section.coInstructors || [])]).filter(name => name && name !== 'Staff')))].sort();

export const mhrDepartment = {
  id: 'MHR', college: 'College of Business Administration', name, monogram: 'MHR',
  description: 'Management, leadership, organizational behavior, and human resources',
  ...departmentCourses(schedules, name, { topics, specialTitles: { 'MHR 4990': 'Special Topics for Upper Division Students', 'MHR 5990': 'Special Topics for Graduate Students' } }),
  faculty,
  researchTopics: ['Leadership', 'Organizational behavior', 'Talent management', 'Workforce analytics'],
  metadata: { department: name, directorySource: 'https://www.cpp.edu/cba/management-and-human-resources/faculty-staff/index.shtml', checked: 'December 18, 2026' }
};
