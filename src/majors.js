import { departmentDefinitions } from './data.js';

// A department supplies one course pool. Its majors only supply navigation and
// profile choices. Departments without a split use their own name and code.
const sharedMajors = {
  IBM: [
    { id: 'MM', name: 'Marketing Management', description: 'Brand management, consumer behavior, sales, and digital marketing' }
  ],
  ECE: [
    { id: 'EE', name: 'Electrical Engineering', description: 'Circuits, electronics, power systems, and signals' },
    { id: 'CpE', name: 'Computer Engineering', description: 'Digital hardware, embedded systems, and computer architecture' }
  ]
};

export const majors = Object.values(departmentDefinitions).flatMap(department => {
  const { id, name, description } = department;
  return (sharedMajors[id] || [{ id, name, description }]).map(major => ({ ...major, department }));
});

export function findMajor(value) {
  const key = value?.trim().toLowerCase();
  return majors.find(major => major.id.toLowerCase() === key || major.name.toLowerCase() === key);
}

export function catalogSelection(params) {
  const major = findMajor(params.get('major'));
  const id = params.get('department');
  const department = major?.department || (Object.hasOwn(departmentDefinitions, id) ? departmentDefinitions[id] : null);
  return { major, department };
}

// Catalog year is the starting year of an academic catalog, independent of
// graduation and schedule dates. A blank value means the student hasn't chosen.
export function profileFields(data) {
  const selected = data.get('major');
  const major = selected === 'other' ? data.get('otherMajor')?.trim() : findMajor(selected)?.name;
  return {
    display_name: data.get('displayName').trim(),
    major: major || null,
    class_year: Number(data.get('classYear')) || null,
    ...(data.has('catalogYear') ? { catalog_year: Number(data.get('catalogYear')) || null } : {})
  };
}
