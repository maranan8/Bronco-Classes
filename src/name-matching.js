export function normalizeName(name = '') {
  return String(name)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Rate My Professors and CPP records do not always agree about middle names.
// Keep the full-name key preferred, then compare only the first and last token.
export function firstLastName(name = '') {
  const parts = normalizeName(name).split(' ').filter(Boolean);
  return parts.length >= 2 ? `${parts[0]} ${parts.at(-1)}` : parts.join(' ');
}

export function namesMatch(left, right) {
  const normalizedLeft = normalizeName(left);
  const normalizedRight = normalizeName(right);
  return normalizedLeft === normalizedRight || firstLastName(normalizedLeft) === firstLastName(normalizedRight);
}
