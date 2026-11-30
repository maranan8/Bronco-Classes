import { scheduleData as fallSchedule } from './cis-schedule-data.js';
import { scheduleData as springSchedule } from './cis-schedule-data-spring-2027.js';
import { scheduleData as summerSchedule } from './cis-schedule-data-summer-2026.js';

const course = (code, title, area, description, tags, terms = ['Fall', 'Spring']) => ({
  code, title, units: 3, level: `${code.match(/\d{3}/)?.[0]?.[0] || '0'}000`, area, terms,
  prerequisite: 'Verify in the official CPP catalog', description, tags
});

export const cisCourses = [
  course('CIS 1010', 'Introduction to Personal Computing', 'Foundations', 'Personal computer concepts and productivity tools used in business, including spreadsheets, databases, presentations, and digital collaboration.', ['business', 'computing', 'productivity'], ['Fall', 'Spring', 'Summer']),
  course('CIS 2100', 'Programming for Business Analytics', 'Programming', 'Programming fundamentals and data-processing techniques for business analytics, with an emphasis on practical Python workflows.', ['python', 'programming', 'analytics']),
  course('CIS 2200', 'Artificial Intelligence Applications for Productivity', 'AI & Data', 'Practical applications of artificial intelligence for productivity, communication, decision-making, and business workflows.', ['ai', 'productivity', 'business']),
  course('CIS 2650', 'Contemporary Operating Systems', 'Systems', 'Operating-system concepts and administration with emphasis on contemporary computing platforms and business technology environments.', ['operating systems', 'systems', 'it']),
  course('CIS 2670', 'Cloud Infrastructure', 'Systems', 'Cloud infrastructure, virtualization, networking, storage, identity, and deployment concepts for information-systems professionals.', ['cloud', 'infrastructure', 'networks']),
  course('CIS 2900', 'Object-Oriented Programming for Business', 'Programming', 'Object-oriented programming and software construction for business applications, including classes, inheritance, testing, and application design.', ['java', 'object-oriented programming', 'business applications'], ['Fall', 'Spring', 'Summer']),
  course('CIS 3050', 'Database Design and Development', 'Data', 'Database modeling, relational design, SQL, implementation, and administration for organizational information systems.', ['database', 'sql', 'data modeling']),
  course('CIS 3100', 'Management Information Systems', 'Business Systems', 'Management and development of information systems from customer, organizational, and strategic perspectives, including information governance and ethics.', ['mis', 'business', 'strategy'], ['Fall', 'Spring', 'Summer']),
  course('CIS 3110', 'Client-side Web Development', 'Web', 'Design and development of interactive web applications using client-side technologies, interface principles, and data-driven interactions.', ['web', 'javascript', 'frontend']),
  course('CIS 3252W', 'Business Intelligence', 'AI & Data', 'Business intelligence concepts, data preparation, visualization, reporting, and analytical decision-making in organizations.', ['business intelligence', 'analytics', 'visualization']),
  course('CIS 3300', 'Introduction to Artificial Intelligence', 'AI & Data', 'Foundations of artificial intelligence and machine learning with applications to business problems and organizational decision-making.', ['ai', 'machine learning', 'business']),
  course('CIS 3350', 'Location Analytics for Business', 'AI & Data', 'Location data, spatial analysis, and geographic visualization for business planning and decision-making.', ['location analytics', 'gis', 'data'], ['Fall']),
  course('CIS 3454', 'Data Warehousing', 'Data', 'Data-warehouse architecture, dimensional modeling, ETL, and analytical data management for business intelligence.', ['data warehouse', 'etl', 'analytics'], ['Spring']),
  course('CIS 3470', 'Telecommunication Networks', 'Networks', 'Communication networks, protocols, infrastructure, and network services used to connect modern information systems.', ['networks', 'telecommunications', 'infrastructure']),
  course('CIS 3650', 'Web and Mobile Analytics', 'AI & Data', 'Analytics for web and mobile products, including measurement strategy, user behavior, experimentation, and conversion optimization.', ['analytics', 'mobile', 'web'], ['Fall']),
  course('CIS 4230', 'Artificial Intelligence Applications in Business', 'AI & Data', 'Applied artificial intelligence methods and projects addressing business processes, decision support, and organizational innovation.', ['ai', 'business', 'applications'], ['Spring']),
  course('CIS 4280', 'Mobile Application Programming', 'Applications', 'Design and development of mobile applications, including platform conventions, device capabilities, data persistence, and deployment.', ['mobile', 'apps', 'programming'], ['Fall']),
  course('CIS 4321', 'Data Mining', 'AI & Data', 'Data-mining algorithms and workflows for transforming business data into actionable knowledge through supervised and unsupervised methods.', ['data mining', 'machine learning', 'analytics']),
  course('CIS 4333', 'Information Systems Auditing', 'Security', 'Auditing information systems for controls, risk, compliance, security, and reliable business information.', ['audit', 'security', 'risk'], ['Fall']),
  course('CIS 4410', 'Internship in Information Systems', 'Professional Practice', 'Supervised professional experience applying information-systems knowledge in a workplace setting.', ['internship', 'career', 'professional practice'], ['Fall', 'Spring', 'Summer']),
  course('CIS 4670', 'Network Security', 'Security', 'Network threats, vulnerabilities, defensive architecture, monitoring, and security controls for organizational networks.' , ['network security', 'cybersecurity', 'networks']),
  course('CIS 4680', 'Natural Language Processing and Time Series Analysis with Artificial Intelligence', 'AI & Data', 'AI methods for natural-language data and time-series forecasting, with applications to business analytics.', ['nlp', 'time series', 'ai'], ['Spring']),
  course('CIS 4710', 'Information Security', 'Security', 'Information-security principles, governance, risk, identity, controls, incident response, and secure organizational practice.', ['information security', 'cybersecurity', 'risk']),
  course('CIS 4810', 'Computer Forensics', 'Security', 'Digital evidence collection, preservation, analysis, and reporting for computer-forensics investigations.', ['computer forensics', 'cybersecurity', 'digital evidence'], ['Spring'])
];

export const cisScheduleDataByTerm = {
  [fallSchedule.metadata.termId]: fallSchedule,
  [springSchedule.metadata.termId]: springSchedule,
  [summerSchedule.metadata.termId]: summerSchedule
};
