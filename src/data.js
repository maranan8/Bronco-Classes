import { cheDepartment } from './che-data.js';
import { meDepartment } from './me-data.js';
import { scheduleData as fallSchedule } from './schedule-data.js';
import { scheduleData as springSchedule } from './schedule-data-spring-2027.js';
import { scheduleData as eceFallSchedule } from './ece-schedule-data.js';
import { scheduleData as eceSpringSchedule } from './ece-schedule-data-spring-2027.js';
import { scheduleData as eceSummerSchedule } from './ece-schedule-data-summer-2026.js';
import { cisCourses, cisScheduleDataByTerm } from './cis-data.js';

const curatedCourses = [
  { code: 'CS 1300', title: 'Discrete Structures', units: 3, level: '1000', area: 'Foundations', terms: ['Fall', 'Spring'], prerequisite: 'MAT 1140 or equivalent', description: 'Logic, sets, functions, relations, induction, recursion, combinatorics, graphs, and trees with applications to computer science.', tags: ['logic', 'proofs', 'discrete math'] },
  { code: 'CS 1400', title: 'Introduction to Programming and Problem Solving', units: 4, level: '1000', area: 'Programming', terms: ['Fall', 'Spring'], prerequisite: 'MAT 1060 or appropriate placement', description: 'An introduction to algorithmic problem solving, program design, control structures, methods, arrays, objects, testing, and debugging.', tags: ['java', 'programming', 'beginner'] },
  { code: 'CS 2250', title: 'Introduction to Web Science and Technology', units: 3, level: '2000', area: 'Software', terms: ['Fall', 'Spring'], prerequisite: 'CS 1400', description: 'The architecture of the web and the technologies used to build it, including markup, styling, client-side programming, accessibility, and network basics.', tags: ['web', 'html', 'javascript'] },
  { code: 'CS 2400', title: 'Data Structures and Advanced Programming', units: 4, level: '2000', area: 'Programming', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 1400 and CS 1300', description: 'Abstract data types, algorithm analysis, recursion, lists, stacks, queues, trees, hashing, graphs, sorting, and advanced object-oriented programming.', tags: ['data structures', 'algorithms', 'java'] },
  { code: 'CS 2410', title: 'Fundamentals of Data Science', units: 3, level: '2000', area: 'AI & Data', terms: ['Fall', 'Spring'], prerequisite: 'CS 1260 or CS 1400; MAT 1050; and STA 1200', description: 'Foundations of data science using mathematics, statistics, and programming. Data and file structures, analysis of real-world datasets, and data privacy and security.', tags: ['data science', 'statistics', 'data analysis'] },
  { code: 'CS 2450', title: 'User Interface Design and Programming', units: 3, level: '2000', area: 'Software', terms: ['Fall', 'Spring'], prerequisite: 'CS 2400', description: 'Event-driven programming and the design and implementation of usable graphical interfaces, with attention to human perception, interaction design, and evaluation.', tags: ['ui', 'ux', 'frontend'] },
  { code: 'CS 2520', title: 'Python for Programmers', units: 3, level: '2000', area: 'Programming', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 1400', description: 'Python language features and idioms for students with prior programming experience, including data processing and application development.', tags: ['python', 'scripting', 'data'] },
  { code: 'CS 2560', title: 'C++ Programming', units: 3, level: '2000', area: 'Programming', terms: ['Fall', 'Spring'], prerequisite: 'Verify in the official CPP catalog', description: 'Problem solving and software development using C++, including memory management, pointers, classes, templates, and the standard library.', tags: ['c++', 'systems', 'programming'] },
  { code: 'CS 2600', title: 'Systems Programming', units: 3, level: '2000', area: 'Systems', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'Verify in the official CPP catalog', description: 'Programming close to the operating system, including processes, files, memory, system calls, concurrency, and systems-level development in a Unix environment.', tags: ['systems', 'c', 'unix'] },
  { code: 'CS 2640', title: 'Computer Organization and Assembly Programming', units: 3, level: '2000', area: 'Systems', terms: ['Fall', 'Spring'], prerequisite: 'CS 2400', description: 'Representation of data, instruction sets, assembly language programming, memory organization, processors, and low-level input/output.', tags: ['assembly', 'hardware', 'systems'] },
  { code: 'CS 3010', title: 'Numerical Methods and Computing', units: 3, level: '3000', area: 'Foundations', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 2400 and MAT 2250', description: 'Computational methods for numerical problems, error analysis, interpolation, approximation, and numerical solutions of equations.', tags: ['numerical', 'math', 'algorithms'] },
  { code: 'CS 3110', title: 'Formal Languages and Automata', units: 3, level: '3000', area: 'Foundations', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 2400', description: 'Finite automata, nondeterminism, regular expressions and languages, context-free grammars, pushdown automata, ambiguity, closure properties, and normal forms.', tags: ['automata', 'formal languages', 'theory'] },
  { code: 'CS 3310', title: 'Design and Analysis of Algorithms', units: 3, level: '3000', area: 'Foundations', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 2400 and STA 2260', description: 'Algorithms for fundamental problems, efficiency analysis using asymptotic notation, major algorithm design techniques, and approaches to intractable problems.', tags: ['algorithms', 'complexity', 'theory'] },
  { code: 'CS 3700', title: 'Parallel Processing', units: 3, level: '3000', area: 'Systems', terms: ['Fall', 'Spring'], prerequisite: 'Verify in the official CPP catalog', description: 'Parallel computer organization and programming, including concurrency, synchronization, shared and distributed memory, performance, and parallel algorithms.', tags: ['parallel', 'concurrency', 'performance'] },
  { code: 'CS 3560', title: 'Object-Oriented Design and Programming', units: 3, level: '3000', area: 'Software', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 2400', description: 'Object-oriented analysis and design, design principles, patterns, refactoring, testing, and collaborative software construction.', tags: ['oop', 'design patterns', 'testing'] },
  { code: 'CS 3650', title: 'Computer Architecture', units: 4, level: '3000', area: 'Systems', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 2400 and CS 2640', description: 'Logic design, computer arithmetic, datapath and control-unit design, pipelining, memory hierarchy, storage technology, multiprocessing, and alternative architectures.', tags: ['architecture', 'hardware', 'performance'] },
  { code: 'CS 3750W', title: 'Computers and Society', units: 3, level: '3000', area: 'Society', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'Verify in the official CPP catalog', description: 'The impact of computing on individuals and society, including privacy, security, intellectual property, social responsibility, and emerging legal and ethical issues.', tags: ['ethics', 'society', 'writing'] },
  { code: 'CS 3800', title: 'Computer Networks', units: 3, level: '3000', area: 'Systems', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 2400 and CS 2640', description: 'Network architectures and protocols, layered models, addressing, routing, reliable transport, congestion control, and network applications.', tags: ['networks', 'tcp/ip', 'systems'] },
  { code: 'CS 4080', title: 'Concepts of Programming Languages', units: 3, level: '4000', area: 'Foundations', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 3650', description: 'Comparative study of modern programming language concepts, paradigms, type systems, abstraction mechanisms, and implementation tradeoffs.', tags: ['languages', 'paradigms', 'theory'] },
  { code: 'CS 4190', title: 'Computer Vision', units: 3, level: '4000', area: 'AI & Data', terms: ['Fall'], prerequisite: 'Verify in the official CPP catalog', description: 'Computational methods for understanding images and video, including image formation, features, recognition, geometry, motion, and modern learning-based approaches.', tags: ['computer vision', 'images', 'machine learning'] },
  { code: 'CS 4200', title: 'Artificial Intelligence', units: 3, level: '4000', area: 'AI & Data', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 3110 and STA 2260', description: 'Intelligent agents, search, constraint satisfaction, knowledge representation, reasoning under uncertainty, and machine learning foundations.', tags: ['ai', 'search', 'machine learning'] },
  { code: 'CS 4250', title: 'Web Search and Recommender Systems', units: 3, level: '4000', area: 'AI & Data', terms: ['Fall'], prerequisite: 'CS 3110', description: 'Information retrieval, indexing, ranking, link analysis, recommendation techniques, evaluation, and large-scale web data processing.', tags: ['search', 'recommendation', 'data'] },
  { code: 'CS 4310', title: 'Operating Systems', units: 3, level: '4000', area: 'Systems', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 3310 and CS 3800', description: 'Processes and threads, scheduling, synchronization, virtual memory, file systems, protection, and the design of modern operating systems.', tags: ['operating systems', 'concurrency', 'memory'] },
  { code: 'CS 4350', title: 'Database Systems', units: 3, level: '4000', area: 'AI & Data', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 2400', description: 'Relational database design, SQL, normalization, transactions, indexing, query processing, and an introduction to distributed data systems.', tags: ['database', 'sql', 'data'] },
  { code: 'CS 4450', title: 'Computer Graphics', units: 3, level: '4000', area: 'Graphics', terms: ['Fall'], prerequisite: 'CS 2400 and MAT 2240', description: 'Mathematical and algorithmic foundations of two- and three-dimensional graphics, geometric modeling, rendering, and interactive animation.', tags: ['graphics', 'rendering', '3d'] },
  { code: 'CS 4210', title: 'Machine Learning and Its Applications', units: 3, level: '4000', area: 'AI & Data', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'Verify in the official CPP catalog', description: 'Core machine-learning methods and their applications, including supervised and unsupervised learning, model evaluation, feature engineering, and practical prediction workflows.', tags: ['machine learning', 'ai', 'data'] },
  { code: 'CS 4600', title: 'Cryptography and Information Security', units: 3, level: '4000', area: 'Security', terms: ['Fall', 'Spring'], prerequisite: 'CS 3110 and CS 3800', description: 'Cryptographic primitives, authentication, access control, secure protocols, vulnerabilities, risk, and practical information security.', tags: ['security', 'cryptography', 'networks'] },
  { code: 'CS 4640', title: 'Network and Web Security', units: 3, level: '4000', area: 'Security', terms: ['Fall'], prerequisite: 'CS major or minor, and C or better in CS 241 or CS 2400.', description: 'Network protocols and architecture. Web protocols and architecture. Attacks on TCP/IP protocol and defense. Attacks on DNS and defense. Firewall architecture and vulnerabilities. Introduction to SSL/HTTPS/VPN. Web attacks and defense.', tags: ['security', 'networks', 'web security'], catalogUrl: 'https://catalog.cpp.edu/preview_course_nopop.php?catoid=57&coid=271681' },
  { code: 'CS 4650', title: 'Big Data Analytics and Cloud Computing', units: 3, level: '4000', area: 'AI & Data', terms: ['Fall', 'Spring'], prerequisite: 'CS 4350', description: 'Scalable storage and computation, distributed data processing, cloud platforms, and analytical workflows for large datasets.', tags: ['cloud', 'big data', 'distributed'] },
  { code: 'CS 4660', title: 'Wireless and Mobile Security', units: 3, level: '4000', area: 'Security', terms: ['Spring'], prerequisite: 'C or better in CS 2400 or CS 241, or consent of instructor.', description: 'Wireless and mobile networks fundamentals and mechanisms, wireless vulnerabilities and attacks at different layers of the protocol stack, countermeasures to the attacks for different types of wireless networks, security protocols used in wireless and mobile communications.', tags: ['security', 'wireless', 'mobile networks'], catalogUrl: 'https://catalog.cpp.edu/preview_course_nopop.php?catoid=57&coid=271678' },
  { code: 'CS 4700', title: 'Game Development', units: 3, level: '4000', area: 'Graphics', terms: ['Fall', 'Spring'], prerequisite: 'CS 3560', description: 'Architecture and implementation of interactive games, including game loops, physics, graphics, audio, artificial intelligence, and tools.', tags: ['games', 'graphics', 'unity'] },
  { code: 'CS 4750', title: 'Mobile Application Development', units: 3, level: '4000', area: 'Software', terms: ['Fall', 'Spring', 'Summer'], prerequisite: 'CS 3560', description: 'Design and implementation of mobile applications, platform conventions, device capabilities, persistence, networking, and deployment.', tags: ['mobile', 'apps', 'ui'] },
  { code: 'CS 4800', title: 'Software Engineering', units: 3, level: '4000', area: 'Software', terms: ['Fall', 'Spring'], prerequisite: 'CS 3560 and senior standing', description: 'Team-based software development across the lifecycle: requirements, architecture, implementation, testing, project management, and delivery.', tags: ['software engineering', 'teamwork', 'capstone'] }
];

const scheduledCourses = Object.values({ ...fallSchedule.courses, ...springSchedule.courses })
  .flat()
  .reduce((result, section) => {
    if (!result.has(section.code)) {
      const level = section.code.match(/\d{3}/)?.[0] || '000';
      result.set(section.code, {
        code: section.code,
        title: section.title,
        units: section.units,
        level: `${level[0]}000`,
        area: 'Computer Science',
        terms: [],
        prerequisite: 'Verify in the official CPP catalog',
        description: `${section.title}. Official course description and prerequisites are not yet mapped; check the CPP catalog before enrolling.`,
        tags: ['computer science']
      });
    }
    return result;
  }, new Map());

for (const schedule of [fallSchedule, springSchedule]) {
  for (const [code, sections] of Object.entries(schedule.courses)) {
    const course = scheduledCourses.get(code);
    if (course && !course.terms.includes(schedule.metadata.term.includes('Fall') ? 'Fall' : 'Spring')) {
      course.terms.push(schedule.metadata.term.includes('Fall') ? 'Fall' : 'Spring');
    }
    const firstSection = sections[0];
    if (course && firstSection) {
      course.title = firstSection.title;
      course.units = firstSection.units;
    }
  }
}

export const courses = [
  ...curatedCourses,
  ...[...scheduledCourses.values()].filter((course) => !curatedCourses.some((item) => item.code === course.code))
].sort((left, right) => {
  const leftNumber = Number(left.code.match(/\d+/)?.[0] || 0);
  const rightNumber = Number(right.code.match(/\d+/)?.[0] || 0);
  return leftNumber - rightNumber || left.code.localeCompare(right.code);
});

export const areas = ['All areas', ...new Set(courses.map((course) => course.area))];

function scheduledCourseData(schedules, area) {
  const courseMap = new Map();
  for (const schedule of schedules) {
    for (const [code, sections] of Object.entries(schedule.courses)) {
      const firstSection = sections[0];
      if (!firstSection) continue;
      const course = courseMap.get(code) || {
        code,
        title: firstSection.title,
        units: firstSection.units,
        level: `${code.match(/\d{3}/)?.[0]?.[0] || '0'}000`,
        area,
        terms: [],
        prerequisite: 'Verify in the official CPP catalog',
        description: `${firstSection.title}. Official course description and prerequisites are not yet mapped; check the CPP catalog before enrolling.`,
        tags: [area.toLowerCase()]
      };
      course.title = firstSection.title;
      course.units = firstSection.units;
      const term = schedule.metadata.term.includes('Fall') ? 'Fall' : schedule.metadata.term.includes('Spring') ? 'Spring' : 'Summer';
      if (!course.terms.includes(term)) course.terms.push(term);
      courseMap.set(code, course);
    }
  }
  return [...courseMap.values()].sort((left, right) => left.code.localeCompare(right.code));
}

const eceScheduleDataByTerm = {
  [eceFallSchedule.metadata.termId]: eceFallSchedule,
  [eceSpringSchedule.metadata.termId]: eceSpringSchedule,
  [eceSummerSchedule.metadata.termId]: eceSummerSchedule
};

const eceCourseDetails = {
  'ECE 1101': { description: 'Electrical circuit analysis I, introducing the fundamental laws and methods used to analyze electrical networks.', tags: ['circuits', 'electrical engineering'] },
  'ECE 1310': { description: 'C programming for engineers, with an emphasis on problem solving and engineering applications.', tags: ['C', 'programming', 'computer engineering'] },
  'ECE 2101': { description: 'Electrical circuit analysis II, extending network analysis to dynamic and frequency-domain behavior.', tags: ['circuits', 'signals', 'electrical engineering'] },
  'ECE 2200': { description: 'Introduction to microelectronic circuits and the behavior of electronic devices in analog circuit applications.', tags: ['electronics', 'analog circuits', 'microelectronics'] },
  'ECE 2300': { description: 'Digital logic design using combinational and sequential logic concepts for digital systems.', tags: ['digital logic', 'hardware', 'computer engineering'] },
  'ECE 2310': { description: 'Object-oriented programming for engineers, building on programming fundamentals and preparing students for data structures and embedded software.', tags: ['object-oriented programming', 'C++', 'software'] },
  'ECE 3101': { description: 'Signals and systems, including continuous- and discrete-time representations, system response, and transform methods.', tags: ['signals', 'systems', 'mathematics'] },
  'ECE 3300': { description: 'Digital circuit design using Verilog hardware-description language and programmable digital logic.', tags: ['Verilog', 'digital design', 'hardware'] },
  'ECE 3301': { description: 'Introduction to microcontrollers, embedded programming, interfacing, and hardware-software integration.', tags: ['microcontrollers', 'embedded systems', 'firmware'] },
  'ECE 3310': { description: 'Data structures and algorithms for engineering applications, including the organization and analysis of computational data.', tags: ['data structures', 'algorithms', 'computer engineering'] },
  'ECE 3715': { description: 'Probability, statistics, and random processes for electrical and computer engineering applications.', tags: ['probability', 'statistics', 'random processes'] },
  'ECE 4064': { description: 'Professional engineering practice for ECE majors, including professional responsibility and preparation for engineering work.', prerequisite: 'ECE major; junior or senior standing; completion of GWT, CPU 4010, or CPU 401; and completion of all 1000- and 2000-level courses.', tags: ['professional practice', 'engineering'] },
  'ECE 4300': { description: 'Computer architecture, including processor organization, memory systems, digital hardware, and the interface between hardware and software.', prerequisite: 'ECE major; ECE 3301 and ECE 3301L (or approved equivalents); and ECE 3300 and ECE 3300L (or approved equivalents).', tags: ['computer architecture', 'processors', 'hardware'] },
  'ECE 4310': { description: 'Operating systems for embedded applications, covering the software and system concepts needed to build embedded computing platforms.', prerequisite: 'ECE major and a C- or better in ECE 3310 (or approved equivalent).', tags: ['operating systems', 'embedded systems', 'computer engineering'] },
  'ECE 4318': { description: 'Software engineering practices and methods for developing reliable engineering software in collaborative environments.', tags: ['software engineering', 'project development'] },
  'ECE 4319': { description: 'Application development using Java, including object-oriented design and implementation of software applications.', tags: ['Java', 'application development', 'software'] },
  'ECE 4704': { description: 'Robotics, integrating sensing, computation, control, and actuation in autonomous and robotic systems.', tags: ['robotics', 'control', 'embedded systems'] },
  'ECE 4705': { description: 'Communication systems, covering the principles and analysis of analog and digital communications.', tags: ['communications', 'signals', 'electrical engineering'] },
  'ECE 4708': { description: 'Digital signal processing, including discrete-time signals, systems, transforms, filtering, and implementation.', tags: ['digital signal processing', 'signals', 'mathematics'] },
  'ECE 4715': { description: 'Machine learning methods and applications for electrical and computer engineering problems.', tags: ['machine learning', 'data', 'computer engineering'] }
};

const eceCourses = scheduledCourseData(Object.values(eceScheduleDataByTerm), 'Electrical & Computer Engineering')
  .map((course) => ({ ...course, ...(eceCourseDetails[course.code] || {}) }));

export const departmentDefinitions = {
  CS: {
    id: 'CS', college: 'College of Science', name: 'Computer Science', monogram: 'CS',
    description: 'Programming, systems, AI, security, software, and theory',
    courses, areas, scheduleDataByTerm: { [fallSchedule.metadata.termId]: fallSchedule, [springSchedule.metadata.termId]: springSchedule },
    metadata: { department: 'Computer Science', directorySource: 'https://www.cpp.edu/sci/computer-science/faculty-and-staff/permanent-faculty.shtml', checked: 'September 2, 2026' }
  },
  ECE: {
    id: 'ECE', college: 'College of Engineering', name: 'Electrical & Computer Engineering', monogram: 'ECE',
    description: 'Electrical engineering, computer engineering, embedded systems, and electronics',
    courses: eceCourses,
    areas: ['All areas', 'Electrical & Computer Engineering'],
    scheduleDataByTerm: eceScheduleDataByTerm,
    metadata: { department: 'Electrical & Computer Engineering', directorySource: 'https://www.cpp.edu/engineering/departments-programs/ece/index.shtml', checked: 'October 22, 2026' }
  },
  ME: meDepartment,
  CHE: cheDepartment,
  CIS: {
    id: 'CIS', college: 'College of Business Administration', name: 'Computer Information Systems', monogram: 'CIS',
    description: 'Business applications, analytics, information systems, and cybersecurity',
    courses: cisCourses,
    faculty: ['Zhongming Ma', 'Deepti Agrawal', 'Ruth A. Guthrie', 'Gregory H. Carlton', 'Indira R. Guzman', 'Drew Hwang', 'Mehrdad Koohikamali', 'Daniel Macias', 'Devika K. Maini', 'Carlos J. Navarrete', 'Faheem Ahmed Shaikh', 'Hui Shi', 'Yongzhi Wang', 'Xuesong (Sonya) Zhang', 'Weijun Zheng'],
    areas: ['All areas', ...new Set(cisCourses.map((course) => course.area))],
    scheduleDataByTerm: cisScheduleDataByTerm,
    metadata: { department: 'Computer Information Systems', directorySource: 'https://www.cpp.edu/cba/computer-information-systems/index.shtml', checked: 'November 29, 2026' }
  }
};
