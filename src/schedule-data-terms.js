import { scheduleData as fall2026 } from './schedule-data.js';
import { scheduleData as spring2027 } from './schedule-data-spring-2027.js';
import { scheduleData as summer2026 } from './schedule-data-summer-2026.js';

export const scheduleDataByTerm = {
  [fall2026.metadata.termId]: fall2026,
  [spring2027.metadata.termId]: spring2027,
  [summer2026.metadata.termId]: summer2026
};

export const scheduleTermOptions = Object.values(scheduleDataByTerm)
  .sort((left, right) => Number(right.metadata.termId) - Number(left.metadata.termId))
  .map(({ metadata }) => ({ id: metadata.termId, label: metadata.term }));

export const defaultScheduleTermId = scheduleTermOptions[0].id;
