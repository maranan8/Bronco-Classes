import { execFile } from 'node:child_process';
import { rename, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual, promisify } from 'node:util';
import { setTimeout as delay } from 'node:timers/promises';
import { departmentDefinitions } from '../src/data.js';
import { gradeUrl } from '../src/gpa-data.js';
import { profileIds, profileUrl } from '../src/ratings-data.js';
import { grades } from '../src/grade-snapshot.js';
import { ratings } from '../src/ratings-snapshot.js';

export function parseGrade(html, code) {
  const match = html.match(/<meta\s+name="description"\s+content="([A-Z]+ \d+[A-Z]*) at Cal Poly Pomona: average GPA (\d+(?:\.\d+)?) across (\d{1,3}(?:,\d{3})*|\d+) students?\./i);
  if (!match || match[1] !== code) throw new Error('Missing or mismatched CPP course');
  const average = Number(match[2]);
  const records = Number(match[3].replaceAll(',', ''));
  if (average > 4 || !Number.isSafeInteger(records) || records < 1) throw new Error('Invalid grade data');
  return { average, records };
}

export function parseRating(html, id) {
  // Only decode the JSON assignment. Never run scripts from the profile page.
  const match = html.match(/window\.__RELAY_STORE__\s*=\s*(\{.*?\})\s*;\s*(?=window\.|<\/script>)/s);
  if (!match) throw new Error('Missing RMP profile data');
  const store = JSON.parse(match[1]);
  const teacher = Object.values(store).find(item => item?.__typename === 'Teacher' && item.legacyId === id);
  const school = store[teacher?.school?.__ref];
  if (school?.__typename !== 'School' || school.legacyId !== 13914) throw new Error('Mismatched professor or school');
  const { numRatings: count, avgRating: rating, avgDifficulty: difficulty, wouldTakeAgainPercent: percent } = teacher;
  if (count === 0 && rating === 0 && difficulty === 0) return { count };
  if (!Number.isSafeInteger(count) || count < 1 ||
      ![rating, difficulty].every(n => Number.isFinite(n) && n >= 1 && n <= 5) ||
      !(percent === -1 || (Number.isFinite(percent) && percent >= 0 && percent <= 100))) {
    throw new Error('Invalid RMP scores');
  }
  return { rating, count, difficulty, wouldTakeAgain: percent === -1 ? null : Math.ceil(percent) };
}

const run = promisify(execFile);
const departmentFilter = process.argv.find((arg) => arg.startsWith('--department='))
  ?.split('=')[1].split(',').map(value => value.trim().toUpperCase()).filter(Boolean);

async function requestPage(url) {
  const { stdout } = await run('curl', [
    '-q', '--silent', '--show-error', '--max-time', '20', '--max-filesize', '5000000',
    '--write-out', '\n%{http_code}', url
  ], { maxBuffer: 5100000 });
  return { status: Number(stdout.slice(-3)), html: stdout.slice(0, -4) };
}

export async function refresh(source, { request = requestPage, pause = 1500, concurrency = 1, date = new Date().toISOString().slice(0, 10) } = {}) {
  const { keys, snapshot, url, parse } = source;
  const next = { ...snapshot };
  const missing = [];
  const errors = [];
  const changed = [];
  let checked = 0;
  let streak = 0;
  let attempted = 0;
  if (concurrency > 1) {
    const uniqueKeys = [...new Set(keys)];
    for (let offset = 0; offset < uniqueKeys.length; offset += concurrency) {
      const batch = uniqueKeys.slice(offset, offset + concurrency);
      const results = await Promise.all(batch.map(async key => {
        try {
          const response = await request(url(key));
          return { key, response };
        } catch (error) {
          return { key, error };
        }
      }));
      attempted += batch.length;
      for (const { key, response, error } of results) {
        let status = response?.status;
        try {
          if (error) throw error;
          if (status === 404 && !snapshot[key]) {
            missing.push(key);
            streak = 0;
            continue;
          }
          if (status !== 200) throw new Error('HTTP ' + status);
          const record = parse(response.html, key);
          if (snapshot[key]?.count && record.count === 0) throw new Error('Previously rated profile now has no reviews');
          const previous = snapshot[key];
          if (!previous || !isDeepStrictEqual(previous, { ...record, checkedAt: previous.checkedAt })) changed.push(key);
          next[key] = { ...record, checkedAt: date };
          checked++;
          streak = 0;
        } catch (caught) {
          const label = source.label?.(key) ?? key;
          errors.push(label + ' — ' + caught.message.slice(0, 150));
          if ([401, 403, 429].includes(status) || ++streak >= 5) return { next, checked, changed, missing, errors, attempted };
        }
      }
    }
    return { next, checked, changed, missing, errors, attempted };
  }
  for (const key of new Set(keys)) {
    if (attempted > 0) await delay(pause);
    attempted++;
    let status;
    try {
      const response = await request(url(key));
      status = response.status;
      if (status === 404 && !snapshot[key]) {
        missing.push(key);
        streak = 0;
        continue;
      }
      if (status !== 200) throw new Error('HTTP ' + status);
      const record = parse(response.html, key);
      if (snapshot[key]?.count && record.count === 0) throw new Error('Previously rated profile now has no reviews');
      const previous = snapshot[key];
      if (!previous || !isDeepStrictEqual(previous, { ...record, checkedAt: previous.checkedAt })) changed.push(key);
      next[key] = { ...record, checkedAt: date };
      checked++;
      streak = 0;
    } catch (error) {
      const label = source.label?.(key) ?? key;
      errors.push(label + ' — ' + error.message.slice(0, 150));
      if ([401, 403, 429].includes(status) || ++streak >= 5) break;
    }
  }
  return { next, checked, changed, missing, errors, attempted };
}

export function serialize(name, data) {
  const rows = Object.entries(data).map(([key, value]) => '  ' + JSON.stringify(key) + ': ' + JSON.stringify(value));
  return '// Generated by scripts/refresh-data.mjs\nexport const ' + name + ' = {\n' + rows.join(',\n') + '\n};\n';
}

const sources = {
  grades: {
    keys: Object.values(departmentDefinitions)
      .filter(d => !departmentFilter?.length || departmentFilter.includes(d.id))
      .flatMap(d => d.courses.map(c => c.code)),
    snapshot: grades, url: gradeUrl, parse: parseGrade, file: '../src/grade-snapshot.js'
  },
  ratings: {
    keys: Object.values(profileIds), snapshot: ratings, url: profileUrl, parse: parseRating, file: '../src/ratings-snapshot.js',
    label: id => Object.keys(profileIds).find(name => profileIds[name] === id) + ' (' + id + ')'
  }
};

export function selectedSources(choice, rmpApproval) {
  return Object.keys(sources).filter(name =>
    (choice === 'all' || name === choice) && (name !== 'ratings' || rmpApproval === 'true')
  );
}

async function main() {
  const [choice = 'all', ...flags] = process.argv.slice(2);
  if (!['grades', 'ratings', 'all'].includes(choice) || flags.some(f => f !== '--dry-run' && !f.startsWith('--department=') && !f.startsWith('--concurrency='))) {
    throw new Error('Usage: node scripts/refresh-data.mjs [grades|ratings|all] [--dry-run] [--department=CODE[,CODE...]] [--concurrency=N]');
  }
  const selected = selectedSources(choice, process.env.RMP_AUTOMATION_APPROVED);
  if (choice !== 'grades' && !selected.includes('ratings')) {
    console.warn('RMP skipped. Set RMP_AUTOMATION_APPROVED=true only after receiving permission from Rate My Professors.');
    if (!selected.length) process.exitCode = 1;
  }
  for (const name of selected) {
    const source = sources[name];
    const total = new Set(source.keys).size;
    console.log(`Checking ${total} ${name}${flags.includes('--dry-run') ? ' (dry run)' : ''}…`);
    const concurrency = Number(flags.find(f => f.startsWith('--concurrency='))?.split('=')[1]) || 1;
    const { next, checked, changed, missing, errors, attempted } = await refresh(source, { concurrency, pause: concurrency > 1 ? 0 : 1500 });
    console.log(`
### ${name}
${checked} verified, ${changed.length} new or changed, ${missing.length} unavailable, ${errors.length} errors, ${total - attempted} unattempted.
`);
    if (changed.length) console.log('- New or changed:', changed.map(key => source.label?.(key) ?? key).join(', '));
    if (missing.length) console.log('- Unavailable:', missing.join(', '));
    for (const error of errors) console.warn('-', error);
    if (errors.length || !checked) process.exitCode = 1;
    if (checked && !flags.includes('--dry-run')) {
      const file = new URL(source.file, import.meta.url);
      const temp = fileURLToPath(file) + '.' + process.pid + '.tmp';
      await writeFile(temp, serialize(name, next));
      await rename(temp, file);
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
