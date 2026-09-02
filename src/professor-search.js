function searchableText(professor) {
  return [
    professor.name,
    professor.title,
    professor.career,
    ...(professor.research || []),
    ...(professor.education || []),
    ...(professor.courses || [])
  ].join(' ').toLowerCase();
}

export function filterProfessors(professors, query) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return professors;

  return professors
    .map((professor) => {
      const text = searchableText(professor);
      if (!words.every((word) => text.includes(word))) return null;
      const name = professor.name.toLowerCase();
      const score = name === query.toLowerCase().trim() ? 100 : words.reduce((total, word) => total + (name.includes(word) ? 10 : 1), 0);
      return { professor, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.professor.name.localeCompare(b.professor.name))
    .map(({ professor }) => professor);
}
