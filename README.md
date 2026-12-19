# Bronco Classes

A fast, student-friendly Cal Poly Pomona course explorer inspired by BoilerClasses. The catalog covers Computer Science, Electrical Engineering, Computer Engineering, Mechanical Engineering, Chemical Engineering, and Computer Information Systems. It can run without a database or backend.

Use the [major queue](MAJORS.md) to prioritize new departments and request schedule, faculty, GPA, and rating imports together.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Current features

- Keyword and course-code search with live suggestions
- Area, level, and typical-term filters
- Course detail views with prerequisite and topic summaries
- Historical average GPA for every course with released grade data
- Selectable CPP schedules for Spring 2027, Fall 2026, and Summer 2026
- Current-term CPP instructors and section meeting details by department
- Searchable instructor directory with current teaching assignments by department
- Sourced professor profiles covering education, career background, and research interests
- Clearly attributed Rate My Professors score summaries when an exact profile is matched
- Saved classes persisted in the browser
- Optional user accounts with cloud-synced saved classes
- Private academic profiles for major, optional catalog year, class year, and completed courses
- Dark mode and responsive desktop/mobile layouts

## Majors and departments

[Major definitions](src/majors.js) connect the course browser and profile choices to [department data](src/data.js). Each department supplies one major by default. The Electrical & Computer Engineering department supplies two. Both `/courses?major=EE` and `/courses?major=CpE` show the full ECE schedule. The shared directory remains at `/professors?department=ECE`. Existing `/courses?department=ECE` links, saved classes, and completed course codes still work.

The optional profile field `catalog_year` stores the academic year’s starting year. For example, 2025 represents 2025–2026. Students select it explicitly. A future degree tracker should match requirements by both major ID and catalog year, leaving missing combinations unclassified. Class year and the term selected in the browser stay independent. The app currently makes no major-specific graduation claims.

## User accounts

