# Major queue

Add one unchecked line per major, highest priority first. The major name is enough. Include the CPP subject code, college, faculty link, or expected section count for a specific term if you know them.

Ask Codex to **“Implement the next unchecked major in MAJORS.md.”** To do several at once, specify a number. To add one directly, say **“Add [major] to MAJORS.md and implement it now.”**

See the [CS, ECE and CIS audit](MAJOR-AUDIT.md) for verified counts and remaining manual lookups.

## Queue

<!-- Paste new lines here. Only unchecked items in this section are pending. -->
- [x] Computer Science (CS) | College of Science | [Faculty](https://www.cpp.edu/sci/computer-science/faculty-and-staff/permanent-faculty.shtml) | Spring 2027, 118 sections

- [x] Electrical Engineering (EE) | Shared subject ECE | College of Engineering | [Faculty](https://www.cpp.edu/engineering/ece/about_us/faculty.shtml) | Spring 2027, 165 sections

- [x] Computer Engineering (CpE) | Shared subject ECE | College of Engineering | [Faculty](https://www.cpp.edu/engineering/ece/about_us/faculty.shtml) | Spring 2027, 165 sections

- [x] Computer Information Systems (CIS) | College of Business Administration | [Faculty](https://www.cpp.edu/cba/computer-information-systems/faculty/faculty-staff-directory.shtml) | Spring 2027, 73 sections

- [x] Mechanical Engineering (ME) | College of Engineering | [Faculty](https://www.cpp.edu/engineering/me/faculty.shtml) | Spring 2027, 190 sections

- [x] Chemical Engineering (CHE) | College of Engineering | [Faculty](https://www.cpp.edu/engineering/cme/about-us/faculty.shtml) | Spring 2027, 57 sections

- [x] Marketing Management (MM) | Shared subject IBM | College of Business Administration | [Faculty](https://www.cpp.edu/cba/international-business-marketing/faculty-staff/ibm-faculty.shtml) | Spring 2027, 68 sections

- [x] Aerospace Engineering (ARO) | College of Engineering | [Faculty](https://www.cpp.edu/engineering/aro/about/faculty.shtml) | Spring 2027, 96 sections

- [x] Management and Human Resources (MHR) | College of Business Administration | [Faculty](https://www.cpp.edu/cba/management-and-human-resources/faculty-staff/index.shtml) | Spring 2027, 73 sections

- [x] Mathematics (MAT) | College of Science | [Faculty](https://www.cpp.edu/sci/mathematics-statistics/faculty-and-staff/research-areas.shtml) | Spring 2027, 250 sections

## Examples to copy

Use either format. These examples are outside the queue.

```md
- [ ] Civil Engineering
- [ ] Major name (CODE) | College name | [Faculty](URL) | Spring 2027, N sections
```

## Shared departments and catalog years

- For a shared department, add one queue entry per major with its major code and shared CPP subject. The section count applies once to the subject.
- Register every major in the department’s `sharedMajors` list in [src/majors.js](src/majors.js). Reuse the existing department’s courses, professor directory, grade records, ratings and refresh jobs. Skip duplicate imports when adding a major that already has a current shared subject.
- Both EE and CpE browse all ECE courses. Verify degree requirements separately for each major and academic catalog year before adding requirement labels. Keep older catalogs intact and leave unknown years unclassified. A student's class year and the schedule term cannot determine their catalog year.

## Implementation instructions

1. Pick the first unchecked item in **Queue** unless the request names a major. If the queue is empty, ask which major to add. Check existing departments first to avoid duplicating a shared subject. Verify missing details with CPP.
2. Import each term in [the app’s term list](src/schedule-data-terms.js) from the [CPP Schedule](https://schedule.cpp.edu/). Use the [README import example](README.md#schedule-imports) with the correct subject, term ID, and a separate output path for each snapshot. Omitting the output path can overwrite the CS snapshot. Count unique class numbers per term separately from course codes. Investigate and report discrepancies with any expected count. Keep the actual CPP results.
3. Follow [Mechanical Engineering](src/me-data.js) for course and professor navigation under the correct college. Preserve lab and activity suffixes, special topics, units, meeting details, and term filters. Include faculty and adjuncts from the official directory and named instructors from all imported terms. Match verified name variants without duplicating people. Exclude unassigned “Staff” from the directory.
4. Look up every distinct course code on [MyClassGrades](https://myclassgrades.com/school/cpp). Save the historical GPA, record count, source link, and date checked. Keep missing records unavailable. The [weekly refresh](README.md#weekly-grades-and-ratings) picks up all registered course codes. Use `npm run data:grades` to populate `src/grade-snapshot.js`.
5. Search [Rate My Professors at CPP](https://www.ratemyprofessors.com/school/13914) for every instructor. Check alternate names, campus, and teaching history. Save each verified profile URL, rating, rating count, difficulty, and would-take-again percentage when published. Leave uncertain matches unlinked. Add verified IDs to `src/ratings-data.js` and corresponding records with `checkedAt` in `src/ratings-snapshot.js`. Only enable automatic RMP checks with prior permission.
6. Test source links and data ranges so new reviews and grade releases can change values. Add regression tests and run `npm test` and `npm run build`. Check both catalogs in the browser, including term counts, filters, and source links. Update the README and tracked build output as appropriate.
7. Check off the item after implementation and verification. Report sections and course codes by term, GPA and rating coverage, and any missing or ambiguous courses and instructors. Include course codes beside unmatched instructors for manual lookup. Missing public records alone can stay unresolved. If a source was inaccessible, distinguish that from a confirmed missing listing.
