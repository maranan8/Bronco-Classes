import https from 'node:https';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { sectionInstructors } from '../src/department-courses.js';

const BASE_URL = 'https://schedule.cpp.edu/';
const requestedTerm = process.argv.find((arg) => arg.startsWith('--term='))?.split('=')[1];
const requestedOutput = process.argv.find((arg) => arg.startsWith('--output='))?.split('=')[1];
const subject = process.argv.find((arg) => arg.startsWith('--subject='))?.split('=')[1]?.toUpperCase() || 'CS';
const allowEmpty = process.argv.includes('--allow-empty');

function request(url, options = {}, body = '') {
  return new Promise((resolve, reject) => {
    const req = https.request(url, {
      ...options,
      headers: {
        'User-Agent': 'BroncoClasses/0.1 (+student course catalog; public schedule import)',
        Accept: 'text/html,application/xhtml+xml',
        ...options.headers
      },
      // schedule.cpp.edu currently presents a certificate chain that Node cannot
      // validate in this environment. This is a read-only public-data importer.
      rejectUnauthorized: false
    }, (response) => {
      let data = '';
      response.setEncoding('utf8');
      response.on('data', (chunk) => { data += chunk; });
      response.on('end', () => resolve({ data, headers: response.headers, status: response.statusCode }));
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

function decodeHtml(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>');
}

function cleanText(value = '') {
  return decodeHtml(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#8211;/g, '–')
    .replace(/&#x2013;/gi, '–')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function field(html, name) {
  const pattern = new RegExp(`<input[^>]+name=["']${name.replaceAll('$', '\\$')}["'][^>]+value=["']([^"']*)["']`, 'i');
  const reversePattern = new RegExp(`<input[^>]+value=["']([^"']*)["'][^>]+name=["']${name.replaceAll('$', '\\$')}["']`, 'i');
  const match = html.match(pattern) || html.match(reversePattern);
  if (!match) throw new Error(`Could not find ${name} in the CPP schedule form.`);
  return decodeHtml(match[1]);
}

function selectedTerm(html) {
  const match = html.match(/<option selected=["']selected["'] value=["']([^"']+)["']>([^<]+)<\/option>/i);
  if (!match) throw new Error('Could not determine the current schedule term.');
  return { id: match[1], name: match[2].trim() };
}

function termName(html, termId) {
  const options = [...html.matchAll(/<option(?: selected=["']selected["'])? value=["']([^"']+)["']>([^<]+)<\/option>/gi)];
  return cleanText(options.find((option) => option[1] === termId)?.[2] || termId);
}

function tableCell(block, label) {
  const pattern = new RegExp(`<th[^>]*>\\s*${label}\\s*</th>\\s*<td[^>]*>([\\s\\S]*?)</td>`, 'i');
  return block.match(pattern)?.[1] || '';
}

function tableValue(block, label) {
  return cleanText(tableCell(block, label));
}

function instructorName(value) {
  const parts = value.split(',').map((part) => part.trim());
  return parts.length === 2 ? `${parts[1]} ${parts[0]}` : value;
}

function parseSections(html) {
  const blocks = html.match(/<li><span class="ClassTitle"[\s\S]*?<\/li>/g) || [];
  return blocks.map((block) => {
    const code = cleanText(block.match(/<span class="ClassTitle"[^>]*><strong>([^<]+)<\/strong>/i)?.[1] || '');
    const section = cleanText(block.match(/<\/span>\s*Section\s*([^<\s]+)/i)?.[1] || '');
    const names = tableCell(block, 'Instructor').split(/<br\s*\/?\s*>/i)
      .map(cleanText).filter(Boolean).map(instructorName);
    const [instructor, ...coInstructors] = new Set(names);
    return {
      code,
      section,
      classNumber: tableValue(block, 'Class Nbr'),
      title: tableValue(block, 'Title'),
      units: Number(tableValue(block, 'Units')),
      instructor,
      ...(coInstructors.length ? { coInstructors } : {}),
      dates: tableValue(block, 'Date'),
      time: tableValue(block, 'Time'),
      location: tableValue(block, 'Building/Room'),
      mode: tableValue(block, 'Compnt./Mode'),
      zeroCostMaterials: /alt="Zero Cost Course Materials"/i.test(block)
    };
  }).filter((section) => section.code && section.instructor);
}

function buildPayload(html, termId) {
  const payload = new URLSearchParams({
    __EVENTTARGET: '',
    __EVENTARGUMENT: '',
    __VIEWSTATE: field(html, '__VIEWSTATE'),
    __VIEWSTATEGENERATOR: field(html, '__VIEWSTATEGENERATOR'),
    __VIEWSTATEENCRYPTED: '',
    __EVENTVALIDATION: field(html, '__EVENTVALIDATION'),
    'ctl00$ContentPlaceHolder1$TermDDL': termId,
    'ctl00$ContentPlaceHolder1$ClassSubject': subject,
    'ctl00$ContentPlaceHolder1$CatalogNumber': '',
    'ctl00$ContentPlaceHolder1$Description': '',
    'ctl00$ContentPlaceHolder1$CourseComponentDDL': 'Any Component',
    'ctl00$ContentPlaceHolder1$CourseAttributeDDL': '',
    'ctl00$ContentPlaceHolder1$CourseCareerDDL': 'Any Career',
    'ctl00$ContentPlaceHolder1$InstModesDDL': 'Any Mode',
    'ctl00$ContentPlaceHolder1$SessionDDL': 'Any Session',
    'ctl00$ContentPlaceHolder1$StartTime': 'ANY',
    'ctl00$ContentPlaceHolder1$EndTime': 'ANY',
    'ctl00$ContentPlaceHolder1$Instructor': '',
    'ctl00$ContentPlaceHolder1$SearchButton': 'Search'
  });
  for (let index = 0; index < 8; index += 1) {
    payload.append(`ctl00$ContentPlaceHolder1$ClassDays$${index}`, 'on');
  }
  return payload.toString();
}

const initial = await request(BASE_URL);
if (initial.status !== 200) throw new Error(`CPP schedule returned HTTP ${initial.status}.`);
const current = selectedTerm(initial.data);
const termId = requestedTerm || current.id;
const payload = buildPayload(initial.data, termId);
const result = await request(BASE_URL, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Content-Length': Buffer.byteLength(payload),
    Cookie: (initial.headers['set-cookie'] || []).map((cookie) => cookie.split(';')[0]).join('; '),
    Referer: BASE_URL
  }
}, payload);

if (result.status !== 200) throw new Error(`CPP schedule search returned HTTP ${result.status}.`);

const sections = parseSections(result.data);
if (!sections.length && !allowEmpty) throw new Error(`CPP returned no ${subject} sections. The page structure may have changed.`);
const byCourse = Object.groupBy
  ? Object.groupBy(sections, (section) => section.code)
  : sections.reduce((grouped, section) => ({ ...grouped, [section.code]: [...(grouped[section.code] || []), section] }), {});
const data = {
  metadata: {
    termId,
    term: termName(initial.data, termId),
    source: BASE_URL,
    retrievedAt: new Date().toISOString()
  },
  courses: byCourse
};
const output = resolve(requestedOutput || 'src/schedule-data.js');
await writeFile(output, `// Generated by scripts/scrape-cpp-schedule.mjs — do not edit by hand.\nexport const scheduleData = ${JSON.stringify(data, null, 2)};\n`);
const uniqueInstructors = new Set(sections.flatMap(sectionInstructors).filter((name) => name !== 'Staff'));
console.log(`Imported ${sections.length} sections across ${Object.keys(byCourse).length} ${subject} courses for ${data.metadata.term}.`);
console.log(`Found ${uniqueInstructors.size} named instructors. Wrote ${output}.`);
