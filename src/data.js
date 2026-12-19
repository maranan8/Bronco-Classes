import { ibmDepartment } from './ibm-data.js';
import { cheDepartment } from './che-data.js';
import { meDepartment } from './me-data.js';
import { scheduleDataByTerm } from './schedule-data-terms.js';
import { departmentCourses } from './department-courses.js';
import { csFaculty, eceFaculty, cisFaculty } from './professors-data.js';
import { scheduleData as eceFallSchedule } from './ece-schedule-data.js';
import { scheduleData as eceSpringSchedule } from './ece-schedule-data-spring-2027.js';
import { scheduleData as eceSummerSchedule } from './ece-schedule-data-summer-2026.js';
import { cisCourseDetails, cisScheduleDataByTerm } from './cis-data.js';
import { aroDepartment } from './aro-data.js';
import { mhrDepartment } from './mhr-data.js';
import { matDepartment } from './mat-data.js';

const csCourseDetails = {
  'CS 1300': { area: 'Foundations', description: 'Logic, sets, functions, relations, induction, recursion, combinatorics, graphs, and trees with applications to computer science.', tags: ['logic', 'proofs', 'discrete math'] },
  'CS 1400': { area: 'Programming', description: 'An introduction to algorithmic problem solving, program design, control structures, methods, arrays, objects, testing, and debugging.', tags: ['java', 'programming', 'beginner'] },
  'CS 2250': { area: 'Software', description: 'The architecture of the web and the technologies used to build it, including markup, styling, client-side programming, accessibility, and network basics.', tags: ['web', 'html', 'javascript'] },
  'CS 2400': { area: 'Programming', description: 'Abstract data types, algorithm analysis, recursion, lists, stacks, queues, trees, hashing, graphs, sorting, and advanced object-oriented programming.', tags: ['data structures', 'algorithms', 'java'] },
  'CS 2410': { area: 'AI & Data', description: 'Foundations of data science using mathematics, statistics, and programming. Data and file structures, analysis of real-world datasets, and data privacy and security.', tags: ['data science', 'statistics', 'data analysis'] },
  'CS 2450': { area: 'Software', description: 'Event-driven programming and the design and implementation of usable graphical interfaces, with attention to human perception, interaction design, and evaluation.', tags: ['ui', 'ux', 'frontend'] },
  'CS 2520': { area: 'Programming', description: 'Python language features and idioms for students with prior programming experience, including data processing and application development.', tags: ['python', 'scripting', 'data'] },
  'CS 2560': { area: 'Programming', description: 'Problem solving and software development using C++, including memory management, pointers, classes, templates, and the standard library.', tags: ['c++', 'systems', 'programming'] },
  'CS 2600': { area: 'Systems', description: 'Programming close to the operating system, including processes, files, memory, system calls, concurrency, and systems-level development in a Unix environment.', tags: ['systems', 'c', 'unix'] },
  'CS 2640': { area: 'Systems', description: 'Representation of data, instruction sets, assembly language programming, memory organization, processors, and low-level input/output.', tags: ['assembly', 'hardware', 'systems'] },
  'CS 3010': { area: 'Foundations', description: 'Computational methods for numerical problems, error analysis, interpolation, approximation, and numerical solutions of equations.', tags: ['numerical', 'math', 'algorithms'] },
  'CS 3110': { area: 'Foundations', description: 'Finite automata, nondeterminism, regular expressions and languages, context-free grammars, pushdown automata, ambiguity, closure properties, and normal forms.', tags: ['automata', 'formal languages', 'theory'] },
  'CS 3310': { area: 'Foundations', description: 'Algorithms for fundamental problems, efficiency analysis using asymptotic notation, major algorithm design techniques, and approaches to intractable problems.', tags: ['algorithms', 'complexity', 'theory'] },
  'CS 3700': { area: 'Systems', description: 'Parallel computer organization and programming, including concurrency, synchronization, shared and distributed memory, performance, and parallel algorithms.', tags: ['parallel', 'concurrency', 'performance'] },
  'CS 3560': { area: 'Software', description: 'Object-oriented analysis and design, design principles, patterns, refactoring, testing, and collaborative software construction.', tags: ['oop', 'design patterns', 'testing'] },
  'CS 3650': { area: 'Systems', description: 'Logic design, computer arithmetic, datapath and control-unit design, pipelining, memory hierarchy, storage technology, multiprocessing, and alternative architectures.', tags: ['architecture', 'hardware', 'performance'] },
  'CS 3750W': { area: 'Society', description: 'The impact of computing on individuals and society, including privacy, security, intellectual property, social responsibility, and emerging legal and ethical issues.', tags: ['ethics', 'society', 'writing'] },
  'CS 3800': { area: 'Systems', description: 'Network architectures and protocols, layered models, addressing, routing, reliable transport, congestion control, and network applications.', tags: ['networks', 'tcp/ip', 'systems'] },
  'CS 4080': { area: 'Foundations', description: 'Comparative study of modern programming language concepts, paradigms, type systems, abstraction mechanisms, and implementation tradeoffs.', tags: ['languages', 'paradigms', 'theory'] },
  'CS 4190': { area: 'AI & Data', description: 'Computational methods for understanding images and video, including image formation, features, recognition, geometry, motion, and modern learning-based approaches.', tags: ['computer vision', 'images', 'machine learning'] },
  'CS 4200': { area: 'AI & Data', description: 'Intelligent agents, search, constraint satisfaction, knowledge representation, reasoning under uncertainty, and machine learning foundations.', tags: ['ai', 'search', 'machine learning'] },
  'CS 4250': { area: 'AI & Data', description: 'Information retrieval, indexing, ranking, link analysis, recommendation techniques, evaluation, and large-scale web data processing.', tags: ['search', 'recommendation', 'data'] },
  'CS 4310': { area: 'Systems', description: 'Processes and threads, scheduling, synchronization, virtual memory, file systems, protection, and the design of modern operating systems.', tags: ['operating systems', 'concurrency', 'memory'] },
  'CS 4350': { area: 'AI & Data', description: 'Relational database design, SQL, normalization, transactions, indexing, query processing, and an introduction to distributed data systems.', tags: ['database', 'sql', 'data'] },
  'CS 4450': { area: 'Graphics', description: 'Mathematical and algorithmic foundations of two- and three-dimensional graphics, geometric modeling, rendering, and interactive animation.', tags: ['graphics', 'rendering', '3d'] },
  'CS 4210': { area: 'AI & Data', description: 'Core machine-learning methods and their applications, including supervised and unsupervised learning, model evaluation, feature engineering, and practical prediction workflows.', tags: ['machine learning', 'ai', 'data'] },
  'CS 4600': { area: 'Security', description: 'Cryptographic primitives, authentication, access control, secure protocols, vulnerabilities, risk, and practical information security.', tags: ['security', 'cryptography', 'networks'] },
  'CS 4640': { area: 'Security', description: 'Network protocols and architecture. Web protocols and architecture. Attacks on TCP/IP protocol and defense. Attacks on DNS and defense. Firewall architecture and vulnerabilities. Introduction to SSL/HTTPS/VPN. Web attacks and defense.', tags: ['security', 'networks', 'web security'] },
  'CS 4650': { area: 'AI & Data', description: 'Scalable storage and computation, distributed data processing, cloud platforms, and analytical workflows for large datasets.', tags: ['cloud', 'big data', 'distributed'] },
  'CS 4660': { area: 'Security', description: 'Wireless and mobile networks fundamentals and mechanisms, wireless vulnerabilities and attacks at different layers of the protocol stack, countermeasures to the attacks for different types of wireless networks, security protocols used in wireless and mobile communications.', tags: ['security', 'wireless', 'mobile networks'] },
  'CS 4700': { area: 'Graphics', description: 'Architecture and implementation of interactive games, including game loops, physics, graphics, audio, artificial intelligence, and tools.', tags: ['games', 'graphics', 'unity'] },
  'CS 4750': { area: 'Software', description: 'Design and implementation of mobile applications, platform conventions, device capabilities, persistence, networking, and deployment.', tags: ['mobile', 'apps', 'ui'] },
  'CS 4800': { area: 'Software', description: 'Team-based software development across the lifecycle: requirements, architecture, implementation, testing, project management, and delivery.', tags: ['software engineering', 'teamwork', 'capstone'] }
};

