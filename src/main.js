import './styles.css';
import { courses, areas } from './data.js';
import { scheduleData } from './schedule-data.js';
import { professorRatings } from './ratings-data.js';
import { gpaData, gpaSourceUrl } from './gpa-data.js';
import { rankCourses } from './course-search.js';
import { redditSearchUrl } from './reddit-search.js';

const icons = {
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8 8 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"></path></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"></path></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V5H6.5A2.5 2.5 0 0 0 4 7.5v12Z"></path><path d="M4 7.5v12M8 7h8"></path></svg>',
  filter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"></path></svg>',
  external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z"></path></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"></path></svg>',
  collapse: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v5H3M16 3v5h5M8 21v-5H3M16 21v-5h5"></path></svg>',
  reddit: '<svg class="action-logo reddit-logo" viewBox="0 0 24 24" aria-hidden="true"><circle class="reddit-face" cx="12" cy="13" r="7.5"></circle><circle class="reddit-eye" cx="9.25" cy="12.5" r="1"></circle><circle class="reddit-eye" cx="14.75" cy="12.5" r="1"></circle><path d="M9 16c1.7 1.1 4.3 1.1 6 0M12.5 5.5l1-3 3.25.75"></path><circle cx="18" cy="3.5" r="1.5"></circle><path d="M5.3 10.2a2.2 2.2 0 1 0-1.1 4.1M18.7 10.2a2.2 2.2 0 1 1 1.1 4.1"></path></svg>',
  bronco: '<svg class="action-logo bronco-logo" viewBox="0 0 32 24" aria-hidden="true"><path class="bronco-shield" d="M3 3.5 16 1l13 2.5v8.7c0 5.1-5.2 8.6-13 10.8C8.2 20.8 3 17.3 3 12.2Z"></path><text x="16" y="15.2" text-anchor="middle">CPP</text></svg>'
};

let state = {
  query: '',
  area: 'All areas',
  level: 'All levels',
  term: 'All terms',
  favoritesOnly: false,
  favorites: new Set(JSON.parse(localStorage.getItem('bronco-favorites') || '[]')),
  selected: null,
  fullScreen: false
};

const app = document.querySelector('#app');

function logo() {
  return `<a class="brand" href="#" aria-label="Bronco Classes home">
    <span class="brand-mark"><span>B</span></span>
    <span>Bronco Classes</span>
  </a>`;
}

