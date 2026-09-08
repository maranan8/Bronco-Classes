# Bronco Classes

A fast, student-friendly Cal Poly Pomona course explorer inspired by BoilerClasses. The first release focuses on Computer Science and is intentionally self-contained so it can run without a database or backend.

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
- Current-term CPP instructors and section meeting details
- Searchable Computer Science instructor directory with current teaching assignments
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

Existing browser-saved classes are imported into a user's account the first time they log in. Never put the Supabase service-role key in a `VITE_` environment variable; only the public anon key belongs in the browser.

The included course records are a planning preview. Course details and availability should be confirmed against the official CPP catalog and class schedule before enrollment.

Refresh the public schedule data with:

```bash
npm run data:schedule
```

The importer queries CPP's public schedule for the current default term and regenerates `src/schedule-data.js`. Curated faculty biographies live in `src/professors-data.js`; instructors who appear in the schedule remain searchable even when a detailed official profile has not yet been matched. Rate My Professors data lives separately in `src/ratings-data.js` so third-party student opinions are never confused with university data.

Historical GPA snapshots live in `src/gpa-data.js`. The values are course-level aggregates published by [MyClassGrades](https://myclassgrades.com/school/cpp/subject/cs), which says its distributions come from official university records released under public-records law. MyClassGrades is independent of CPP. Each GPA is shown with its underlying student-record count and links to the corresponding distribution; courses with no released record are labeled unavailable.

`npm run check:data` verifies every displayed course code, title, unit count, and current-term filter against the imported CPP schedule. It runs automatically before every production build.
