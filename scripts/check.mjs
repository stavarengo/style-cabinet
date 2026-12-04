import fs from 'node:fs';
import path from 'node:path';
import {documents, loadGallery, root} from './styles.mjs';

const site = path.join(root, 'site');
const gallery = loadGallery();
const problems = [];
const page = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
const pageFiles = new Set([...page.matchAll(/(?:src|href|content)="(?:https:\/\/stavarengo\.github\.io\/style-cabinet\/)?([\w./-]+\.\w+)"/g)].map(match => match[1]));
const referenced = new Set(['index.html', 'app.js', 'data.js', 'style.css']);
const seen = new Set();

function use(file, owner) {
  referenced.add(file);
  if (!fs.existsSync(path.join(site, file))) problems.push(`${owner}: missing ${file}`);
}

for (const file of pageFiles) use(file, 'index.html');

for (const item of gallery.items) {
  const key = item.category + '/' + item.id;
  if (seen.has(key)) problems.push('duplicate slug ' + key);
  seen.add(key);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.id)) problems.push('bad slug ' + key);
  const category = gallery.categories[item.category];
  const group = category?.groups[item.group];
  if (!group) problems.push(`${key}: unknown group ${item.group}`);
  else if (!category.filters.includes(group.filter || item.kind)) problems.push(`${key}: belongs to no filter`);

  const files = [item.drawn];
  if (item.real) files.push(item.real.image);
  if (item.real && !/^https?:/.test(item.real.sourceUrl)) {
    files.push(item.real.sourceUrl);
    const folder = path.posix.dirname(item.real.sourceUrl);
    const readme = fs.readFileSync(path.join(site, item.real.sourceUrl), 'utf8');
    for (const [, link, src] of readme.matchAll(/\]\(([^)#:]+)\)|src="([^"#:]+)"/g)) files.push(path.posix.join(folder, link || src));
  }
  for (const file of files) {
    if (!file.includes(`/${item.category}/`) || !file.includes(item.id)) problems.push(`${key}: path not named by slug: ${file}`);
    use(file, key);
  }
  const notices = item.real?.notices || [];
  if (/\b(?:MIT|Apache)\b/.test(item.real?.licence) && !notices.length) problems.push(`${key}: ${item.real.licence} credit has no licence text in site/licences/`);
  for (const file of notices) {
    if (!file.startsWith('licences/')) problems.push(`${key}: licence text outside site/licences/: ${file}`);
    use(file, key);
  }
}

for (const key of gallery.favorites) if (!seen.has(key)) problems.push('editor’s pick names no style: ' + key);

function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [path.relative(site, full).split(path.sep).join('/')];
  });
}
for (const file of walk(site)) if (!referenced.has(file)) problems.push('unreferenced ' + file);

for (const [file, generate] of Object.entries(documents)) {
  if (!fs.existsSync(root + file) || fs.readFileSync(root + file, 'utf8') !== generate(gallery)) {
    problems.push(`${file} is out of date: run node scripts/styles.mjs`);
  }
}

for (const problem of problems) console.log(problem);
console.log(problems.length ? `${problems.length} problem(s)` : `ok: ${gallery.items.length} styles, ${referenced.size} files`);
process.exitCode = problems.length ? 1 : 0;