Accounts use [Supabase](https://supabase.com/) for authentication and storage. Without Supabase environment variables, the app continues to work and keeps saved classes in the current browser.

**Existing Supabase projects** can enable the catalog year selector by running [add-catalog-year.sql](supabase/add-catalog-year.sql) once in the SQL editor. The migration leaves existing years blank. Until it runs, profiles continue to work without the selector. Previously saved ECE or custom major text stays editable under Other major.

To enable accounts:

1. Create a Supabase project.
2. Open its SQL editor and run [`supabase/schema.sql`](supabase/schema.sql). This creates the profile, saved-course, and completed-course tables with row-level security so users can only access their own records.
3. Copy `.env.example` to `.env` and add the project URL and publishable anon key:

```bash
cp .env.example .env
```

4. Restart `npm run dev`.

### Google login

To enable the **Continue with Google** button:

1. In Google Auth Platform, create a **Web application** OAuth client.
2. Copy the callback URL shown in **Supabase Dashboard → Authentication → Sign In / Providers → Google** into Google's **Authorized redirect URIs**.
3. Add your local and production site origins to Google's **Authorized JavaScript origins**.
4. Paste the Google client ID and client secret into the Supabase Google provider settings and enable the provider.
5. In **Supabase Dashboard → Authentication → URL Configuration**, set the production Site URL and add your local development URL (normally `http://localhost:5173/**`) to the redirect allow list.

The Google client secret belongs only in Supabase, never in this repository or a `VITE_` environment variable.

Existing browser-saved classes are imported into a user's account the first time they log in. Never put the Supabase service-role key in a `VITE_` environment variable; only the public anon key belongs in the browser.

The included course records are a planning preview. Course details and availability should be confirmed against the official CPP catalog and class schedule before enrollment.

## Catalog verification

The [December 2026 CS, ECE and CIS audit](MAJOR-AUDIT.md) records section counts, source links, grading coverage, and instructors needing manual review. The course list uses the selected term’s titles, units, topics and dates. The professor directory includes people from every imported term. Its teaching filter only changes their assignments.

## Schedule imports

Refresh the public schedule data with:

```bash
npm run data:schedule
```

The importer queries CPP's public schedule for a selected term and regenerates a schedule snapshot. Choose a department with `--subject=CS` (default), `--subject=ECE`, `--subject=ME`, `--subject=CHE`, `--subject=IBM`, or `--subject=CIS`. The app bundles Spring 2027, Fall 2026, and Summer 2026 snapshots. Curated faculty biographies live in `src/professors-data.js`. The [CPP Mechanical Engineering directory](https://www.cpp.edu/engineering/me/faculty.shtml) supplies faculty and adjunct profiles in `src/me-faculty.js`. Instructors listed only in the schedule remain searchable. The weekly refresh never imports schedules or edits instructor assignments.

To refresh or add a snapshot, pass CPP's term ID and an output file:

```bash
node scripts/scrape-cpp-schedule.mjs --subject=ME --term=2273 --output=src/me-schedule-data-spring-2027.js
node scripts/scrape-cpp-schedule.mjs --subject=CHE --term=2273 --output=src/che-schedule-data-spring-2027.js
node scripts/scrape-cpp-schedule.mjs --subject=IBM --term=2273 --output=src/ibm-schedule-data-spring-2027.js
```

The Spring 2027 ME snapshot contains 190 sections grouped under 48 course codes. The CHE snapshot contains 57 sections across 26 course codes. The [Chemical & Materials Engineering directory](https://www.cpp.edu/engineering/cme/about-us/faculty.shtml) and linked CPP research and teaching sources supply profiles in `src/che-faculty.js`. CHE and ME use `src/department-courses.js` to build term-specific listings. Run `npm test` after refreshing to check the counts, special topics, and instructor matches.

Use `--allow-empty` when CPP lists a term but has no sections for the selected subject yet.

## Weekly grades and ratings

[Refresh grades and ratings](.github/workflows/refresh-data.yml) runs Sundays at 10:17 UTC on the default branch. To run it on demand, open **Actions → Refresh grades and ratings → Run workflow** and select `all`, `grades`, or `ratings`. Use the default branch. Enable GitHub Actions and allow the workflow token to push to that branch.

- **Grades** run by default. The job checks the public [MyClassGrades CPP](https://myclassgrades.com/school/cpp) page for every distinct course in the catalog, including courses with no previous record. New majors are included automatically. A missing lab or writing course never inherits the base course’s GPA automatically.
- **Ratings** require prior permission under [Rate My Professors’ terms](https://www.ratemyprofessors.com/terms-of-use). After obtaining permission, set the repository variable `RMP_AUTOMATION_APPROVED` to `true` under **Settings → Secrets and variables → Actions → Variables**. Until then, combined runs skip RMP and retain existing ratings. The job revisits the CPP professor IDs in [ratings-data.js](src/ratings-data.js), including unrated profiles. Verify new instructor matches manually before adding IDs. Set `indexed: true` on records checked through public search results so the UI distinguishes cached scores. A successful direct check clears that flag.

For a local run, use Node.js and curl. Append `-- --dry-run` to any command to check the sources without saving. The same RMP permission setting applies locally as an environment variable.

```bash
npm run data:grades
npm run data:ratings
npm run data:refresh
```

The app reads [grade-snapshot.js](src/grade-snapshot.js) and [ratings-snapshot.js](src/ratings-snapshot.js) at build time. The date on each record is its last successful check in UTC. Historical grades are course-level aggregates from MyClassGrades, an independent publisher of university records. An updated check date does not imply that a new semester of grades was published.

Requests run one at a time with a pause between pages. A missing distribution stays unavailable. A failed check keeps the previous value and date. Access denials, rate limits, or five consecutive errors stop that source. See the Actions summary for missing courses and failures. A partial run can publish verified rows and still flag the run as failed for follow-up.

The workflow runs `npm test` and `npm run build` before committing changes to the two snapshot files only. Configure the hosting provider to build from the default branch on push with its production environment. The scheduled job does not publish the checked-in `dist/` folder. `npm run check:data` also runs during each production build to validate both snapshots and check each department’s course codes, section numbers, titles, topics and unit ranges against every imported term.

### Marketing Management

Marketing Management (`/courses?major=MM`) uses the shared IBM schedule and professor directory (`/professors?department=IBM`). A future International Business major can reuse both. The [Marketing audit](MARKETING-AUDIT.md) lists coverage and gaps.
