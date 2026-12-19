import './styles.css';
import { inject } from '@vercel/analytics';
import { departmentDefinitions } from './data.js';
import { majors, findMajor, catalogSelection, profileFields } from './majors.js';
import { sectionInstructors } from './department-courses.js';

// Initialize Vercel Analytics
inject();
import { defaultScheduleTermId } from './schedule-data-terms.js';
import { gpaData, gpaSourceUrl } from './gpa-data.js';
import { buildCourseIndex, rankCourses, spaceCourseCodes } from './course-search.js';
import { redditSearchUrl } from './reddit-search.js';
import { filterProfessors, professorsForSchedule, ratingFor } from './professor-search.js';
import { namesMatch } from './name-matching.js';
import {
  authConfigured,
  currentSession,
  importSavedCourses,
  loadUserData,
  saveProfile,
  setCourseSaved,
  signIn,
  signInWithGoogle,
  signOut,
  signUp,
  submitBugReport,
  submitMajorRequest,
  watchAuth
} from './auth.js';

const icons = {
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8 8 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"></path></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"></path></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V5H6.5A2.5 2.5 0 0 0 4 7.5v12Z"></path><path d="M4 7.5v12M8 7h8"></path></svg>',
  people: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"></circle><path d="M3.5 19v-1.5A4.5 4.5 0 0 1 8 13h2a4.5 4.5 0 0 1 4.5 4.5V19M16 4.5a3 3 0 0 1 0 6M17 13a4 4 0 0 1 3.5 4v2"></path></svg>',
  filter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"></path></svg>',
  external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z"></path></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"></path></svg>',
  collapse: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v5H3M16 3v5h5M8 21v-5H3M16 21v-5h5"></path></svg>',
  reddit: '<svg class="action-logo reddit-logo" viewBox="0 0 24 24" aria-hidden="true"><circle class="reddit-face" cx="12" cy="13" r="7.5"></circle><circle class="reddit-eye" cx="9.25" cy="12.5" r="1"></circle><circle class="reddit-eye" cx="14.75" cy="12.5" r="1"></circle><path d="M9 16c1.7 1.1 4.3 1.1 6 0M12.5 5.5l1-3 3.25.75"></path><circle cx="18" cy="3.5" r="1.5"></circle><path d="M5.3 10.2a2.2 2.2 0 1 0-1.1 4.1M18.7 10.2a2.2 2.2 0 1 1 1.1 4.1"></path></svg>',
  bronco: '<svg class="action-logo bronco-logo" viewBox="0 0 32 24" aria-hidden="true"><path class="bronco-shield" d="M3 3.5 16 1l13 2.5v8.7c0 5.1-5.2 8.6-13 10.8C8.2 20.8 3 17.3 3 12.2Z"></path><text x="16" y="15.2" text-anchor="middle">CPP</text></svg>',
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>'
};

const requestedParams = new URLSearchParams(location.search);
const selection = catalogSelection(requestedParams);
const courseSelection = selection.major || selection.department || departmentDefinitions.CS;
const routePath = location.pathname.replace(/\/+$/, '') || '/';
const isProfessorPage = routePath === '/professors';
const isHome = routePath === '/';
const courseIndex = buildCourseIndex(departmentDefinitions, defaultScheduleTermId);
const allCourses = [...courseIndex.values()];

let state = {
  query: '',
  catalogView: isProfessorPage || requestedParams.get('view') === 'professors' ? 'professors' : 'courses',
  departmentId: selection.department?.id || 'CS',
  area: 'All areas',
  level: 'All levels',
  scheduleTermId: defaultScheduleTermId,
  favoritesOnly: false,
  professorQuery: '',
  courseDepartmentOpen: routePath === '/courses' || Boolean(selection.department),
  professorDepartmentOpen: isProfessorPage && Boolean(selection.department),
  favorites: new Set(JSON.parse(localStorage.getItem('bronco-favorites') || '[]')),
  user: null,
  profile: null,
  completedCourses: [],
  authReady: !authConfigured,
  selected: null,
  selectedType: null,
  fullScreen: false
};

let scheduleData = departmentDefinitions[state.departmentId].scheduleDataByTerm[state.scheduleTermId] || Object.values(departmentDefinitions[state.departmentId].scheduleDataByTerm)[0];

function department() { return departmentDefinitions[state.departmentId]; }
function activeCourses() { return department().coursesByTerm?.[state.scheduleTermId] || department().courses; }
function activeAreas() { return department().areas; }
function scheduleTermOptions() { return Object.values(department().scheduleDataByTerm).sort((left, right) => Number(right.metadata.termId) - Number(left.metadata.termId)).map(({ metadata }) => ({ id: metadata.termId, label: metadata.term })); }

function termOptionsHtml() {
  return scheduleTermOptions().map(({ id, label }) =>
    `<option value="${id}" ${id === state.scheduleTermId ? 'selected' : ''}>${label}</option>`
  ).join('');
}

const app = document.querySelector('#app');

function logo() {
  return `<a class="brand" href="/" aria-label="Bronco Classes home">
    <span class="brand-mark"><span>B</span></span>
    <span>Bronco Classes</span>
  </a>`;
}

function catalogCards(professors = false) {
  const choices = professors ? Object.values(departmentDefinitions) : majors;
  const colleges = new Map();
  for (const item of choices) {
    const department = professors ? item : item.department;
    const { college } = department;
    if (!colleges.has(college)) colleges.set(college, []);
    const attribute = professors ? 'data-select-professor-department' : 'data-select-major';
    const count = professors
      ? professorsForSchedule(department, department.scheduleDataByTerm[defaultScheduleTermId]).length + ' instructors'
      : department.courses.length + ' courses';
    colleges.get(college).push(`
      <button type="button" class="department-picker" ${attribute}="${item.id}">
        <span class="department-monogram">${item.monogram || item.id}</span>
        <span class="department-copy"><strong>${item.name}</strong><span>${item.description}</span></span>
        <span class="department-stats">${count}</span>${icons.arrow}
      </button>`);
  }
  return [...colleges].map(([college, cards]) =>
    `<section class="college-group"><p class="college-group-label">${college}</p>${cards.join('')}</section>`
  ).join('');
}