// CPP College of Science 2026–27 advising flowchart, pp. 13–14.
// These are planning summaries. The catalog includes additional enrollment rules.
const csAdvising = {
  'Eligibility for MAT 1140': [1300, 1400],
  'CS 1300, CS 1400 and MAT 1140': [2400],
  'CS 1400': [2250, 2410, 2450, 2520, 2560, 2600],
  'CS 1300': [2640],
  'CS 2600': [2610],
  'CS 2400 and MAT 1150': [3010],
  'CS 2400': [3110, 3560, 3800, 4200, 4230, 4240, 4350, 4600, 4650, 4651, 4680, 4700, 4750, 4800],
  'CS 2640': [3650],
  'CS 2400 and STA 2260': [3310],
  'CS 2640 and CS 3110': [4080],
  'CS 3650 and STA 2260': [4310],
  'CS 2410': [4170],
  'CS 4200': [4250],
  'CS 2400 and CS 2560': [4450],
  'CS 2610': [4640, 4660, 4670],
  'CS 2600 and CS 2640': [4220],
  'CS 3010': [4190, 4210],
  'CS 3310': [3700]
};
for (const [prerequisite, numbers] of Object.entries(csAdvising)) {
  for (const number of numbers) {
    const code = 'CS ' + number;
    csCourseDetails[code] = { ...csCourseDetails[code], prerequisite,
      advisingUrl: 'https://www.cpp.edu/sci/sees/docs/flowchart26-17-accessible.pdf#page=14' };
  }
}