function layout() {
  app.innerHTML = `
    <header class="site-header">
      ${logo()}
      <nav class="header-actions" aria-label="Primary navigation">
        <button class="nav-link favorites-link" type="button">${icons.heart}<span>Saved</span><b class="saved-count">${state.favorites.size}</b></button>
        <a class="nav-link" href="https://schedule.cpp.edu/" target="_blank" rel="noreferrer"><span>CPP Schedule</span>${icons.external}</a>
        <button class="icon-button theme-toggle" type="button" aria-label="Toggle color theme">${document.documentElement.dataset.theme === 'dark' ? icons.sun : icons.moon}</button>
      </nav>
    </header>
    <main>
      <section class="hero">
        <div class="hero-grid" aria-hidden="true"></div>
        <div class="hero-content">
          <div class="eyebrow"><span></span> Built for Broncos</div>
          <h1>Find your next<br/><em>great class.</em></h1>
          <p>Search Cal Poly Pomona courses without fighting the catalog.</p>
          <div class="search-shell">
            <span class="search-icon">${icons.search}</span>
            <input id="hero-search" autocomplete="off" placeholder="Try “machine learning” or “CS 2400”" aria-label="Search courses" />
            <kbd>⌘ K</kbd>
            <div class="suggestions" hidden></div>
          </div>
          <div class="quick-links">
            <span>Popular:</span>
            <button data-query="data structures">Data structures</button>
            <button data-query="artificial intelligence">AI</button>
            <button data-query="web">Web development</button>
          </div>
        </div>
        <div class="hero-badge" aria-hidden="true"><span class="badge-top">CAL POLY</span><strong>CPP</strong><span>POMONA</span></div>
      </section>

      <section class="catalog" id="catalog">
        <div class="catalog-heading">
          <div>
            <p class="section-kicker">Explore the catalog</p>
            <h2>Computer Science</h2>
          </div>
          <p class="catalog-intro">Browse the first department in Bronco Classes. More majors are on the way.</p>
        </div>
        <div class="toolbar">
          <div class="filter-group" aria-label="Course filters">
            <label>Area<select id="area-filter">${areas.map(a => `<option>${a}</option>`).join('')}</select></label>
            <label>Level<select id="level-filter"><option>All levels</option><option value="1000">1000 level</option><option value="2000">2000 level</option><option value="3000">3000 level</option><option value="4000">4000 level</option></select></label>
            <label>Term<select id="term-filter"><option>All terms</option><option>Fall</option><option>Spring</option><option>Summer</option></select></label>
          </div>
          <div class="result-count"></div>
        </div>
        <div class="active-search" hidden></div>
        <div class="course-grid"></div>
        <div class="empty-state" hidden>
          <div>${icons.search}</div><h3>No classes found</h3><p>Try a different keyword or clear your filters.</p><button class="primary-button clear-filters">Clear filters</button>
        </div>
      </section>
      <section class="coming-soon">
        <span class="big-cp">CPP</span>
        <div><p class="section-kicker">Growing with you</p><h2>More of Cal Poly Pomona,<br/>one department at a time.</h2><p>Computer Science is just the start. Engineering, business, science, and more are coming next.</p></div>
        <button class="outline-button request-major">Request a major ${icons.arrow}</button>
      </section>
    </main>
    <footer><div>${logo()}<p>An unofficial, student-made course explorer for Cal Poly Pomona.</p></div><div class="footer-meta"><span>Made with care in Pomona, CA</span><span>Course information may change. Always verify with the official catalog.</span></div></footer>
    <div class="modal-backdrop" hidden><article class="course-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"></article></div>
    <div class="toast" role="status" aria-live="polite"></div>
  `;
  bindEvents();
  renderCourses();
}

function filteredCourses() {
  const filtered = courses.filter(course =>
    (state.area === 'All areas' || course.area === state.area) &&
      (state.level === 'All levels' || course.level === state.level) &&
      (state.term === 'All terms' || course.terms.includes(state.term)) &&
      (!state.favoritesOnly || state.favorites.has(course.code))
  );
  return rankCourses(filtered, state.query, course =>
    (scheduleData.courses[course.code] || []).map((section) => section.instructor).join(' ')
  );
}

function courseCard(course) {
  const saved = state.favorites.has(course.code);
  const instructorCount = uniqueInstructors(course.code).length;
  const gradeRecord = gpaData.courses[course.code];
  return `<article class="course-card" data-code="${course.code}" tabindex="0">
    <div class="card-top"><div class="course-identifiers"><span class="course-code">${course.code}</span><span class="gpa-badge ${gradeRecord ? '' : 'unavailable'}" title="${gradeRecord ? `Historical average across ${gradeRecord.records.toLocaleString()} grade records` : 'No historical grade record is available for this course'}">${gradeRecord ? `<strong>${gradeRecord.average.toFixed(2)}</strong> avg GPA` : 'GPA unavailable'}</span></div><button class="save-button ${saved ? 'saved' : ''}" type="button" data-save="${course.code}" aria-label="${saved ? 'Remove from' : 'Add to'} saved courses">${icons.heart}</button></div>
    <h3>${course.title}</h3>
    <p>${course.description}</p>
    <div class="card-bottom"><div><span>${course.units} units</span><span>${course.area}</span>${instructorCount ? `<span>${instructorCount} ${instructorCount === 1 ? 'professor' : 'professors'}</span>` : ''}</div><button class="round-arrow" aria-label="View ${course.code}">${icons.arrow}</button></div>
  </article>`;
}

