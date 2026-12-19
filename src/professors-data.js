import { ibmFaculty } from './ibm-faculty.js';
import { cheFaculty } from './che-faculty.js';
import { meFaculty } from './me-faculty.js';

// Biographical fields are curated from the linked official CPP sources.
// Instructors without an entry here are still discoverable through schedule data.
const newFaculty2024 = 'https://www.cpp.edu/faculty-affairs/new-faculty-2024.shtml';
const csLecturers = 'https://www.cpp.edu/sci/computer-science/faculty-and-staff/lecturers.shtml';
const cisContacts = 'https://www.cpp.edu/cba/computer-information-systems/faculty/faculty-staff-bios.shtml';
const eceDirectory = 'https://www.cpp.edu/engineering/ece/about_us/faculty.shtml';

export const csFaculty = {
  'Abdelfattah Amamra': {
    title: 'Associate Professor',
    email: 'aamamra@cpp.edu',
    office: 'Building 8, Room 11',
    education: ['Ph.D., Computer Science and Information Security — École de technologie supérieure, Université du Québec', 'M.Eng., Computer Engineering — Concordia University'],
    career: 'Conducts security research spanning mobile devices, networks, embedded systems, and data-driven threat detection.',
    research: ['Android security', 'Network security', 'Malware detection', 'Machine learning', 'Embedded-system security'],
    source: 'https://www.cpp.edu/faculty/aamamra/'
  },
  'Tingting Chen': {
    title: 'Professor & Graduate Coordinator',
    email: 'tingtingchen@cpp.edu',
    office: 'Building 8, Room 14',
    education: ['Ph.D., Computer Science and Engineering — University at Buffalo', 'B.S. and M.S., Computer Science and Engineering — Harbin Institute of Technology'],
    career: 'Leads research and student projects in security, privacy, health informatics, and medical AI.',
    research: ['Big data security', 'Data privacy', 'Health informatics', 'AI in medical systems'],
    source: 'https://www.cpp.edu/faculty/tingtingchen/'
  },
  'Yu Sun': {
    title: 'Professor',
    email: 'yusun@cpp.edu',
    office: 'Building 8, Room 13',
    education: [],
    career: 'Director of the Software Engineering and Mobile Cloud Computing Lab, founder of Coding Mind, and a founding faculty member of CPP’s iLab.',
    research: ['Software engineering', 'Artificial intelligence', 'Cloud computing', 'Mobile computing', 'Tech entrepreneurship'],
    source: 'https://www.cpp.edu/faculty/yusun/index.shtml'
  },
  'John Korah': {
    title: 'Associate Professor',
    email: 'jkorah@cpp.edu',
    office: 'Building 8, Room 15',
    education: ['Ph.D., Computer Science — Virginia Tech', 'M.S., Electrical Engineering — Virginia Tech', 'B.E., Electronics and Instrumentation Engineering — Government College of Technology, Coimbatore'],
    career: 'Works with students on high-performance computing, computational modeling, information retrieval, and cybersecurity projects.',
    research: ['High-performance computing', 'Parallel and distributed systems', 'Network analysis', 'Cybersecurity', 'Computational social systems'],
    source: 'https://www.cpp.edu/faculty/jkorah/index.shtml'
  },
  'Wendy Shi': {
    title: 'Assistant Professor',
    email: 'wendyshi@cpp.edu',
    office: 'Building 8, Room 44',
    education: ['Ph.D., Computer Science — University of Illinois Urbana-Champaign', 'B.S., Computer Science — University at Buffalo'],
    career: 'Joined Cal Poly Pomona in 2025 and studies how technology can support learning, collaboration, and meaningful work.',
    research: ['Human-computer interaction', 'Computing education', 'Learning analytics', 'AI in education', 'Data visualization'],
    source: 'https://www.cpp.edu/faculty/wendyshi/'
  },
  'Ericsson Santana Marin': {
    title: 'Associate Professor',
    email: 'santanamarin@cpp.edu',
    office: 'Building 8, Room 39',
    education: ['Ph.D., Computer Science — Arizona State University', 'M.S., Computer Science — Federal University of Goiás', 'B.S., Computer Science — Pontifical Catholic University of Goiás'],
    career: 'Joined CPP in 2020 after industry experience leading a software company and research focused on hacker-centric cyber defense.',
    research: ['Cyber-threat intelligence', 'Machine learning', 'Social network analysis', 'Data mining', 'Cybersecurity'],
    source: 'https://www.cpp.edu/faculty/santanamarin/'
  },
  'Fatemeh Jamshidi': {
    title: 'Assistant Professor',
    email: 'fjamshidi@cpp.edu',
    office: 'Building 8, Room 40',
    education: ['Ph.D., Computer Science and Software Engineering — Auburn University', 'M.S., Music Education — Auburn University', 'B.S., Computer Science — University of Isfahan'],
    career: 'Director of the IMMERSYNC Lab and co-director of the VR Lab; previously led web development for Auburn University’s Military REACH project.',
    research: ['Augmented and virtual reality', 'Music AI', 'Game development', 'Software engineering'],
    source: 'https://www.cpp.edu/faculty/fjamshidi/fatemehjamshidi_cv.pdf'
  },
  'Hao Ji': {
    title: 'Associate Professor',
    email: 'hji@cpp.edu',
    office: 'Building 8, Room 42',
    education: ['Ph.D., Computer Science — Old Dominion University', 'M.S., Computer Science — Hefei University of Technology', 'B.S., Applied Mathematics — Hefei University of Technology'],
    career: 'Studies large-scale numerical computing and has led projects supported by NSF, NASA, XSEDE, and Cal Poly Pomona.',
    research: ['High-performance computing', 'Large-scale numerical methods', 'Machine learning', 'Computer vision', 'Physically based animation'],
    source: 'https://www.cpp.edu/faculty/hji/'
  },
  'Mohammad Husain': {
    title: 'Professor & Associate Chair',
    email: 'mihusain@cpp.edu',
    office: 'Building 8, Room 14A',
    education: ['Ph.D., Computer Science and Engineering — University at Buffalo', 'M.S., Computer Science and Engineering — University at Buffalo'],
    career: 'Associate Chair, director of the Cal-Bridge CS program, and founding director of CPP’s PolySec Cyber Lab.',
    research: ['Systems security', 'Network security', 'Digital forensics', 'Cloud security', 'Smartphone security'],
    source: 'https://www.cpp.edu/faculty/mihusain/'
  },
  'Sai Chandra Kosaraju': {
    title: 'Assistant Professor',
    email: 'skosaraju@cpp.edu',
    office: 'Building 8, Room 46',
    education: ['Ph.D., Computer Science — University of Nevada, Las Vegas', 'M.S., Computer Science — Kennesaw State University'],
    career: 'Joined Cal Poly Pomona in Fall 2024, bringing research at the intersection of computing, data, and biological applications.',
    research: ['Bioinformatics', 'Machine learning', 'Data mining', 'Computer vision', 'Big data analytics'],
    source: newFaculty2024
  },
  'Brianna Posadas': {
    title: 'Assistant Professor',
    email: 'bbposadas@cpp.edu',
    office: 'Building 8, Room 43',
    education: ['Ph.D., Human-Centered Computing — University of Florida', 'M.S., Agricultural Engineering — University of Florida', 'B.S., Engineering — Harvey Mudd College'],
    career: 'Researches inclusive, user-centered technology and its adoption in agriculture, education, security, and other applied settings.',
    research: ['Human-computer interaction', 'Inclusive design', 'Usable security', 'Computing education', 'Applied data science'],
    source: newFaculty2024
  },
  'Amar Raheja': {
    title: 'Professor & Chair',
    email: 'raheja@cpp.edu',
    office: 'Building 8, Room 49A',
    education: [],
    career: 'Chair of the Computer Science Department and a researcher applying artificial intelligence across biomedical, agriculture, controls, and geology projects.',
    research: ['Computer vision', 'Image processing', 'Machine learning', 'Data visualization', 'Applied AI'],
    source: 'https://www.cpp.edu/faculty/raheja/'
  },
  'Salam Salloum': {
    title: 'Professor',
    email: 'ssalloum@cpp.edu',
    office: 'Building 8, Room 8',
    education: ['Ph.D., Computer Science — University of Southern California', 'M.S., Computer Science — University of Southern California', 'M.S., Electrical Engineering and Applied Mathematics — University of Southern California'],
    career: 'Teaches and researches algorithms, computer systems, database design, software engineering, and information security.',
    research: ['Fault-tolerant computing', 'Computer architecture', 'Algorithm design', 'Database systems', 'Information security'],
    source: 'https://www.cpp.edu/faculty/ssalloum/'
  },
  'Ben Steichen': {
    title: 'Associate Professor',
    email: 'bsteichen@cpp.edu',
    office: 'Building 8, Room 21',
    education: ['Ph.D. and M.S., Computer Science — Trinity College Dublin', 'B.S., Computing Sciences — University of East Anglia'],
    career: 'Leads CPP’s Human-centered, Adaptive, and Personalized Information Interaction Lab, where students research better ways to find and understand information.',
    research: ['Human-centered computing', 'Personalization', 'Information retrieval', 'Web and data science', 'Multilingual systems'],
    source: 'https://www.cpp.edu/faculty/bsteichen/'
  },
  'Daisy Tang': {
    title: 'Professor',
    email: 'ftang@cpp.edu',
    office: 'Building 8, Room 10',
    education: ['Ph.D. and M.S., Computer Science — University of Tennessee, Knoxville', 'B.S., Computer Science — Sichuan University'],
    career: 'Joined CPP in 2006 and served as Computer Science department chair from 2017 through 2025.',
    research: ['Robotics', 'Artificial intelligence', 'Human-robot interaction', 'Machine learning', 'Multi-agent systems'],
    source: 'https://www.cpp.edu/faculty/ftang/'
  },
  'Yunsheng Wang': {
    title: 'Associate Professor',
    email: 'yunshengwang@cpp.edu',
    office: 'Building 8, Room 9',
    education: ['Ph.D., Computer and Information Sciences — Temple University', 'M.Res., Telecommunications — University College London', 'B.Eng., Electronic and Information Engineering — Dalian University of Technology'],
    career: 'Joined CPP in 2022 after serving on the faculty at Kettering University; works on connected and autonomous systems.',
    research: ['Wireless networks', 'Mobile computing', 'AIoT', 'Autonomous vehicles', 'Edge computing'],
    source: 'https://www.cpp.edu/faculty/yunshengwang/'
  },
  'Mingyan Xiao': {
    title: 'Assistant Professor',
    email: 'mxiao@cpp.edu',
    office: 'Building 8, Room 45',
    education: ['Ph.D., Computer Science — University of Texas at Arlington'],
    career: 'Develops privacy-preserving algorithms and systems for crowdsourced and mobile applications.',
    research: ['Privacy-preserving systems', 'Mobile crowdsourcing', 'System security', 'Cybersecurity'],
    source: 'https://www.cpp.edu/faculty/mxiao/'
  },
  'Gilbert Young': {
    title: 'Professor',
    email: 'gsyoung@cpp.edu',
    office: 'Building 8, Room 12',
    education: [],
    career: 'Focuses on high-performance computer systems, networks, scheduling, and large-scale computational problem solving.',
    research: ['Parallel computing', 'Distributed computing', 'Computer networks', 'Supercomputing', 'Combinatorial optimization'],
    source: 'https://www.cpp.edu/faculty/gsyoung/'
  },
  'Danica Cariaga': { title: 'Lecturer', email: 'dcariaga@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Tannaz R. Damavandi': { scheduleName: 'Tannaz Rezaei Damavandi', title: 'Lecturer', email: 'tannazr@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Nima Davarpanah': { title: 'Lecturer', email: 'ndavarpanah@cpp.edu', office: 'Building 8, Room 47', source: csLecturers },
  'Tony Diaz': { title: 'Lecturer', email: 'tadiaz@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Matt Dong': { scheduleName: 'Qichao Dong', title: 'Lecturer', email: 'qdong@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'David A. Gershman': { title: 'Lecturer', email: 'dagershman@cpp.edu', office: 'Online', source: csLecturers },
  'Michael Joyce': { title: 'Lecturer', email: 'mjjoyce@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Crisrael Lucero': { title: 'Lecturer', email: 'cmlucero@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Mohamed Ibrahim': { title: 'Lecturer', email: 'moibrahim@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Dave Johannsen': { scheduleName: 'David Johannsen', title: 'Lecturer', email: 'dljohannsen@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Huong Luu': { title: 'Lecturer', email: 'huongluu@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Devika Maini': { title: 'Lecturer', email: 'dkakkar@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Keivan Navi': { title: 'Lecturer', email: 'knavi@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Thanh Nguyen': { title: 'Lecturer', email: 'tvnguyen7@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Nhi Nguyen': { title: 'Lecturer', email: 'nhinnguyen@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Rick Ramirez': { title: 'Lecturer', email: 'rickramirez@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Edwin Rodríguez': { title: 'Lecturer', email: 'earodriguez@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Jason Saleh': { title: 'Lecturer', email: 'jsaleh@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Antoine Si': { title: 'Lecturer', email: 'alsi@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers },
  'Hussain Zaidi': { title: 'Lecturer', email: 'hmzaidi@cpp.edu', office: 'Building 8, Room 47', source: csLecturers },
  'Kalin Zaluzec': { title: 'Lecturer', email: 'kjzaluzec@cpp.edu', office: 'Building 3, Room 1645', source: csLecturers }
};

// CIS faculty directory fields are sourced from CPP's official Computer
// Information Systems faculty and staff directory.
export const cisFaculty = {
  'Zhongming Ma': { title: 'Chair, Professor, MSIS Co-director', email: 'zma@cpp.edu', office: 'Building 164, Room 1022A', career: 'Studies knowledge discovery and data mining in information systems, with teaching spanning Java, Python, web application development, and web application security.', research: ['Knowledge discovery', 'Data mining', 'Information systems', 'Web application security'], source: 'https://www.cpp.edu/faculty/zma/index.shtml' },
  'Deepti Agrawal': { title: 'Assistant Professor', email: 'deeptia@cpp.edu', office: 'Building 164, Room 3027', career: 'Former software developer whose research examines emerging-technology adoption and behavioral information security using quantitative, qualitative, scraping, and analytics methods.', research: ['Emerging technology adoption', 'Behavioral information security', 'Data scraping', 'Analytics'], source: 'https://www.cpp.edu/faculty/deeptia/index.shtml' },
  'Ruth A. Guthrie': { title: 'Professor', email: 'raguthrie@cpp.edu', office: 'Room 3009', career: 'Former aerospace software test and program-management professional and former associate dean whose work focuses on educational technology, user-interface design, and women in technology careers.', research: ['Educational technology', 'User-interface design', 'Web development', 'Women in technology'], source: 'https://www.cpp.edu/faculty/raguthrie/index.shtml' },
  'Gregory H. Carlton': { title: 'Professor', email: 'ghcarlton@cpp.edu', office: 'Building 164, Room 3006', career: 'Specializes in computer forensics and management information systems, combining research and teaching with active professional computer-forensics practice.', research: ['Computer forensics', 'Management information systems', 'Information security'], source: 'https://www.cpp.edu/faculty/ghcarlton/index.shtml' },
  'Indira R. Guzman': { title: 'Associate Professor', email: 'irguzman@cpp.edu', office: 'Building 164, Room 3013', career: 'Cybersecurity professor and director of the Mitchell C. Hill Center for Digital Innovation with prior IT leadership and network-administration experience in Argentina and Bolivia.', research: ['Cybersecurity education', 'Behavioral cybersecurity', 'Information technology', 'Women in technology'], source: 'https://www.cpp.edu/faculty/irguzman/index.shtml' },
  'Drew Hwang': { title: 'Professor', email: 'dhwang@cpp.edu', office: 'Building 164, Room 1022A', career: 'Information-systems scholar and industry practitioner specializing in web development, e-commerce, secure web development, and hands-on business application education.', research: ['Web development', 'E-commerce applications', 'Secure web development', 'Business information systems'], source: 'https://www.cpp.edu/faculty/dhwang/index.shtml' },
  'Mehrdad Koohikamali': { title: 'Associate Professor', email: 'mkoohikamali@cpp.edu', office: 'Building 164, Room 3011', career: 'Information-systems professor and location-analytics specialist whose industry background spans GIS consulting, programming, management, and data science.', research: ['Location analytics', 'GIS', 'Business analytics', 'Data science'], source: 'https://www.cpp.edu/faculty/mkoohikamali/index.shtml' },
  'Daniel Macias': { title: 'Adjunct Professor', email: 'dgmacias@cpp.edu', office: 'Building 98C, Room 4-010', career: 'Industry practitioner with two decades of telecommunications, defense, space, and utility experience who teaches information security governance, digital forensics, and technology deployment.', research: ['Enterprise program management', 'Information security governance', 'Digital forensics', 'Technology deployment'], source: 'https://www.cpp.edu/faculty/dgmacias/index.shtml' },
  'Devika K. Maini': { title: 'Adjunct Professor', email: 'dkakkar@cpp.edu', office: 'Building 8, Room 40', career: 'Teaches programming and web development across CIS and computer-science courses, including object-oriented programming, client-side programming, and programming for business.', research: ['Programming education', 'Object-oriented programming', 'Client-side web development'], source: 'https://www.cpp.edu/faculty/dkakkar/index.shtml' },
  'Carlos J. Navarrete': { title: 'Professor', email: 'cjnavarrete@cpp.edu', office: 'Building 164, Room 3016', source: 'https://www.cpp.edu/faculty/cjnavarrete/index.shtml' },
  'Faheem Ahmed Shaikh': { title: 'Assistant Professor & MSIS Co-director', email: 'fshaikh@cpp.edu', office: 'Building 164, Room 3021', career: 'Cybersecurity-focused information-systems professor with a decade of IT-industry experience who teaches cloud infrastructure, network security, DevOps, and telecommunications.', research: ['Behavioral cybersecurity', 'Strategic cybersecurity', 'Online privacy', 'Cloud infrastructure'], source: 'https://www.cpp.edu/faculty/fshaikh/index.shtml' },
  'Hui Shi': { title: 'Professor', email: 'huishi@cpp.edu', office: 'Building 164, Room 3019', career: 'Information-systems professor whose research spans data mining, machine learning, social-media analysis, information visualization, semantic web, and computer-supported cooperative work.', research: ['Data mining', 'Machine learning', 'Social-media analysis', 'Information visualization', 'Semantic web'], source: 'https://www.cpp.edu/faculty/huishi/index.shtml' },
  'Yongzhi Wang': { title: 'Assistant Professor', email: 'yongzhiwang@cpp.edu', office: 'Building 164, Room 3008', career: 'Cybersecurity and AI researcher focused on computer-system and software security, AI security, machine learning, and on-device AI.', research: ['Cybersecurity', 'Software and system security', 'AI security', 'Machine learning', 'On-device AI'], source: 'https://www.cpp.edu/faculty/yongzhiwang/index.shtml' },
  'Xuesong (Sonya) Zhang': { title: 'Professor', email: 'xszhang@cpp.edu', office: 'Building 164, Room 3015', career: 'Teaches digital analytics, web development, databases, Java, and business information systems while working at the intersection of digital products, analytics, and entrepreneurship.', research: ['Web and software development', 'Digital analytics', 'Digital product management', 'Internet entrepreneurship', 'Online learning'], source: 'https://www.cpp.edu/faculty/xszhang/index.shtml' },
  'Weijun Zheng': { title: 'Associate Professor', email: 'weijunzheng@cpp.edu', office: 'Building 164, Room 3014', career: 'CISA-certified information-systems professor with industry experience in Fortune 500 companies whose teaching and research focus on cybersecurity, IT investment, business value, and IS strategy.', research: ['Cybersecurity', 'IT investment and business value', 'IS management and strategy', 'Information-systems auditing'], source: 'https://www.cpp.edu/faculty/weijunzheng/index.shtml' },
  // CPP's office-hours page lists additional instructors. Office assignments vary by term.
  'Ahmed Azam': { title: 'Instructor', email: 'aqazam@cpp.edu', source: cisContacts },
  'Fadi Batarseh': { title: 'Instructor', email: 'fbatarseh@cpp.edu', source: cisContacts },
  'Charles Bennett': { title: 'Instructor', email: 'cdbennett@cpp.edu', source: cisContacts },
  'Brandon Brown': { title: 'Instructor', email: 'brbrown@cpp.edu', source: cisContacts },
  'Stefan Bund': { title: 'Instructor', email: 'slbund@cpp.edu', source: cisContacts },
  'Curtis Carpenter': { title: 'Instructor', email: 'cjcarpenter@cpp.edu', source: cisContacts },
  'Cindy Cheng': { title: 'Instructor', email: 'cindycheng@cpp.edu', source: cisContacts },
  'Joshua Chin': { title: 'Instructor', email: 'joshuachin@cpp.edu', source: cisContacts },
  'Dazhi Chong': { title: 'Instructor', email: 'dazhichong@cpp.edu', source: cisContacts },
  'Chris Crudo': { title: 'Instructor', email: 'cpcrudo@cpp.edu', source: cisContacts },
  'David Drivdahl': { title: 'Instructor', email: 'davidd@cpp.edu', source: cisContacts },
  'Santos Galvez': { title: 'Instructor', email: 'santosgalvez@cpp.edu', source: cisContacts },
  'Carol Gonzales': { title: 'Instructor', email: 'carolhg@cpp.edu', source: cisContacts },
  'Jill Miller': { title: 'Instructor', email: 'jtmiller@cpp.edu', source: cisContacts },
  'Jacob Moore': { title: 'Instructor', email: 'jjmoore@cpp.edu', source: cisContacts },
  'Hatim Mouissa': { title: 'Instructor', email: 'hmouissa@cpp.edu', source: cisContacts },
  'Okechukwu Onwuka': { title: 'Instructor', email: 'ononwuka@cpp.edu', source: cisContacts },
  'Marjan Orang': { title: 'Instructor', email: 'morang@cpp.edu', source: cisContacts },
  'Ruben Quinonez': { title: 'Instructor', email: 'requinonez@cpp.edu', source: cisContacts },
  'Manish Shrivastav': { title: 'Instructor', email: 'mrshrivastav@cpp.edu', source: cisContacts },
  'Amanda Xu': { title: 'Instructor', email: 'abxu@cpp.edu', source: cisContacts },
  'Weiwen Yu': { title: 'Instructor', email: 'weiwenyu@cpp.edu', source: cisContacts }
};

export const eceFaculty = {
  'Halima El Naga': { title: 'Professor and Chair', email: 'helnaga@cpp.edu', office: 'Building 9, Room 407', source: eceDirectory },
  'Saeed Monemi': { scheduleName: 'Sean Monemi', title: 'Professor', email: 'ssmonemi@cpp.edu', office: 'Building 9, Room 141', source: eceDirectory },
  'Salomon Oldak': { title: 'Professor', email: 'soldak@cpp.edu', office: 'Building 9, Room 327B', source: eceDirectory },
  'Max Shirazi': {
    title: 'Assistant Professor', email: 'mshirazi@cpp.edu', office: 'Building 9, Room 527',
    education: ['Ph.D., Electrical Engineering — University of Central Florida'],
    career: 'Studies how signal processing can make communication systems more reliable.',
    research: ['Signal processing', 'Communication systems'], source: newFaculty2024
  },
  'Zekeriya Aliyazicioglu': { title: 'Professor', email: 'zaliyazici@cpp.edu', office: 'Building 9, Room 143',
    career: 'Advises the IEEE student club at Cal Poly Pomona.', source: 'https://www.cpp.edu/faculty/zaliyazici/' },
  'Mohamed Aly': { title: 'Professor', email: 'mealy@cpp.edu', office: 'Building 9, Room 131', source: eceDirectory },
  'Bryan Chou': { title: 'Assistant Professor', email: 'bryanchou@cpp.edu', office: 'Building 9, Room 519', source: eceDirectory },
  'Valerio Formicola': { title: 'Assistant Professor', email: 'vformicola@cpp.edu', office: 'Building 9, Room 518', source: eceDirectory },
  'James Kang': { title: 'Professor', email: 'jskang@cpp.edu', office: 'Building 9, Room 321', source: eceDirectory },
  'Hyoung Kim': { title: 'Professor', email: 'hyoungsookim@cpp.edu', office: 'Building 9, Room 324B', source: eceDirectory },
  'Ha Le': { title: 'Professor', email: 'hatle@cpp.edu', office: 'Building 9, Room 417',
    education: ['Ph.D. and M.S., Electrical and Computer Engineering — University of Texas at Austin'],
    career: 'Worked at the Electric Power Research Institute and Virginia Tech before joining CPP.',
    research: ['Power systems', 'Smart grids', 'Renewable energy', 'Energy storage', 'Electric vehicles'],
    source: 'https://www.cpp.edu/faculty/hatle/' },
  'Tim Lin': { title: 'Professor', email: 'hlin@cpp.edu', office: 'Building 9, Room 513',
    education: ['Ph.D., Mathematics — California Institute of Technology', 'M.S., Mathematics — National Taiwan University', 'B.S., Electrical Engineering — National Taiwan University'],
    source: 'https://www.cpp.edu/faculty/hlin/' },
  'Phyllis Nelson': { title: 'Professor', email: 'prnelson@cpp.edu', office: 'Building 9, Room 317', source: eceDirectory },
  'Brita Olson': { title: 'Professor', email: 'bolson@cpp.edu', office: 'Building 9, Room 415', source: eceDirectory },
  'Tamer Omar': { title: 'Associate Professor', email: 'tromar@cpp.edu', office: 'Building 9, Room 416',
    education: ['Ph.D., Electrical Engineering — Iowa State University'],
    career: 'Studies computing and networking with a focus on wireless networks and security for connected devices.',
    research: ['Networking', 'Cybersecurity', 'Internet of Things', 'Wireless networks'], source: 'https://www.cpp.edu/faculty/tromar/' },
  'Beverly Quon': { title: 'Assistant Professor', email: 'baquon@cpp.edu', office: 'Building 9, Room 408',
    education: ['Ph.D. and M.S., Computer Engineering — UC Irvine', 'B.S., Computer Engineering — CSU San Bernardino'],
    career: 'Studies how AI systems learn from multiple kinds of data and adapt to changing patterns.',
    research: ['Data-centric AI', 'Recommender systems', 'Multimodal learning'], source: newFaculty2024 },
  'Anas Salah Eddin': { title: 'Professor, Associate Chair', email: 'asalaheddin@cpp.edu', office: 'Building 9, Room 515', source: eceDirectory },
  'Sedat Ozer': { title: 'Assistant Professor', email: 'sozer@cpp.edu', office: 'Building 9, Room 520',
    education: ['Ph.D. — Rutgers University', 'M.Sc. — University of Massachusetts Dartmouth'],
    career: 'Develops computer vision and remote sensing methods for unmanned aircraft.',
    research: ['Computer vision', 'Object tracking', 'Deep learning', 'Infrared imaging'], source: newFaculty2024 },
  'Yifan Wu': { title: 'Assistant Professor', email: 'yifanwu@cpp.edu', office: 'Building 9, Room 406', source: eceDirectory },
  'Meng-Lai Yin': { title: 'Professor', email: 'myin@cpp.edu', office: 'Building 9, Room 308', source: eceDirectory },
  'Zhen Yu': { title: 'Professor, Graduate Program Coordinator', email: 'zhenyu@cpp.edu', office: 'Building 9, Room 410', source: eceDirectory }
};

// Maini has separate CS and CIS directory entries with different titles and offices.
export const professorProfiles = { ...ibmFaculty, ...meFaculty, ...cheFaculty, ...csFaculty, ...cisFaculty, ...eceFaculty };
