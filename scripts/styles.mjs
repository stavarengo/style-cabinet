import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

export const root = fileURLToPath(new URL('..', import.meta.url));
const siteUrl = 'https://stavarengo.github.io/style-cabinet/';

export function loadGallery() {
  const context = {};
  vm.runInNewContext(fs.readFileSync(root + 'site/data.js', 'utf8') + ';this.gallery = gallery;', context);
  return context.gallery;
}

function styleLine(entry) {
  const period = entry.era || entry.period;
  const description = entry.desc || entry.note;
  const images = [entry.real && `[real image](${siteUrl}${entry.real.image})`, `[drawing](${siteUrl}${entry.drawn})`].filter(Boolean);
  return `- [${entry.name}](${siteUrl}#${entry.category}/${entry.id})` +
    (period ? ` (${period})` : '') +
    (description ? `: ${description}` : '') +
    ` ${images.join(' · ')}`;
}

export function catalogue({categories, items}) {
  const lines = [
    '# Styles',
    '',
    `Every style in [Style Cabinet](${siteUrl}), generated from \`site/data.js\` by \`node scripts/styles.mjs\`. Each name links to the style on the site.`
  ];
  for (const [key, category] of Object.entries(categories)) {
    lines.push('', `## ${category.title}`);
    for (const [id, group] of Object.entries(category.groups)) {
      const entries = items.filter(entry => entry.category === key && entry.group === id);
      if (!entries.length) continue;
      lines.push('', `### ${group.title}`, '');
      if (group.period) lines.push(group.period, '');
      lines.push(...entries.map(styleLine));
    }
  }
  return lines.join('\n') + '\n';
}

function creditLine({name, real}) {
  const title = real.sourceTitle.replace(/[\[\]\\]/g, '\\$&');
  const url = /^https?:/.test(real.sourceUrl) ? real.sourceUrl : 'site/' + real.sourceUrl;
  const licence = real.licenceUrl ? `[${real.licence}](${real.licenceUrl})` : real.licence;
  const cropped = /^CC BY/.test(real.licence) && 'cropped';
  const author = real.author && (real.kind === 'rendered-example' ? 'uses ' : '') + real.author;
  const notices = real.notices && 'Licence text: ' + real.notices.map(file => `[${file.split('/').slice(1, -1).join('/')}](site/${file})`).join(', ');
  return '- ' + [name, `[${title}](${url})`, author, licence, cropped, notices].filter(Boolean).join(' · ');
}

function credits({categories, items}) {
  const published = items.filter(item => item.real);
  const lines = [
    '# Image credits',
    '',
    'Most images listed here are screenshots or reproductions of other people’s work, shown as design references. They have been cropped, resized and converted to WebP. They keep their own rights and terms and fall outside the repository’s MIT licence. Where a licence is listed, it is the licence of the project or work shown and covers that project’s own material. Logos, badges and other third-party material that appear in a screenshot keep their own terms.',
    '',
    'Entries that link to `site/examples/` are renders of sample READMEs made for this site, and the repository’s MIT licence covers them. An author and licence listed on one of those apply to a photo, badge or banner the sample uses, not to the render.',
    '',
    'Where an MIT or Apache-2.0 licence is listed, the credit links to a copy of that licence text in `site/licences/`, taken unchanged from the source repository.',
    '',
    '## Share-alike images',
    '',
    'The cropped versions of the following images are offered under the same Creative Commons licences as the originals.',
    ''
  ];
  for (const {name, real} of published) {
    if (/^CC .*\bSA\b/.test(real.licence)) {
      lines.push(`- ${name} · ${real.sourceTitle} · [${real.licence}](${real.licenceUrl})`);
    }
  }
  for (const [key, category] of Object.entries(categories)) {
    lines.push('', `## ${category.title}`, '', ...published.filter(item => item.category === key).map(creditLine));
  }
  return lines.join('\n') + '\n';
}

export const documents = {'STYLES.md': catalogue, 'CREDITS.md': credits};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const gallery = loadGallery();
  for (const [file, generate] of Object.entries(documents)) fs.writeFileSync(root + file, generate(gallery));
}