function layout() {
  app.innerHTML = `
    <header class="site-header">
      ${logo()}
      <nav class="header-actions" aria-label="Primary navigation">
        <button class="nav-link favorites-link" type="button">${icons.heart}<span>Saved</span><b class="saved-count">${state.favorites.size}</b></button>
        <a class="nav-link" href="https://schedule.cpp.edu/" target="_blank" rel="noreferrer"><span>CPP Schedule</span>${icons.external}</a>
        <button class="nav-link account-link" type="button">${icons.user}<span>${accountLabel()}</span></button>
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

      <section class="catalog-switcher" aria-label="Catalog type">
        <p class="section-kicker">Explore CPP</p>
        <div class="catalog-switcher-buttons" role="tablist" aria-label="Choose a catalog">
          <button type="button" class="catalog-switcher-button ${state.catalogView === 'courses' ? 'active' : ''}" data-catalog-view="courses" role="tab" aria-selected="${state.catalogView === 'courses'}">${icons.book}<span><strong>Course catalog</strong><small>Find classes, schedules, and sections</small></span>${icons.arrow}</button>
          <button type="button" class="catalog-switcher-button ${state.catalogView === 'professors' ? 'active' : ''}" data-catalog-view="professors" role="tab" aria-selected="${state.catalogView === 'professors'}">${icons.people}<span><strong>Professor catalog</strong><small>Explore instructors and teaching assignments</small></span>${icons.arrow}</button>
        </div>
      </section>

      <section class="catalog" id="catalog" ${state.catalogView === 'courses' ? '' : 'hidden'}>
        <div class="catalog-heading">
          <div>
            <p class="section-kicker">Explore the catalog</p>
            <h2>Course catalog</h2>
          </div>
          <p class="catalog-intro">Choose a major to browse courses, schedules, and instructors.</p>
        </div>
        <section class="department-options" aria-labelledby="department-options-title">
          <div class="department-options-heading"><p class="section-kicker">Choose a major</p><h3 id="department-options-title">Browse by major</h3></div>
          <div class="department-pickers" aria-label="Majors">
            ${catalogCards()}
          </div>
        </section>
        <section class="course-browse" aria-labelledby="course-browse-title">
          <div class="course-browse-heading"><p class="section-kicker">Course catalog</p><h3 id="course-browse-title">${isHome ? 'All departments' : courseSelection.name + ' courses'}</h3></div>
          ${!isHome && selection.major && selection.major.id !== department().id ? `<p class="shared-courses">Showing all ${department().id} courses. Degree requirements vary by major and catalog year. <a href="/professors?department=${department().id}">Browse ${department().id} professors</a></p>` : ''}
        <article class="department-component course-department">
          <button class="department-toggle" type="button" data-department-toggle="courses" aria-expanded="${state.courseDepartmentOpen}" aria-controls="course-department-panel">
            <span class="department-monogram">${courseSelection.monogram || courseSelection.id}</span>
            <span class="department-copy"><small>${department().college}</small><strong>${courseSelection.name}</strong><span>${courseSelection.description}</span></span>
            <span class="department-stats"><b>${activeCourses().length}</b> courses</span>
            <span class="department-chevron">${icons.arrow}</span>
          </button>
          <div class="department-panel" id="course-department-panel" ${state.courseDepartmentOpen ? '' : 'hidden'}>
            <div class="toolbar">
              <div class="filter-group" aria-label="Course filters">
                <label>Area<select id="area-filter">${activeAreas().map(a => `<option>${a}</option>`).join('')}</select></label>
                <label>Level<select id="level-filter"><option>All levels</option>${[...new Set(department().courses.map((course) => course.level))].sort().map((level) => `<option value="${level}">${level} level</option>`).join('')}</select></label>
                <label>Term<select id="schedule-term-filter">${termOptionsHtml()}</select></label>
              </div>
              <div class="result-count"></div>
            </div>
            <div class="active-search" hidden></div>
            <div class="course-grid"></div>
            <div class="empty-state" hidden>
              <div>${icons.search}</div><h3>No classes found</h3><p>Try a different keyword or clear your filters.</p><button class="primary-button clear-filters">Clear filters</button>
            </div>
          </div>
        </article>
        </section>
      </section>
      <section class="professor-directory" id="professors" ${state.catalogView === 'professors' ? '' : 'hidden'}>
        <div class="professor-directory-heading">
          <div><p class="section-kicker">Know who you'll learn from</p><h2>Professor directory</h2></div>
          <p>Choose a department to explore its instructors, current teaching assignments, and verified faculty backgrounds.</p>
        </div>
        <section class="professor-options" aria-labelledby="professor-options-title">
          <div class="department-options-heading"><p class="section-kicker">Choose a department</p><h3 id="professor-options-title">Browse professors by department</h3></div>
          <div class="department-pickers" aria-label="Professor departments">
            ${catalogCards(true)}
          </div>
        </section>
        <div class="professor-browse">
        <article class="department-component professor-department">
          <button class="department-toggle" type="button" data-department-toggle="professors" aria-expanded="${state.professorDepartmentOpen}" aria-controls="professor-department-panel">
            <span class="department-monogram">${department().monogram}</span>
            <span class="department-copy"><small>${department().college}</small><strong>${department().name}</strong><span>Faculty backgrounds, research, ratings, and current classes</span></span>
            <span class="department-stats"><b>${allProfessors().length}</b> instructors</span>
            <span class="department-chevron">${icons.arrow}</span>
          </button>
          <div class="department-panel" id="professor-department-panel" ${state.professorDepartmentOpen ? '' : 'hidden'}>
            <div class="professor-search-shell">
              ${icons.search}
              <input id="professor-search" type="search" autocomplete="off" placeholder="Search a name, research area, or course code" aria-label="Search ${department().name} professors" />
              <span class="professor-result-count" aria-live="polite"></span>
            </div>
            <div class="filter-group professor-term">
              <label>Teaching term<select id="professor-term-filter">${termOptionsHtml()}</select></label>
            </div>
            <div class="research-shortcuts" aria-label="Popular research areas">
              <span>Explore:</span>
              ${(department().researchTopics || ['Artificial intelligence', 'Cybersecurity', 'Human-computer interaction'])
                .map((topic) => `<button data-professor-query="${topic.toLowerCase()}">${topic}</button>`).join('')}
            </div>
            <div class="professor-grid"></div>
            <div class="professor-empty" hidden>${icons.search}<h3>No professors found</h3><p>Try a name, course code, school, or broader research topic.</p></div>
            <p class="professor-source-note">Teaching assignments are from the <span class="teaching-term">${scheduleData.metadata.term}</span> CPP schedule. Faculty backgrounds are curated from <a href="${department().metadata.directorySource}" target="_blank" rel="noreferrer">official CPP faculty sources</a> and were checked ${department().metadata.checked}.</p>
          </div>
        </article>
        </div>
      </section>
      <section class="coming-soon">
        <span class="big-cp">CPP</span>
        <div><p class="section-kicker">Growing with you</p><h2>More of Cal Poly Pomona,<br/>one department at a time.</h2><p>Explore computer science, engineering, business, and more in one student-friendly course guide.</p></div>
        <div class="coming-soon-actions">
          <button class="outline-button request-major">Request a major ${icons.arrow}</button>
          <button class="outline-button report-bug">Report a bug ${icons.arrow}</button>
        </div>
      </section>
    </main>
    <footer><div>${logo()}<p>An unofficial, student-made course explorer for Cal Poly Pomona.</p></div><div class="footer-meta"><span>Made with care in Pomona, CA</span><span>Course information may change. Always verify with the official catalog.</span></div></footer>
    <div class="modal-backdrop" hidden><article class="course-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"></article></div>
    <div class="toast" role="status" aria-live="polite"></div>
  `;
  bindEvents();
  renderCourses();
  renderProfessors();
}

