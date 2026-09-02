export const gpaData = {
  metadata: {
    source: 'https://myclassgrades.com/school/cpp/subject/cs',
    sourceName: 'MyClassGrades',
    accessed: '2026-08-31',
    note: 'MyClassGrades describes these as historical CPP grade records released under the California Public Records Act and aggregated by course. MyClassGrades is independent of Cal Poly Pomona.'
  },
  courses: {
    'CS 1300': { average: 3.19, records: 2357 },
    'CS 1400': { average: 3.31, records: 2305 },
    'CS 2250': { average: 3.60, records: 207 },
    'CS 2400': { average: 3.36, records: 2052 },
    'CS 2410': { average: 3.61, records: 330 },
    'CS 2450': { average: 3.49, records: 846 },
    'CS 2520': { average: 3.69, records: 661 },
    'CS 2560': { average: 3.05, records: 533 },
    'CS 2600': { average: 3.02, records: 2014 },
    'CS 2640': { average: 3.38, records: 1903 },
    'CS 3010': { average: 3.28, records: 1901 },
    'CS 3110': { average: 3.15, records: 2267 },
    'CS 3310': { average: 3.31, records: 2125 },
    'CS 3560': { average: 3.54, records: 1768 },
    'CS 3650': { average: 3.27, records: 2054 },
    'CS 3700': { average: 3.56, records: 267 },
    'CS 3750W': { average: 3.53, records: 3742, sourceCourse: 'CS 3750' },
    'CS 3800': { average: 3.35, records: 1178 },
    'CS 4080': { average: 3.47, records: 1935 },
    'CS 4190': null,
    'CS 4200': { average: 3.50, records: 1114 },
    'CS 4210': { average: 3.69, records: 635 },
    'CS 4250': { average: 3.61, records: 257 },
    'CS 4310': { average: 3.45, records: 1901 },
    'CS 4350': { average: 3.31, records: 914 },
    'CS 4450': { average: 3.40, records: 254 },
    'CS 4600': { average: 3.45, records: 708 },
    'CS 4650': { average: 3.78, records: 1117 },
    'CS 4700': { average: 3.73, records: 831 },
    'CS 4750': { average: 3.87, records: 1002 },
    'CS 4800': { average: 3.76, records: 1962 }
  }
};

export function gpaSourceUrl(code) {
  const record = gpaData.courses[code];
  if (!record) return gpaData.metadata.source;
  const sourceCode = record.sourceCourse || code;
  return `https://myclassgrades.com/school/cpp/course/${sourceCode.replace(' ', '-')}`;
}