function gpaDetail(course) {
  const record = gpaData.courses[course.code];
  if (!record) {
    return `<div class="detail-block gpa-detail"><span>Historical average GPA</span><strong>Not available for this course</strong></div>`;
  }
  const legacyNote = record.sourceCourse ? ` · listed as ${record.sourceCourse}` : '';
  return `<div class="detail-block gpa-detail">
    <span>Historical average GPA</span>
    <strong><a href="${gpaSourceUrl(course.code)}" target="_blank" rel="noreferrer">${record.average.toFixed(2)} / 4.00 ${icons.external}</a><small>${record.records.toLocaleString()} student grade records${legacyNote}</small></strong>
  </div>`;
}

function normalizeName(name) {
  return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();
}

function ratingFor(name) {
  const normalized = normalizeName(name);
  const match = Object.entries(professorRatings).find(([ratedName]) => normalizeName(ratedName) === normalized);
  return match?.[1];
}

function uniqueInstructors(code) {
  return [...new Set((scheduleData.courses[code] || []).map((section) => section.instructor))];
}

function professorSection(course) {
  const sections = scheduleData.courses[course.code] || [];
  const grouped = sections.reduce((result, section) => {
    result[section.instructor] ||= [];
    result[section.instructor].push(section);
    return result;
  }, {});
  const professorCards = Object.entries(grouped).map(([name, taughtSections]) => {
    const rating = ratingFor(name);
    return `<article class="professor-card">
      <div class="professor-avatar">${name === 'Staff' ? '?' : name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div>
      <div class="professor-info">
        <div class="professor-heading"><h4>${name}</h4>${rating ? `<a class="rating-badge" href="${rating.url}" target="_blank" rel="noreferrer" aria-label="View ${name} on Rate My Professors">${icons.star}<strong>${rating.rating.toFixed(1)}</strong><span>/ 5</span></a>` : '<span class="rating-missing">No rating matched</span>'}</div>
        ${rating ? `<p class="rating-detail">${rating.count} student ratings · ${rating.wouldTakeAgain}% would take again · ${rating.difficulty.toFixed(1)} difficulty</p>` : '<p class="rating-detail">Schedule listing found, but no verified Rate My Professors profile was matched.</p>'}
        <div class="section-list">${taughtSections.map((section) => `<div><b>Section ${section.section}</b><span>${section.time || 'Time TBA'}</span><span>${section.mode.replace('Lecture, ', '') || 'Mode TBA'}</span></div>`).join('')}</div>
      </div>
    </article>`;
  }).join('');
  return `<section class="professors-section">
    <div class="professors-title"><div><span>Current instructors</span><h3>Who's teaching ${course.code}?</h3></div><a href="${scheduleData.metadata.source}" target="_blank" rel="noreferrer">${scheduleData.metadata.term} schedule ${icons.external}</a></div>
    ${professorCards || `<div class="no-professors"><p>No sections for ${course.code} are currently listed in the ${scheduleData.metadata.term} public schedule.</p><a href="${scheduleData.metadata.source}" target="_blank" rel="noreferrer">Check CPP schedule ${icons.external}</a></div>`}
    <p class="ratings-disclaimer">Instructor assignments come from CPP's public schedule, which updates nightly. Ratings are third-party student opinions from Rate My Professors and may not reflect your experience.</p>
  </section>`;
}

function renderCourses() {
  const results = filteredCourses();
  const grid = document.querySelector('.course-grid');
  grid.innerHTML = results.map(courseCard).join('');
  document.querySelector('.result-count').textContent = `${results.length} ${results.length === 1 ? 'course' : 'courses'}`;
  document.querySelector('.empty-state').hidden = results.length !== 0;
  document.querySelector('.saved-count').textContent = state.favorites.size;
  document.querySelector('.favorites-link').classList.toggle('active', state.favoritesOnly);
  const active = document.querySelector('.active-search');
  active.hidden = !state.query;
  active.innerHTML = state.query ? `Showing results for <strong>“${escapeHtml(state.query)}”</strong><button aria-label="Clear search">${icons.close}</button>` : '';
}

