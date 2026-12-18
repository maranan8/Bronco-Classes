# Bronco Classes

A fast, student-friendly Cal Poly Pomona course explorer inspired by BoilerClasses. The catalog covers Computer Science, Electrical & Computer Engineering, Mechanical Engineering, Chemical Engineering, and Computer Information Systems. It can run without a database or backend.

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
- Private academic profiles for major, class year, and completed courses
- Dark mode and responsive desktop/mobile layouts

## User accounts

Accounts use [Supabase](https://supabase.com/) for authentication and storage. Without Supabase environment variables, the app continues to work and keeps saved classes in the current browser.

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

## Schedule imports

Refresh the public schedule data with:

```bash
npm run data:schedule
```

The importer queries CPP's public schedule for a selected term and regenerates a schedule snapshot. Choose a department with `--subject=CS` (default), `--subject=ECE`, `--subject=ME`, `--subject=CHE`, or `--subject=CIS`. The app bundles Spring 2027, Fall 2026, and Summer 2026 snapshots. Curated faculty biographies live in `src/professors-data.js`. The [CPP Mechanical Engineering directory](https://www.cpp.edu/engineering/me/faculty.shtml) supplies faculty and adjunct profiles in `src/me-faculty.js`. Instructors listed only in the schedule remain searchable. Rate My Professors data lives separately in `src/ratings-data.js` so third-party student opinions are never confused with university data.

To refresh or add a snapshot, pass CPP's term ID and an output file:

```bash
node scripts/scrape-cpp-schedule.mjs --subject=ME --term=2273 --output=src/me-schedule-data-spring-2027.js
node scripts/scrape-cpp-schedule.mjs --subject=CHE --term=2273 --output=src/che-schedule-data-spring-2027.js
```

The Spring 2027 ME snapshot contains 190 sections grouped under 48 course codes. The CHE snapshot contains 57 sections across 26 course codes. The [Chemical & Materials Engineering directory](https://www.cpp.edu/engineering/cme/about-us/faculty.shtml) and linked CPP research and teaching sources supply profiles in `src/che-faculty.js`. CHE and ME use `src/department-courses.js` to build term-specific listings. Run `npm test` after refreshing to check the counts, special topics, and instructor matches.

Use `--allow-empty` when CPP lists a term but has no sections for the selected subject yet.

Historical GPA snapshots live in `src/gpa-data.js`. The values are course-level aggregates published by [MyClassGrades](https://myclassgrades.com/school/cpp/subject/cs), which says its distributions come from official university records released under public-records law. MyClassGrades is independent of CPP. Each GPA is shown with its underlying student-record count and links to the corresponding distribution; courses with no released record are labeled unavailable.

`npm run check:data` validates GPA records across departments and checks CS titles, units, and term filters against the Fall 2026 schedule. It runs automatically before every production build.
