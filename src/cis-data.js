import { scheduleData as fallSchedule } from './cis-schedule-data.js';
import { scheduleData as springSchedule } from './cis-schedule-data-spring-2027.js';
import { scheduleData as summerSchedule } from './cis-schedule-data-summer-2026.js';

export const cisCourseDetails = {
  'CIS 1010': { area: 'Foundations', description: 'Personal computer concepts and productivity tools used in business, including spreadsheets, databases, presentations, and digital collaboration.', tags: ['business', 'computing', 'productivity'] },
  'CIS 2100': { area: 'Programming', description: 'Programming fundamentals and data processing for business applications.', tags: ['programming', 'analytics'] },
  'CIS 2200': { area: 'AI & Data', description: 'Practical applications of artificial intelligence for productivity, communication, decision-making, and business workflows.', tags: ['ai', 'productivity', 'business'] },
  'CIS 2650': { area: 'Systems', description: 'Operating-system concepts and administration with emphasis on contemporary computing platforms and business technology environments.', tags: ['operating systems', 'systems', 'it'] },
  'CIS 2670': { area: 'Systems', description: 'Cloud infrastructure, virtualization, networking, storage, identity, and deployment concepts for information-systems professionals.', tags: ['cloud', 'infrastructure', 'networks'] },
  'CIS 2900': { area: 'Programming', description: 'Object-oriented programming and software construction for business applications, including classes, inheritance, testing, and application design.', tags: ['java', 'object-oriented programming', 'business applications'] },
  'CIS 3050': { area: 'Data', description: 'Database modeling, relational design, SQL, implementation, and administration for organizational information systems.', tags: ['database', 'sql', 'data modeling'] },
  'CIS 3100': { area: 'Business Systems', description: 'Management and development of information systems from customer, organizational, and strategic perspectives, including information governance and ethics.', tags: ['mis', 'business', 'strategy'] },
  'CIS 3110': { area: 'Web', description: 'Design and development of interactive web applications using client-side technologies, interface principles, and data-driven interactions.', tags: ['web', 'javascript', 'frontend'] },
  'CIS 3252W': { area: 'AI & Data', description: 'Business intelligence concepts, data preparation, visualization, reporting, and analytical decision-making in organizations.', tags: ['business intelligence', 'analytics', 'visualization'] },
  'CIS 3300': { area: 'AI & Data', description: 'Foundations of artificial intelligence and machine learning with applications to business problems and organizational decision-making.', tags: ['ai', 'machine learning', 'business'] },
  'CIS 3350': { area: 'AI & Data', description: 'Location data, spatial analysis, and geographic visualization for business planning and decision-making.', tags: ['location analytics', 'gis', 'data'] },
  'CIS 3454': { area: 'Data', description: 'Data-warehouse architecture, dimensional modeling, ETL, and analytical data management for business intelligence.', tags: ['data warehouse', 'etl', 'analytics'] },
  'CIS 3470': { area: 'Networks', description: 'Communication networks, protocols, infrastructure, and network services used to connect modern information systems.', tags: ['networks', 'telecommunications', 'infrastructure'] },
  'CIS 3650': { area: 'AI & Data', description: 'Analytics for web and mobile products, including measurement strategy, user behavior, experimentation, and conversion optimization.', tags: ['analytics', 'mobile', 'web'] },
  'CIS 4230': { area: 'AI & Data', description: 'Applied artificial intelligence methods and projects addressing business processes, decision support, and organizational innovation.', tags: ['ai', 'business', 'applications'] },
  'CIS 4280': { area: 'Applications', description: 'Design and development of mobile applications, including platform conventions, device capabilities, data persistence, and deployment.', tags: ['mobile', 'apps', 'programming'] },
  'CIS 4321': { area: 'AI & Data', description: 'Data-mining algorithms and workflows for transforming business data into actionable knowledge through supervised and unsupervised methods.', tags: ['data mining', 'machine learning', 'analytics'] },
  'CIS 4333': { area: 'Security', description: 'Auditing information systems for controls, risk, compliance, security, and reliable business information.', tags: ['audit', 'security', 'risk'] },
  'CIS 4410': { area: 'Professional Practice', description: 'Supervised professional experience applying information-systems knowledge in a workplace setting.', tags: ['internship', 'career', 'professional practice'] },
  'CIS 4670': { area: 'Security', description: 'Network threats, vulnerabilities, defensive architecture, monitoring, and security controls for organizational networks.', tags: ['network security', 'cybersecurity', 'networks'] },
  'CIS 4680': { area: 'AI & Data', description: 'AI methods for natural-language data and time-series forecasting, with applications to business analytics.', tags: ['nlp', 'time series', 'ai'] },
  'CIS 4710': { area: 'Security', description: 'Information-security principles, governance, risk, identity, controls, incident response, and secure organizational practice.', tags: ['information security', 'cybersecurity', 'risk'] },
  'CIS 4810': { area: 'Security', description: 'Digital evidence collection, preservation, analysis, and reporting for computer-forensics investigations.', tags: ['computer forensics', 'cybersecurity', 'digital evidence'] },
};

export const cisScheduleDataByTerm = {
  [fallSchedule.metadata.termId]: fallSchedule,
  [springSchedule.metadata.termId]: springSchedule,
  [summerSchedule.metadata.termId]: summerSchedule
};
