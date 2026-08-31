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
- Current-term CPP instructors and section meeting details
- Clearly attributed Rate My Professors score summaries when an exact profile is matched
- Saved classes persisted in the browser
- Dark mode and responsive desktop/mobile layouts

The included course records are a planning preview. Course details and availability should be confirmed against the official CPP catalog and class schedule before enrollment.

Refresh the public schedule data with:

```bash
npm run data:schedule
```

The importer queries CPP's public schedule for the current default term and regenerates `src/schedule-data.js`. Rate My Professors data lives separately in `src/ratings-data.js` so third-party student opinions are never confused with university data.

`npm run check:data` verifies every displayed course code, title, unit count, and current-term filter against the imported CPP schedule. It runs automatically before every production build.
