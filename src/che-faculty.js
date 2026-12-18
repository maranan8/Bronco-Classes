export const cheDirectorySource = 'https://www.cpp.edu/engineering/cme/about-us/faculty.shtml';
const researchProfile = (page) => `https://www.cpp.edu/engineering/research/191217-coe-booklet.pdf#page=${page}`;
const symposium = 'https://www.cpp.edu/engineering/activities/docs/web-cme2025sessions.pdf.pdf';
const fearlessFaculty = 'https://www.cpp.edu/fearless-campus/fearless-faculty/index.shtml';

// Current titles and contact details come from the joint Chemical & Materials
// Engineering directory. Each background links to the supporting CPP source.
export const cheFaculty = {
  'Winny Dong': {
    title: 'Professor', email: 'winnydong@cpp.edu', office: 'Building 9, Room 260A',
    education: ['Ph.D. — UCLA'],
    career: 'Studies porous materials called aerogels and develops materials for batteries, carbon capture, and drug delivery.',
    research: ['Aerogels', 'Energy storage', 'Biocomposites', 'Carbon capture'], source: researchProfile(73)
  },
  'Keith M. Forward': {
    title: 'Professor', email: 'kmforward@cpp.edu',
    education: ['Ph.D. — Case Western Reserve University'],
    career: 'Studies how electric charges affect particles and polymers, including how electric fields can draw polymers into fine fibers.',
    research: ['Electrostatics', 'Electrospinning', 'Pharmaceutical manufacturing'], source: researchProfile(78)
  },
  'Alan Fuchs': {
    title: 'Professor', email: 'afuchs@cpp.edu', office: 'Building 17, Room 2106',
    career: 'Led a CPP initiative to develop medical ventilators while serving as associate dean for research and faculty advancement.',
    source: 'https://www.cpp.edu/engineering/news/2020/2020-coronavirus-adapt.shtml'
  },
  'Laila J. Jallo': {
    title: 'Chair and Professor', email: 'ljjallo@cpp.edu', office: 'Building 17, Room 2110',
    education: ['Ph.D. — New Jersey Institute of Technology'],
    career: 'Studies how particle surfaces affect mixing, coating, and the forces that make particles stick together.',
    research: ['Particle engineering', 'Surface coatings', 'Polymer rheology'], source: researchProfile(83)
  },
  'Jia Li': {
    title: 'Associate Professor', email: 'jiali@cpp.edu', office: 'Building 17, Room 2108',
    education: ['Ph.D. — Wayne State University'],
    career: 'Models chemical processes at multiple scales and studies how to design and control industrial operations to reduce energy use.',
    research: ['Process design', 'Process control', 'Energy efficiency'], source: researchProfile(96)
  },
  'Mingheng Li': {
    title: 'Professor', email: 'minghengli@cpp.edu', office: 'Building 17, Room 2102',
    education: ['Ph.D. — UCLA'],
    career: 'Applies systems engineering to fuel cells, battery monitoring, water treatment, and the manufacture of thin films.',
    research: ['Process control', 'Energy storage', 'Desalination', 'Coatings'], source: researchProfile(97)
  },
  'Jonathan Puthoff': {
    title: 'Associate Professor', email: 'jbputhoff@cpp.edu', office: 'Building 17, Room 2114',
    education: ['Ph.D. — University of Wisconsin–Madison'],
    career: 'Studies how materials deform, adhere, and slide against each other. His work includes adhesive systems inspired by nature.',
    research: ['Adhesion', 'Tribology', 'Alloy design', 'Bioinspired materials'], source: researchProfile(117)
  },
  'Vilupanur Ravi': {
    title: 'Professor', email: 'vravi@cpp.edu', office: 'Building 17, Room 2104',
    education: ['Ph.D. — Ohio State University'],
    career: 'Develops protective coatings for high temperatures and studies corrosion in biomedical alloys.',
    research: ['Corrosion', 'Coatings', 'Metallurgy', 'Ceramic composites'], source: researchProfile(118)
  },
  'Huseyin Ucar': {
    title: 'Associate Professor', email: 'hucar@cpp.edu', office: 'Building 17, Room 2112',
    education: ['Ph.D. — Carnegie Mellon University'],
    career: 'Investigates magnetic nanoparticles for cooling systems and for heating tumor tissue during cancer treatment.',
    research: ['Magnetic materials', 'Nanoparticles', 'Magnetic cooling'], source: researchProfile(133)
  },
  'Marta Amirsadeghi': {
    title: 'Lecturer', email: 'mamirsadeghi@cpp.edu', office: 'Building 98, Room C3-14',
    education: ['Ph.D.'],
    career: 'Contributed to CPP student projects on biodiesel production, powder processing, and 3D models of industrial equipment.',
    source: symposium
  },
  'Thanga Dasamoni': {
    title: 'Lecturer', email: 'tndasamoni@cpp.edu', education: ['M.S.'],
    career: 'Teaches process automation and its laboratory. CPP lists Dasamoni in its Fearless Faculty program for supportive classroom practices.',
    source: fearlessFaculty
  },
  'Michael Donahue': {
    title: 'Lecturer', email: 'mbdonahue@cpp.edu', education: ['M.S.'],
    career: 'Teaches material and energy balances, chemical safety, and the second course in chemical process design.',
    source: cheDirectorySource
  },
  'Kumar Jata': {
    title: 'Lecturer', email: 'kvjata@cpp.edu', education: ['Ph.D.'],
    career: 'Lecturer in Chemical and Materials Engineering. CPP lists Jata in its Fearless Faculty program, which promotes trust and participation in the classroom.',
    source: fearlessFaculty
  },
  'Christianto Wibowo': {
    title: 'Instructor',
    career: 'Contributed to CPP student projects on fluidized beds for powder processing and the design of an ibuprofen manufacturing plant.',
    source: symposium
  }
};