const cs = departmentCourses(Object.values(scheduleDataByTerm), 'Computer Science', { details: csCourseDetails });
export const { courses, areas } = cs;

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
  'ECE 4064': { description: 'Professional engineering practice for ECE majors, including professional responsibility and preparation for engineering work.', tags: ['professional practice', 'engineering'] },
  'ECE 4300': { description: 'Computer architecture, including processor organization, memory systems, digital hardware, and the interface between hardware and software.', tags: ['computer architecture', 'processors', 'hardware'] },
  'ECE 4310': { description: 'Operating systems for embedded applications, covering the software and system concepts needed to build embedded computing platforms.', tags: ['operating systems', 'embedded systems', 'computer engineering'] },
  'ECE 4318': { description: 'Software engineering practices and methods for developing reliable engineering software in collaborative environments.', tags: ['software engineering', 'project development'] },
  'ECE 4319': { description: 'Application development using Java, including object-oriented design and implementation of software applications.', tags: ['Java', 'application development', 'software'] },
  'ECE 4704': { description: 'Robotics, integrating sensing, computation, control, and actuation in autonomous and robotic systems.', tags: ['robotics', 'control', 'embedded systems'] },
  'ECE 4705': { description: 'Communication systems, covering the principles and analysis of analog and digital communications.', tags: ['communications', 'signals', 'electrical engineering'] },
  'ECE 4708': { description: 'Digital signal processing, including discrete-time signals, systems, transforms, filtering, and implementation.', tags: ['digital signal processing', 'signals', 'mathematics'] },
  'ECE 4715': { description: 'Machine learning methods and applications for electrical and computer engineering problems.', tags: ['machine learning', 'data', 'computer engineering'] }
};

export const departmentDefinitions = {
  CS: {
    id: 'CS', college: 'College of Science', name: 'Computer Science', monogram: 'CS',
    description: 'Programming, systems, AI, security, software, and theory',
    ...cs, faculty: Object.keys(csFaculty),
    metadata: { department: 'Computer Science', directorySource: 'https://www.cpp.edu/sci/computer-science/faculty-and-staff/permanent-faculty.shtml', checked: 'December 18, 2026' }
  },
  ECE: {
    id: 'ECE', college: 'College of Engineering', name: 'Electrical & Computer Engineering', monogram: 'ECE',
    description: 'Electrical engineering, computer engineering, embedded systems, and electronics',
    ...departmentCourses(Object.values(eceScheduleDataByTerm), 'Electrical & Computer Engineering', {
      details: eceCourseDetails,
      specialTitles: { 'ECE 4990': 'Special Topics for Upper Division Students' }
    }),
    faculty: Object.keys(eceFaculty),
    researchTopics: ['Power systems', 'Networking', 'Cybersecurity'],
    metadata: { department: 'Electrical & Computer Engineering', directorySource: 'https://www.cpp.edu/engineering/ece/about_us/faculty.shtml', checked: 'December 18, 2026' }
  },
  ME: meDepartment,
  CHE: cheDepartment,
  IBM: ibmDepartment,
  CIS: {
    id: 'CIS', college: 'College of Business Administration', name: 'Computer Information Systems', monogram: 'CIS',
    description: 'Business applications, analytics, information systems, and cybersecurity',
    ...departmentCourses(Object.values(cisScheduleDataByTerm), 'Computer Information Systems', { details: cisCourseDetails }),
    faculty: Object.keys(cisFaculty),
    researchTopics: ['Data mining', 'Cybersecurity', 'Business analytics'],
    metadata: { department: 'Computer Information Systems', directorySource: 'https://www.cpp.edu/cba/computer-information-systems/faculty/faculty-staff-directory.shtml', checked: 'December 18, 2026' }
  },
  ARO: aroDepartment,
  MHR: mhrDepartment,
  MAT: matDepartment
};