function showSuggestions(value) {
  const box = document.querySelector('.suggestions');
  if (!value.trim()) { box.hidden = true; return; }
  const found = rankCourses(courses, value).slice(0, 5);
  if (!found.length) { box.hidden = true; return; }
  box.innerHTML = found.map(c => `<button data-course="${c.code}"><span><b>${c.code}</b>${c.title}</span><small>${c.units} units</small></button>`).join('');
  box.hidden = false;
}

function openCourse(code) {
  const course = courses.find(c => c.code === code);
  if (!course) return;
  state.selected = course;
  const saved = state.favorites.has(code);
  const redditUrl = redditSearchUrl(course.code, uniqueInstructors(course.code));
  const modal = document.querySelector('.course-modal');
  modal.innerHTML = `
    <div class="modal-controls">
      <button class="modal-fullscreen icon-button" type="button" aria-label="Open ${course.code} in full screen" aria-pressed="${state.fullScreen}">${state.fullScreen ? icons.collapse : icons.expand}</button>
      <button class="modal-close icon-button" type="button" aria-label="Close course details">${icons.close}</button>
    </div>
    <div class="modal-code">${course.code}</div>
    <h2 id="modal-title">${course.title}</h2>
    <div class="modal-pills"><span>${course.units} units</span><span>${course.area}</span><span>${course.level} level</span></div>
    <p class="modal-description">${course.description}</p>
    <div class="detail-block"><span>Typically offered</span><strong>${course.terms.join(' · ')}</strong></div>
    ${gpaDetail(course)}
    <div class="detail-block"><span>Prerequisites</span><strong>${course.prerequisite}</strong></div>
    <div class="topic-list">${course.tags.map(t => `<span>${t}</span>`).join('')}</div>
    ${professorSection(course)}
    <div class="modal-actions"><button class="modal-action modal-save ${saved ? 'is-saved' : ''}" data-save="${course.code}">${icons.heart}<span>${saved ? 'Saved to my classes' : 'Save this class'}</span></button><a class="modal-action reddit-search-button" href="${redditUrl}" target="_blank" rel="noopener noreferrer" aria-label="Search r/CalPolyPomona for ${course.code}">${icons.reddit}<span>Search Reddit</span></a><a class="modal-action schedule-button" href="https://schedule.cpp.edu/" target="_blank" rel="noreferrer">${icons.bronco}<span>Check live schedule</span></a></div>
    <p class="data-note">GPA is a historical course average from <a href="${gpaData.metadata.source}" target="_blank" rel="noreferrer">${gpaData.metadata.sourceName}</a>, which describes its data as official CPP records released under California public-records law. It is not a prediction or a CPP endorsement. Snapshot checked ${gpaData.metadata.accessed}. Planning preview — confirm prerequisites and availability in the official CPP catalog.</p>`;
  document.querySelector('.modal-backdrop').hidden = false;
  document.querySelector('.modal-backdrop').classList.toggle('is-fullscreen', state.fullScreen);
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}

function toggleFullScreen() {
  const modal = document.querySelector('.course-modal');
  const button = modal.querySelector('.modal-fullscreen');
  if (!button || !state.selected) return;
  state.fullScreen = !state.fullScreen;
  document.querySelector('.modal-backdrop').classList.toggle('is-fullscreen', state.fullScreen);
  button.innerHTML = state.fullScreen ? icons.collapse : icons.expand;
  button.setAttribute('aria-pressed', String(state.fullScreen));
  button.setAttribute('aria-label', `${state.fullScreen ? 'Exit full screen for' : 'Open'} ${state.selected.code}${state.fullScreen ? '' : ' in full screen'}`);
}

