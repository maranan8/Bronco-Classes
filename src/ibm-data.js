import { departmentCourses } from './department-courses.js';
import { ibmFaculty, ibmDirectorySource } from './ibm-faculty.js';
import { scheduleData as summer } from './ibm-schedule-data-summer-2026.js';
import { scheduleData as fall } from './ibm-schedule-data.js';
import { scheduleData as spring } from './ibm-schedule-data-spring-2027.js';

const name = 'International Business & Marketing';

// Browse areas describe topics. They do not establish degree requirements.
const topics = {
  'Marketing Management': {
    3012: 'Explore how businesses plan and manage marketing activities.',
    3062: 'Practice professional selling and communication with customers.',
    3072: 'Plan strategies for promoting products and services.',
    4022: 'Examine how customers form impressions of brands and how firms manage them.',
    4102: 'Apply marketing strategies to small businesses.',
    4212: 'Analyze marketing problems and evaluate possible solutions.',
    4912: 'Explore how studios and distributors market movies.',
    4922: 'Study marketing in the sports industry.',
    4932: 'Explore how marketers attract visitors to events and destinations.'
  },
  'International Business': {
    3001: 'Study how businesses operate across national borders.',
    4121: 'Research customers and markets across countries.',
    4141: 'Explore marketing decisions in international markets.',
    4161: 'Study how firms export products to other countries.',
    4291: 'Explore the logistics of moving goods across borders.',
    4801: 'Evaluate business strategies for competing internationally.'
  },
  'Digital Marketing': {
    3262: 'Explore two-way interactions between marketers and customers.',
    3282: 'Use social media to reach and engage audiences.',
    3292: 'Explore marketing through mobile devices.',
    4032: 'Study how businesses use online marketing channels.',
    6010: 'Examine digital channels and marketing practices.',
    6100: 'Study how marketers reach customers through search engines.',
    6150: 'Explore how customer databases inform marketing decisions.',
    6250: 'Develop marketing strategies for social platforms.',
    6300: 'Examine how digital technology shapes retailing.',
    6400: 'Investigate current issues in digital marketing.',
    6450: 'Examine applications of artificial intelligence in marketing.',
    6800: 'Use data to guide digital marketing strategy.',
    6950: 'Continue applying data analysis to digital marketing strategy.'
  },
  'Consumer Behavior & Analytics': {
    3202: 'Analyze markets and monitor marketing performance.',
    3302: 'Study methods for investigating marketing questions.',
    4112: 'Examine how consumers make purchase decisions.',
    5910: 'Prepare and visualize data for strategic decisions.',
    6200: 'Explore the psychology of online consumer decisions.',
    6500: 'Use surveys and other research methods to understand customers.',
    6510: 'Learn the foundations of analyzing customer data.',
    6520: 'Use market data to forecast future trends.',
    6530: 'Apply analytical methods to marketing questions.',
    6540: 'Apply machine learning to marketing data.',
    6600: 'Analyze marketing text using large language models and other AI tools.'
  },
  'Careers & Special Topics': {
    3101: 'Prepare for career opportunities in international business.',
    3102: 'Prepare for career opportunities in marketing management.',
    4000: 'Pursue an upper-division special study.',
    4410: 'Gain workplace experience in marketing or international business.',
    4990: 'Upper-division topics vary by section and term.'
  }
};

export const ibmDepartment = {
  id: 'IBM', college: 'College of Business Administration', name, monogram: 'IBM',
  description: 'Global business, consumer behavior, digital marketing, and analytics',
  ...departmentCourses([summer, fall, spring], name, { topics }),
  // CPP also lists this CIS professor on the digital marketing faculty roster.
  faculty: [...Object.keys(ibmFaculty), 'Xuesong (Sonya) Zhang'],
  researchTopics: ['Consumer behavior', 'International marketing', 'Social media'],
  metadata: { department: name, directorySource: ibmDirectorySource, checked: 'December 18, 2026' }
};