function accountLabel() {
  if (!state.authReady) return 'Loading…';
  if (!state.user) return 'Log in';
  return state.profile?.display_name || state.user.email?.split('@')[0] || 'Profile';
}

function updateAccountButton() {
  const label = document.querySelector('.account-link span');
  if (label) label.textContent = accountLabel();
}

function instructorText(course) {
  const sections = (course.schedule || scheduleData).courses[course.code] || [];
  return sections.flatMap(sectionInstructors).join(' ');
}

function filteredCourses() {
  const filtered = (isHome ? allCourses : activeCourses()).filter(course =>
      (state.area === 'All areas' || course.area === state.area) &&
      (state.level === 'All levels' || course.level === state.level) &&
      (!state.favoritesOnly || state.favorites.has(course.code))
  );
  return rankCourses(filtered, state.query, instructorText);
}

function courseCard(course) {
  const saved = state.favorites.has(course.code);
  const instructorCount = uniqueInstructors(course.code, course.schedule).filter((name) => name !== 'Staff').length;
  const gradeRecord = gpaData.courses[course.code];
  return `<article class="course-card" data-code="${course.code}" tabindex="0">
    <div class="card-top"><div class="course-identifiers"><span class="course-code">${course.code}</span><span class="gpa-badge ${gradeRecord ? '' : 'unavailable'}" title="${gradeRecord ? `Historical average${gradeRecord.records === undefined ? '' : ` across ${gradeRecord.records.toLocaleString()} grade records`}` : 'No historical grade record is available for this course'}">${gradeRecord ? `<strong>${gradeRecord.average.toFixed(2)}</strong> avg GPA` : 'GPA unavailable'}</span></div><button class="save-button ${saved ? 'saved' : ''}" type="button" data-save="${course.code}" aria-label="${saved ? 'Remove from' : 'Add to'} saved courses">${icons.heart}</button></div>
    <h3>${escapeHtml(course.title)}</h3>
    <p>${escapeHtml(course.description)}</p>
    <div class="card-bottom"><div><span>${course.units} ${course.units === 1 ? 'unit' : 'units'}</span><span>${course.area}</span>${instructorCount ? `<span>${instructorCount} ${instructorCount === 1 ? 'professor' : 'professors'}</span>` : ''}</div><button class="round-arrow" aria-label="View ${course.code}">${icons.arrow}</button></div>
  </article>`;
}

function gpaDetail(course) {
  const record = gpaData.courses[course.code];
  if (!record) {
    return `<div class="detail-block gpa-detail"><span>Historical average GPA</span><strong>Not available for this course</strong></div>`;
  }
  return `<div class="detail-block gpa-detail">
    <span>Historical average GPA</span>
    <strong><a href="${gpaSourceUrl(course.code)}" target="_blank" rel="noreferrer">${record.average.toFixed(2)} / 4.00 ${icons.external}</a><small>${record.records === undefined ? 'Student record count unavailable' : `${record.records.toLocaleString()} student grade records`} · Last checked ${record.checkedAt}</small></strong>
  </div>`;
}

function uniqueInstructors(code, schedule = scheduleData) {
  return [...new Set((schedule.courses[code] || []).flatMap(sectionInstructors))];
}

function allProfessors() {
  return professorsForSchedule(department(), scheduleData);
}

function ratingBadge(name, rating, directory = false) {
  if (!rating) return directory ? '' : '<span class="rating-missing">No rating matched</span>';
  const label = rating.count ? `${rating.rating.toFixed(1)} out of 5 from ${rating.count} ratings` : 'No ratings yet';
  const score = rating.count ? `${icons.star}<strong>${rating.rating.toFixed(1)}</strong><span>${directory ? 'RMP' : '/ 5'}</span>` : 'RMP · Unrated';
  return `<a class="${directory ? 'directory-rating' : 'rating-badge'}" href="${rating.url}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(name)} on Rate My Professors, ${label}">${score}</a>`;
}

function ratingSummary(rating) {
  if (!rating) return 'No verified Rate My Professors profile was matched.';
  const checked = (rating.indexed ? 'Search index checked ' : 'Last checked ') + rating.checkedAt;
  if (!rating.count) return `No student ratings yet. ${checked}`;
  const repeat = rating.wouldTakeAgain == null ? '' : ` · ${rating.wouldTakeAgain}% would take again`;
  return `${rating.count} student ${rating.count === 1 ? 'rating' : 'ratings'}${repeat} · ${rating.difficulty.toFixed(1)} difficulty · ${checked}`;
}

function professorCard(professor) {
  const rating = ratingFor(professor.name);
  const highlights = professor.research.slice(0, 3);
  const summary = professor.career || professor.office || professor.email;
  const teaching = professor.courses.map(code => activeCourses().find(course => course.code === code).title);
  return `<article class="directory-professor-card" data-professor="${escapeHtml(professor.name)}" tabindex="0">
    <div class="directory-card-top">
      <div class="professor-avatar large">${initials(professor.name)}</div>
      <div><h3>${escapeHtml(professor.name)}</h3><p>${escapeHtml(professor.title)}</p></div>
      ${ratingBadge(professor.name, rating, true)}
    </div>
    ${summary ? `<p class="professor-summary">${escapeHtml(summary)}</p>` : `<p class="professor-summary pending">${teaching.length ? 'Teaching ' + escapeHtml(teaching.join(' · ')) : 'No faculty biography available.'}</p>`}
    ${highlights.length ? `<div class="expertise-tags">${highlights.map((area) => `<span>${escapeHtml(area)}</span>`).join('')}</div>` : ''}
    <div class="teaching-row"><span>Teaching ${scheduleData.metadata.term.replace(' Semester', '')}</span><strong>${professor.courses.length ? `${professor.courses.slice(0, 3).join(' · ')}${professor.courses.length > 3 ? ` +${professor.courses.length - 3}` : ''}` : 'No sections listed'}</strong></div>
    <button type="button" class="professor-card-action" data-open-professor="${escapeHtml(professor.name)}">View profile ${icons.arrow}</button>
  </article>`;
}

function renderProfessors() {
  const results = filterProfessors(allProfessors(), state.professorQuery);
  document.querySelector('.professor-grid').innerHTML = results.map(professorCard).join('');
  document.querySelector('.professor-result-count').textContent = `${results.length} ${results.length === 1 ? 'instructor' : 'instructors'}`;
  document.querySelector('.professor-empty').hidden = results.length !== 0;
}