function closeModal() {
  const backdrop = document.querySelector('.modal-backdrop');
  backdrop.hidden = true;
  backdrop.classList.remove('is-fullscreen');
  document.body.classList.remove('modal-open');
  state.selected = null;
  state.fullScreen = false;
}

function toggleSave(code) {
  state.favorites.has(code) ? state.favorites.delete(code) : state.favorites.add(code);
  localStorage.setItem('bronco-favorites', JSON.stringify([...state.favorites]));
  showToast(state.favorites.has(code) ? `${code} saved to your classes` : `${code} removed from saved`);
  renderCourses();
  if (state.selected?.code === code) openCourse(code);
}

function showToast(message) {
  const toast = document.querySelector('.toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function runSearch(value) {
  state.query = value.trim();
  document.querySelector('#hero-search').value = value;
  document.querySelector('.suggestions').hidden = true;
  renderCourses();
  document.querySelector('#catalog').scrollIntoView({ behavior: 'smooth' });
}

function clearFilters() {
  state = { ...state, query: '', area: 'All areas', level: 'All levels', term: 'All terms', favoritesOnly: false };
  document.querySelector('#hero-search').value = '';
  document.querySelector('#area-filter').value = 'All areas';
  document.querySelector('#level-filter').value = 'All levels';
  document.querySelector('#term-filter').value = 'All terms';
  renderCourses();
}

function bindEvents() {
  const input = document.querySelector('#hero-search');
  input.addEventListener('input', e => showSuggestions(e.target.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') runSearch(e.target.value); if (e.key === 'Escape') document.querySelector('.suggestions').hidden = true; });
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input.focus(); }
    if (e.key === 'Escape' && !document.querySelector('.modal-backdrop').hidden) closeModal();
  });
  document.querySelectorAll('.quick-links button').forEach(button => button.addEventListener('click', () => runSearch(button.dataset.query)));
  document.querySelector('#area-filter').addEventListener('change', e => { state.area = e.target.value; renderCourses(); });
  document.querySelector('#level-filter').addEventListener('change', e => { state.level = e.target.value; renderCourses(); });
  document.querySelector('#term-filter').addEventListener('change', e => { state.term = e.target.value; renderCourses(); });
  document.querySelector('.favorites-link').addEventListener('click', () => { state.favoritesOnly = !state.favoritesOnly; renderCourses(); document.querySelector('#catalog').scrollIntoView({ behavior: 'smooth' }); });
  document.querySelector('.theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('bronco-theme', next);
    document.querySelector('.theme-toggle').innerHTML = next === 'dark' ? icons.sun : icons.moon;
  });
  document.querySelector('.modal-backdrop').addEventListener('click', e => { if (e.target.classList.contains('modal-backdrop')) closeModal(); });
  document.querySelector('.course-grid').addEventListener('keydown', e => {
    const card = e.target.closest('.course-card');
    if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openCourse(card.dataset.code); }
  });
  document.querySelector('.clear-filters').addEventListener('click', clearFilters);
  document.querySelector('.request-major').addEventListener('click', () => showToast('Major requests are opening soon!'));
  document.addEventListener('click', e => {
    const searchClear = e.target.closest('.active-search button');
    if (searchClear) { state.query = ''; input.value = ''; renderCourses(); return; }
    const save = e.target.closest('[data-save]');
    if (save) { e.stopPropagation(); toggleSave(save.dataset.save); return; }
    const suggestion = e.target.closest('[data-course]');
    if (suggestion) { openCourse(suggestion.dataset.course); document.querySelector('.suggestions').hidden = true; return; }
    const card = e.target.closest('.course-card');
    if (card) openCourse(card.dataset.code);
    if (e.target.closest('.modal-fullscreen')) toggleFullScreen();
    if (e.target.closest('.modal-close')) closeModal();
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

const preferredTheme = localStorage.getItem('bronco-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.dataset.theme = preferredTheme;
layout();
const linkedCourse = new URLSearchParams(location.search).get('course');
if (linkedCourse) openCourse(linkedCourse.toUpperCase());