function initials(name) {
  return name.split(' ').map((part) => part[0]).slice(0, 2).join('');
}

function instructorLink(name) {
  return name === 'Staff' ? 'Staff' : `<button class="inline-professor-link" type="button" data-open-professor="${escapeHtml(name)}">${escapeHtml(name)}</button>`;
}

function sectionRow(course, section) {
  const topic = course.sectionTopics?.[section.classNumber];
  return `<div>
    <b>Section ${section.section}<br>#${section.classNumber}</b>
    <span>${topic ? `${escapeHtml(topic)} · ` : ''}${topic || typeof course.units === 'string' ? `${section.units} ${section.units === 1 ? 'unit' : 'units'}<br>` : ''}${section.dates ? `${escapeHtml(section.dates)}<br>` : ''}${section.coInstructors?.length ? `With ${section.coInstructors.map(instructorLink).join(', ')}<br>` : ''}${escapeHtml(section.time || 'Time TBA')}${section.location ? `<br>${escapeHtml(section.location)}` : ''}</span>
    <span>${escapeHtml(section.mode.replace('Lecture, ', '') || 'Mode TBA')}</span>
  </div>`;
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
        <div class="professor-heading"><h4>${instructorLink(name)}</h4>${ratingBadge(name, rating)}</div>
        <p class="rating-detail">${ratingSummary(rating)}</p>
        <div class="section-list">${taughtSections.map((section) => sectionRow(course, section)).join('')}</div>
      </div>
    </article>`;
  }).join('');
  return `<section class="professors-section">
    <div class="professors-title"><div><span>Current instructors</span><h3>Who's teaching ${course.code}?</h3></div><a href="${scheduleData.metadata.source}" target="_blank" rel="noreferrer">${scheduleData.metadata.term} schedule ${icons.external}</a></div>
    ${professorCards || `<div class="no-professors"><p>No sections for ${course.code} are currently listed in the ${scheduleData.metadata.term} public schedule.</p><a href="${scheduleData.metadata.source}" target="_blank" rel="noreferrer">Check CPP schedule ${icons.external}</a></div>`}
    <p class="ratings-disclaimer">Instructor assignments reflect CPP’s public schedule as of ${scheduleData.metadata.retrievedAt.slice(0, 10)}. Ratings are third-party student opinions from Rate My Professors and may not reflect your experience.</p>
  </section>`;
}

function renderCourses() {
  document.querySelector('.saved-count').textContent = state.favorites.size;
  document.querySelector('.favorites-link').classList.toggle('active', state.favoritesOnly);
  if (isHome) {
    const catalog = document.querySelector('#catalog');
    catalog.hidden = !state.query && !state.favoritesOnly;
    if (catalog.hidden) return;
  }
  const results = filteredCourses();
  const grid = document.querySelector('.course-grid');
  grid.innerHTML = results.map(courseCard).join('');
  const sectionCount = results.reduce((total, course) => total + ((course.schedule || scheduleData).courses[course.code]?.length || 0), 0);
  document.querySelector('.result-count').textContent = `${results.length} ${results.length === 1 ? 'course' : 'courses'} · ${sectionCount} ${sectionCount === 1 ? 'section' : 'sections'}`;
  document.querySelector('.empty-state').hidden = results.length !== 0;
  const active = document.querySelector('.active-search');
  active.hidden = !state.query;
  active.innerHTML = state.query ? `Showing results for <strong>“${escapeHtml(state.query)}”</strong><button aria-label="Clear search">${icons.close}</button>` : '';
}

function showSuggestions(value) {
  const box = document.querySelector('.suggestions');
  if (!value.trim()) { box.hidden = true; return; }
  const found = rankCourses(allCourses, value, instructorText).slice(0, 5);
  if (!found.length) { box.hidden = true; return; }
  box.innerHTML = found.map(c => `<button data-course="${c.code}"><span><b>${c.code}</b>${escapeHtml(c.title)}</span><small>${c.units} ${c.units === 1 ? 'unit' : 'units'}</small></button>`).join('');
  box.hidden = false;
}

function openCourse(code) {
  const course = isHome ? courseIndex.get(code) : activeCourses().find(c => c.code === code);
  if (!course) return;
  if (isHome) {
    state.departmentId = course.departmentId;
    scheduleData = course.schedule;
    state.scheduleTermId = scheduleData.metadata.termId;
  }
  state.selected = course;
  state.selectedType = 'course';
  const saved = state.favorites.has(code);
  const redditUrl = redditSearchUrl(course.code, uniqueInstructors(course.code));
  const modal = document.querySelector('.course-modal');
  modal.innerHTML = `
    <div class="modal-controls">
      <button class="modal-fullscreen icon-button" type="button" aria-label="Open ${course.code} in full screen" aria-pressed="${state.fullScreen}">${state.fullScreen ? icons.collapse : icons.expand}</button>
      <button class="modal-close icon-button" type="button" aria-label="Close course details">${icons.close}</button>
    </div>
    <div class="modal-code">${course.code}</div>
    <h2 id="modal-title">${escapeHtml(course.title)}</h2>
    <div class="modal-pills"><span>${course.units} ${course.units === 1 ? 'unit' : 'units'}</span><span>${course.area}</span><span>${course.level} level</span></div>
    <p class="modal-description">${escapeHtml(course.description)}</p>
    <div class="detail-block"><span>Listed terms</span><strong>${course.terms.join(' · ')}</strong></div>
    ${gpaDetail(course)}
    <div class="detail-block"><span>${course.advisingUrl ? 'Prerequisites in CPP advising guide' : 'Prerequisites'}</span><strong>${escapeHtml(course.prerequisite)}${course.advisingUrl ? ` · <a href="${course.advisingUrl}" target="_blank" rel="noreferrer">2026–27 guide ${icons.external}</a>` : ''}</strong></div>
    <div class="topic-list">${course.tags.map(t => `<span>${t}</span>`).join('')}</div>
    ${professorSection(course)}
    <div class="modal-actions"><button class="modal-action modal-save ${saved ? 'is-saved' : ''}" data-save="${course.code}">${icons.heart}<span>${saved ? 'Saved to my classes' : 'Save this class'}</span></button><a class="modal-action reddit-search-button" href="${redditUrl}" target="_blank" rel="noopener noreferrer" aria-label="Search r/CalPolyPomona for ${course.code}">${icons.reddit}<span>Search Reddit</span></a><a class="modal-action schedule-button" href="https://schedule.cpp.edu/" target="_blank" rel="noreferrer">${icons.bronco}<span>Check live schedule</span></a></div>
    <p class="data-note">GPA is a historical course average from <a href="${gpaData.metadata.source}" target="_blank" rel="noreferrer">${gpaData.metadata.sourceName}</a>, which describes its data as official CPP records released under California public-records law. It is not a prediction or a CPP endorsement. Confirm enrollment requirements in the <a href="https://catalog.cpp.edu/" target="_blank" rel="noreferrer">official CPP catalog</a>.</p>`;
  document.querySelector('.modal-backdrop').hidden = false;
  document.querySelector('.modal-backdrop').classList.toggle('is-fullscreen', state.fullScreen);
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}

function openProfessor(name) {
  const professor = allProfessors().find((item) => item.scheduleName === name || namesMatch(item.name, name));
  if (!professor) return;
  state.selected = professor;
  state.selectedType = 'professor';
  state.fullScreen = false;
  const rating = ratingFor(professor.name);
  const modal = document.querySelector('.course-modal');
  modal.innerHTML = `
    <div class="modal-controls"><button class="modal-close icon-button" type="button" aria-label="Close professor profile">${icons.close}</button></div>
    <div class="professor-profile-intro">
      <div class="professor-avatar profile">${initials(professor.name)}</div>
      <div><div class="modal-code">${department().name}</div><h2 id="modal-title">${escapeHtml(professor.name)}</h2><p>${escapeHtml(professor.title)} · Cal Poly Pomona</p></div>
    </div>
    ${professor.verifiedProfile ? `
      <div class="profile-facts">
        ${professor.office ? `<div><span>Office</span><strong>${escapeHtml(professor.office)}</strong></div>` : ''}
        ${professor.email ? `<div><span>Email</span><strong><a href="mailto:${professor.email}">${escapeHtml(professor.email)}</a></strong></div>` : ''}
      </div>
      ${professor.career ? `<section class="profile-section"><span>Career & work</span><p>${escapeHtml(professor.career)}</p></section>` : ''}
      ${professor.education.length ? `<section class="profile-section"><span>Education</span><ul>${professor.education.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>` : ''}
      ${professor.research.length ? `<section class="profile-section"><span>Research & expertise</span><div class="expertise-tags profile-tags">${professor.research.map((area) => `<span>${escapeHtml(area)}</span>`).join('')}</div></section>` : ''}
    ` : `<div class="unverified-profile"><strong>Biography unavailable</strong><p>We haven’t found an official faculty biography for ${escapeHtml(professor.name)}.</p></div>`}
    <section class="profile-section teaching-profile"><span>Teaching in ${scheduleData.metadata.term}</span>${professor.courses.length ? '' : `<p>No sections listed for ${scheduleData.metadata.term}.</p>`}<div class="profile-course-list">${professor.courses.map((code) => {
      const course = activeCourses().find((item) => item.code === code);
      return `<button type="button" data-course="${code}"><b>${code}</b><span>${course ? escapeHtml(course.title) : 'View current sections'}</span>${icons.arrow}</button>`;
    }).join('')}</div></section>
    ${rating ? `<section class="profile-section rating-profile"><span>Student ratings</span><a href="${rating.url}" target="_blank" rel="noreferrer">${icons.star}<strong>${rating.count ? rating.rating.toFixed(1) + ' / 5' : 'RMP'}</strong><small>${ratingSummary(rating)}</small>${icons.external}</a></section>` : ''}
    <div class="profile-source"><p>${professor.verifiedProfile ? 'Profile details come from CPP.' : 'Check the department directory for additional faculty information.'}</p><a href="${professor.source}" target="_blank" rel="noreferrer">View source ${icons.external}</a></div>
    <p class="data-note">Course assignments reflect the ${scheduleData.metadata.term} public schedule and may change. Third-party ratings are student opinions and are shown separately from university-provided information.</p>`;
  const backdrop = document.querySelector('.modal-backdrop');
  backdrop.hidden = false;
  backdrop.classList.remove('is-fullscreen');
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}

function toggleFullScreen() {
  const modal = document.querySelector('.course-modal');
  const button = modal.querySelector('.modal-fullscreen');
  if (!button || !state.selected || state.selectedType !== 'course') return;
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
  state.selectedType = null;
  state.fullScreen = false;
}

function openAuthModal(mode = 'signin') {
  state.selected = null;
  state.selectedType = 'auth';
  const modal = document.querySelector('.course-modal');
  if (!authConfigured) {
    modal.innerHTML = `
      <div class="modal-controls"><button class="modal-close icon-button" type="button" aria-label="Close">${icons.close}</button></div>
      <div class="modal-code">Setup required</div>
      <h2 id="modal-title">Connect user accounts</h2>
      <div class="auth-setup"><p>Saved classes are staying in this browser until Supabase is connected.</p><ol><li>Create a Supabase project.</li><li>Run <code>supabase/schema.sql</code> in its SQL editor.</li><li>Copy <code>.env.example</code> to <code>.env</code> and add the project URL and anon key.</li><li>Restart the development server.</li></ol></div>`;
  } else {
    const signingUp = mode === 'signup';
    modal.innerHTML = `
      <div class="modal-controls"><button class="modal-close icon-button" type="button" aria-label="Close login">${icons.close}</button></div>
      <div class="modal-code">Your Bronco Classes account</div>
      <h2 id="modal-title">${signingUp ? 'Create your account' : 'Welcome back'}</h2>
      <p class="auth-intro">${signingUp ? 'Keep your classes and academic profile available on any device.' : 'Log in to see your saved classes and profile.'}</p>
      <div class="auth-tabs" role="tablist"><button class="${signingUp ? '' : 'active'}" type="button" data-auth-mode="signin">Log in</button><button class="${signingUp ? 'active' : ''}" type="button" data-auth-mode="signup">Sign up</button></div>
      <button class="google-auth-button" type="button" data-google-auth><span class="google-mark" aria-hidden="true">G</span><span data-google-label>Continue with Google</span></button>
      <p class="form-error oauth-error" role="alert" hidden></p>
      <div class="auth-divider"><span>or continue with email</span></div>
      <form class="auth-form" data-mode="${signingUp ? 'signup' : 'signin'}">
        ${signingUp ? '<label>Name<input name="displayName" autocomplete="name" required maxlength="80" placeholder="Billy Bronco"></label>' : ''}
        <label>Email<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label>
        <label>Password<input name="password" type="password" autocomplete="${signingUp ? 'new-password' : 'current-password'}" required minlength="8" placeholder="At least 8 characters"></label>
        <p class="form-error" role="alert" hidden></p>
        <button class="primary-button auth-submit" type="submit">${signingUp ? 'Create account' : 'Log in'}</button>
      </form>`;
  }
  document.querySelector('.modal-backdrop').hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('input, .modal-close').focus();
}

function openProfile() {
  if (!state.user) { openAuthModal(); return; }
  state.selected = null;
  state.selectedType = 'profile';
  const profile = state.profile || {};
  const year = new Date().getFullYear();
  const classYears = Array.from({ length: 10 }, (_, index) => year - 2 + index);
  if (profile.class_year && !classYears.includes(profile.class_year)) classYears.push(profile.class_year);
  const selected = findMajor(profile.major);
  const customMajor = !selected && profile.major;
  const catalogYears = Array.from({ length: year + 2 - 2000 }, (_, index) => year + 1 - index);
  if (profile.catalog_year && !catalogYears.includes(profile.catalog_year)) catalogYears.unshift(profile.catalog_year);
  const modal = document.querySelector('.course-modal');
  modal.innerHTML = `
    <div class="modal-controls"><button class="modal-close icon-button" type="button" aria-label="Close profile">${icons.close}</button></div>
    <div class="modal-code">Academic profile</div>
    <h2 id="modal-title">Plan what comes next</h2>
    <p class="auth-intro">This information is private to your account and lays the groundwork for degree progress.</p>
    <form class="profile-form">
      <div class="form-row"><label>Name<input name="displayName" autocomplete="name" maxlength="80" value="${escapeHtml(profile.display_name || '')}"></label><label>Class year<select name="classYear"><option value="">Select year</option>${classYears.map(year => `<option value="${year}" ${Number(profile.class_year) === year ? 'selected' : ''}>${year}</option>`).join('')}</select></label></div>
      <label>Major<select name="major">
        <option value="">Select major</option>
        ${majors.map(major => `<option value="${major.id}" ${selected === major ? 'selected' : ''}>${major.name} (${major.id})</option>`).join('')}
        <option value="other" ${customMajor ? 'selected' : ''}>Other major</option>
      </select></label>
      <label class="other-major" ${customMajor ? '' : 'hidden'}>Major name<input name="otherMajor" maxlength="120" value="${escapeHtml(customMajor || '')}" ${customMajor ? 'required' : 'disabled'}></label>
      ${Object.hasOwn(profile, 'catalog_year') ? `<label>Catalog year (optional)<select name="catalogYear">
        <option value="">Not sure yet</option>
        ${catalogYears.map(start => `<option value="${start}" ${profile.catalog_year === start ? 'selected' : ''}>${start}–${start + 1}</option>`).join('')}
      </select><small>Choose the catalog that applies to your major’s requirements. This can differ from your class year.</small></label>` : ''}
      <label>Courses already taken<textarea name="completedCourses" rows="4" placeholder="CS 1300, CS 1400, MAT 1140">${escapeHtml(state.completedCourses.join(', '))}</textarea><small>Enter course codes separated by commas. These will power the future degree progress tracker.</small></label>
      <p class="form-error" role="alert" hidden></p>
      <div class="profile-actions"><button class="primary-button" type="submit">Save profile</button><button class="secondary-button sign-out-button" type="button">Log out</button></div>
    </form>`;
  document.querySelector('.modal-backdrop').hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('[name="major"]').addEventListener('change', event => {
    const other = event.target.value === 'other';
    const field = modal.querySelector('[name="otherMajor"]');
    field.closest('label').hidden = !other;
    field.disabled = !other;
    field.required = other;
  });
  modal.querySelector('input').focus();
}

function openMajorRequest() {
  state.selected = null;
  state.selectedType = 'major-request';
  const modal = document.querySelector('.course-modal');
  modal.innerHTML = `
    <div class="modal-controls"><button class="modal-close icon-button" type="button" aria-label="Close major request">${icons.close}</button></div>
    <div class="modal-code">Help shape Bronco Classes</div>
    <h2 id="modal-title">Request a major</h2>
    <p class="auth-intro">Tell us which Cal Poly Pomona major you want added next. Requests help prioritize future catalog work.</p>
    <form class="request-form">
      <label>Major or department<input name="majorName" required maxlength="120" placeholder="For example, Civil Engineering"></label>
      <label>College <span class="optional-label">Optional</span><input name="college" maxlength="120" placeholder="For example, College of Engineering"></label>
      <label>Anything else? <span class="optional-label">Optional</span><textarea name="comments" rows="4" maxlength="500" placeholder="What would you like to see included?"></textarea></label>
      <label class="request-honeypot" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <p class="form-error" role="alert" hidden></p>
      <button class="primary-button request-submit" type="submit">Submit request</button>
    </form>`;
  const backdrop = document.querySelector('.modal-backdrop');
  backdrop.hidden = false;
  backdrop.classList.remove('is-fullscreen');
  document.body.classList.add('modal-open');
  modal.querySelector('input').focus();
}

function openBugReport() {
  state.selected = null;
  state.selectedType = 'bug-report';
  const modal = document.querySelector('.course-modal');
  modal.innerHTML = `
    <div class="modal-controls"><button class="modal-close icon-button" type="button" aria-label="Close bug report">${icons.close}</button></div>
    <div class="modal-code">Help improve Bronco Classes</div>
    <h2 id="modal-title">Report a bug</h2>
    <p class="auth-intro">Found incorrect course information or something that is not working? Tell us what happened and where you saw it.</p>
    <form class="request-form" data-request-type="bug">
      <label>What went wrong?<input name="summary" required maxlength="160" placeholder="For example, the instructor is listed incorrectly"></label>
      <label>Where did you see it? <span class="optional-label">Optional</span><input name="location" maxlength="160" placeholder="For example, MAT 1300 or Professor catalog"></label>
      <label>Details<textarea name="details" required rows="5" maxlength="1000" placeholder="Include the expected information or steps to reproduce the problem."></textarea></label>
      <label class="request-honeypot" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <p class="form-error" role="alert" hidden></p>
      <button class="primary-button request-submit" type="submit">Send bug report</button>
    </form>`;
  const backdrop = document.querySelector('.modal-backdrop');
  backdrop.hidden = false;
  backdrop.classList.remove('is-fullscreen');
  document.body.classList.add('modal-open');
  modal.querySelector('input').focus();
}

async function handleSession(session) {
  state.authReady = true;
  state.user = session?.user || null;
  if (!state.user) {
    state.profile = null;
    state.completedCourses = [];
    if (authConfigured) state.favorites = new Set(JSON.parse(localStorage.getItem('bronco-favorites') || '[]'));
    updateAccountButton();
    renderCourses();
    return;
  }

  try {
    const localFavorites = JSON.parse(localStorage.getItem('bronco-favorites') || '[]');
    if (localFavorites.length) {
      await importSavedCourses(state.user.id, localFavorites);
      localStorage.removeItem('bronco-favorites');
    }
    const userData = await loadUserData(state.user.id);
    state.profile = userData.profile;
    state.favorites = new Set(userData.savedCourses);
    state.completedCourses = userData.completedCourses;
  } catch (error) {
    showToast(`Could not load your account: ${error.message}`);
  }
  updateAccountButton();
  renderCourses();
}

// Supabase emits INITIAL_SESSION when a listener is registered. That event
// can race with getSession(), especially when restoring a persisted session.
// The startup code below deliberately owns INITIAL_SESSION via getSession()
// and only lets subsequent auth events update the app.
function startAuth() {
  watchAuth((session, event) => {
    if (event === 'INITIAL_SESSION') return;
    // Let Supabase finish its auth-state transaction before making profile
    // and saved-course requests. Calling those requests directly from this
    // callback can contend with Supabase's internal auth lock.
    setTimeout(() => void handleSession(session), 0);
  });

  currentSession().then(handleSession).catch(error => {
    state.authReady = true;
    updateAccountButton();
    showToast(`Could not start login: ${error.message}`);
  });
}

async function toggleSave(code) {
  if (authConfigured && !state.user) {
    openAuthModal();
    showToast('Log in to sync saved classes');
    return;
  }
  const wasSaved = state.favorites.has(code);
  wasSaved ? state.favorites.delete(code) : state.favorites.add(code);
  if (!state.user) localStorage.setItem('bronco-favorites', JSON.stringify([...state.favorites]));
  try {
    if (state.user) await setCourseSaved(state.user.id, code, !wasSaved);
  } catch (error) {
    wasSaved ? state.favorites.add(code) : state.favorites.delete(code);
    showToast(`Could not update saved classes: ${error.message}`);
    renderCourses();
    return;
  }
  showToast(!wasSaved ? `${code} saved to your classes` : `${code} removed from saved`);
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

function setDepartmentOpen(type, open) {
  const isCourses = type === 'courses';
  const stateKey = isCourses ? 'courseDepartmentOpen' : 'professorDepartmentOpen';
  const panel = document.querySelector(isCourses ? '#course-department-panel' : '#professor-department-panel');
  const toggle = document.querySelector(`[data-department-toggle="${type}"]`);
  state[stateKey] = open;
  panel.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}

function runSearch(value) {
  state.query = value.trim();
  state.favoritesOnly = false;
  setDepartmentOpen('courses', true);
  document.querySelector('#hero-search').value = value;
  document.querySelector('.suggestions').hidden = true;
  renderCourses();
  if (state.query) document.querySelector('#catalog').scrollIntoView({ behavior: 'smooth' });
}

function clearFilters() {
  state = { ...state, query: '', area: 'All areas', level: 'All levels', favoritesOnly: false };
  document.querySelector('#hero-search').value = '';
  document.querySelector('#area-filter').value = 'All areas';
  document.querySelector('#level-filter').value = 'All levels';
  renderCourses();
}

function bindEvents() {
  const input = document.querySelector('#hero-search');
  const professorInput = document.querySelector('#professor-search');
  input.addEventListener('input', e => showSuggestions(e.target.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') runSearch(e.target.value); if (e.key === 'Escape') document.querySelector('.suggestions').hidden = true; });
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input.focus(); }
    if (e.key === 'Escape' && !document.querySelector('.modal-backdrop').hidden) closeModal();
  });
  document.querySelectorAll('.quick-links button').forEach(button => button.addEventListener('click', () => runSearch(button.dataset.query)));
  document.querySelectorAll('[data-catalog-view]').forEach((button) => button.addEventListener('click', () => {
    if (button.dataset.catalogView === 'courses') {
      window.location.href = '/courses';
      return;
    }
    if (button.dataset.catalogView === 'professors') {
      window.location.href = '/professors';
      return;
    }
    state.catalogView = button.dataset.catalogView;
    layout();
    document.querySelector(state.catalogView === 'courses' ? '#catalog' : '#professors').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  document.querySelectorAll('[data-select-major]').forEach((button) => button.addEventListener('click', () => {
    const params = new URLSearchParams({ major: button.dataset.selectMajor });
    window.location.href = `/courses?${params}`;
  }));
  document.querySelectorAll('[data-select-professor-department]').forEach((button) => button.addEventListener('click', () => {
    const params = new URLSearchParams({ department: button.dataset.selectProfessorDepartment });
    window.location.href = `/professors?${params}`;
  }));
  document.querySelectorAll('[data-department-toggle]').forEach((button) => button.addEventListener('click', () => {
    const type = button.dataset.departmentToggle;
    setDepartmentOpen(type, button.getAttribute('aria-expanded') !== 'true');
  }));
  document.querySelector('#area-filter').addEventListener('change', e => { state.area = e.target.value; renderCourses(); });
  document.querySelector('#level-filter').addEventListener('change', e => { state.level = e.target.value; renderCourses(); });
  function changeTerm(e) {
    state.scheduleTermId = e.target.value;
    document.querySelector('#schedule-term-filter').value = state.scheduleTermId;
    document.querySelector('#professor-term-filter').value = state.scheduleTermId;
    scheduleData = department().scheduleDataByTerm[state.scheduleTermId];
    document.querySelector('.course-department .department-stats b').textContent = activeCourses().length;
    document.querySelector('.professor-department .department-stats b').textContent = allProfessors().length;
    renderCourses();
    renderProfessors();
    document.querySelector('.teaching-term').textContent = scheduleData.metadata.term;
  }
  document.querySelector('#schedule-term-filter').addEventListener('change', changeTerm);
  document.querySelector('#professor-term-filter').addEventListener('change', changeTerm);
  document.querySelector('.favorites-link').addEventListener('click', () => { state.favoritesOnly = !state.favoritesOnly; setDepartmentOpen('courses', true); renderCourses(); document.querySelector('#catalog').scrollIntoView({ behavior: 'smooth' }); });
  document.querySelector('.account-link').addEventListener('click', () => state.user ? openProfile() : openAuthModal());
  professorInput.addEventListener('input', (event) => { state.professorQuery = event.target.value.trim(); renderProfessors(); });
  document.querySelectorAll('[data-professor-query]').forEach((button) => button.addEventListener('click', () => {
    state.professorQuery = button.dataset.professorQuery;
    professorInput.value = state.professorQuery;
    renderProfessors();
  }));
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
  document.querySelector('.professor-grid').addEventListener('keydown', e => {
    const card = e.target.closest('.directory-professor-card');
    if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openProfessor(card.dataset.professor); }
  });
  document.querySelector('.clear-filters').addEventListener('click', clearFilters);
  document.querySelector('.request-major').addEventListener('click', openMajorRequest);
  document.querySelector('.report-bug').addEventListener('click', openBugReport);
  document.addEventListener('submit', async (event) => {
    const requestForm = event.target.closest('.request-form');
    if (requestForm) {
      event.preventDefault();
      const data = new FormData(requestForm);
      const submit = requestForm.querySelector('.request-submit');
      const errorBox = requestForm.querySelector('.form-error');
      if (String(data.get('website') || '').trim()) return;
      submit.disabled = true;
      submit.textContent = 'Submitting…';
      errorBox.hidden = true;
      try {
        const isBugReport = requestForm.dataset.requestType === 'bug';
        const request = isBugReport ? {
          userId: state.user?.id,
          summary: String(data.get('summary') || ''),
          location: String(data.get('location') || ''),
          details: String(data.get('details') || '')
        } : {
          userId: state.user?.id,
          majorName: String(data.get('majorName') || ''),
          college: String(data.get('college') || ''),
          comments: String(data.get('comments') || '')
        };
        if (authConfigured) {
          if (isBugReport) await submitBugReport(request);
          else await submitMajorRequest(request);
        } else {
          const storageKey = isBugReport ? 'bronco-bug-reports' : 'bronco-major-requests';
          const localRequests = JSON.parse(localStorage.getItem(storageKey) || '[]');
          localRequests.push({ ...request, createdAt: new Date().toISOString() });
          localStorage.setItem(storageKey, JSON.stringify(localRequests));
        }
        requestForm.innerHTML = isBugReport
          ? '<div class="auth-confirmation"><strong>Report received</strong><p>Thanks for helping us make Bronco Classes more accurate and reliable.</p></div>'
          : '<div class="auth-confirmation"><strong>Request received</strong><p>Thanks for helping us decide what to build next.</p></div>';
      } catch (error) {
        errorBox.textContent = accountDataError(error);
        errorBox.hidden = false;
        submit.disabled = false;
        submit.textContent = 'Submit request';
      }
      return;
    }
    const authForm = event.target.closest('.auth-form');
    if (authForm) {
      event.preventDefault();
      const submit = authForm.querySelector('[type="submit"]');
      const errorBox = authForm.querySelector('.form-error');
      const data = new FormData(authForm);
      submit.disabled = true;
      submit.textContent = authForm.dataset.mode === 'signup' ? 'Creating account…' : 'Logging in…';
      errorBox.hidden = true;
      try {
        if (authForm.dataset.mode === 'signup') {
          const result = await signUp(data.get('email'), data.get('password'), data.get('displayName'));
          if (!result.session) {
            authForm.innerHTML = '<div class="auth-confirmation"><strong>Check your email</strong><p>Use the confirmation link we sent you, then come back to log in.</p></div>';
            return;
          }
        } else {
          await signIn(data.get('email'), data.get('password'));
        }
        closeModal();
        showToast('You are logged in');
      } catch (error) {
        errorBox.textContent = error.message;
        errorBox.hidden = false;
        submit.disabled = false;
        submit.textContent = authForm.dataset.mode === 'signup' ? 'Create account' : 'Log in';
      }
      return;
    }

    const profileForm = event.target.closest('.profile-form');
    if (profileForm) {
      event.preventDefault();
      const submit = profileForm.querySelector('[type="submit"]');
      const errorBox = profileForm.querySelector('.form-error');
      const data = new FormData(profileForm);
      const completedCourses = [...new Set(String(data.get('completedCourses'))
        .split(',')
        .map(code => code.trim().toUpperCase().replace(/\s+/g, ' '))
        .filter(Boolean))];
      submit.disabled = true;
      submit.textContent = 'Saving…';
      errorBox.hidden = true;
      try {
        const profile = profileFields(data);
        await saveProfile(state.user.id, profile, completedCourses);
        state.profile = profile;
        state.completedCourses = completedCourses;
        updateAccountButton();
        closeModal();
        showToast('Profile saved');
      } catch (error) {
        errorBox.textContent = accountDataError(error);
        errorBox.hidden = false;
        submit.disabled = false;
        submit.textContent = 'Save profile';
      }
    }
  });
  document.addEventListener('click', async e => {
    const authMode = e.target.closest('[data-auth-mode]');
    if (authMode) { openAuthModal(authMode.dataset.authMode); return; }
    const googleAuth = e.target.closest('[data-google-auth]');
    if (googleAuth) {
      const errorBox = document.querySelector('.oauth-error');
      const label = googleAuth.querySelector('[data-google-label]');
      googleAuth.disabled = true;
      label.textContent = 'Connecting…';
      errorBox.hidden = true;
      try {
        await signInWithGoogle();
      } catch (error) {
        errorBox.textContent = error.message;
        errorBox.hidden = false;
        googleAuth.disabled = false;
        label.textContent = 'Continue with Google';
      }
      return;
    }
    const signOutButton = e.target.closest('.sign-out-button');
    if (signOutButton) {
      signOutButton.disabled = true;
      signOutButton.textContent = 'Logging out…';
      signOut()
        .then(() => { closeModal(); showToast('You are logged out'); })
        .catch(error => {
          signOutButton.disabled = false;
          signOutButton.textContent = 'Log out';
          showToast(`Could not log out: ${error.message}`);
        });
      return;
    }
    const searchClear = e.target.closest('.active-search button');
    if (searchClear) { state.query = ''; input.value = ''; renderCourses(); return; }
    const save = e.target.closest('[data-save]');
    if (save) { e.stopPropagation(); toggleSave(save.dataset.save); return; }
    const professor = e.target.closest('[data-open-professor]');
    if (professor) { e.stopPropagation(); openProfessor(professor.dataset.openProfessor); return; }
    const suggestion = e.target.closest('[data-course]');
    if (suggestion) { openCourse(suggestion.dataset.course); document.querySelector('.suggestions').hidden = true; return; }
    const card = e.target.closest('.course-card');
    if (card) openCourse(card.dataset.code);
    const professorCard = e.target.closest('.directory-professor-card');
    if (professorCard && !e.target.closest('a, button')) openProfessor(professorCard.dataset.professor);
    if (e.target.closest('.modal-fullscreen')) toggleFullScreen();
    if (e.target.closest('.modal-close')) closeModal();
  });
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function accountDataError(error) {
  const message = error?.message || 'Unknown account error.';
  if (error?.code === '42P01' || /relation .* does not exist/i.test(message)) {
    return 'Your Supabase account tables are not set up yet. Run supabase/schema.sql in the Supabase SQL Editor, then try again.';
  }
  if (error?.code === '42501' || /row-level security|permission denied/i.test(message)) {
    return 'Supabase blocked this update. Re-run supabase/schema.sql to create the profile and completed-course policies, then try again.';
  }
  return message;
}

const preferredTheme = localStorage.getItem('bronco-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.dataset.theme = preferredTheme;
document.body.dataset.page = routePath === '/courses' ? 'department' : routePath === '/professors' ? 'professors' : 'home';
document.body.dataset.departmentSelected = selection.department ? 'true' : 'false';
layout();
if (authConfigured) {
  startAuth();
}
const linkedCourse = new URLSearchParams(location.search).get('course');
if (linkedCourse) openCourse(spaceCourseCodes(linkedCourse.trim()).toUpperCase());
const linkedProfessor = new URLSearchParams(location.search).get('professor');
if (linkedProfessor) openProfessor(linkedProfessor);
