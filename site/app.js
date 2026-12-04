const {categories, items, directory, favorites} = gallery;
const repository = 'https://github.com/stavarengo/style-cabinet';
const $ = selector => document.querySelector(selector);
const siteUrl = $('link[rel=canonical]').href;
const tabs = $('#categories');
const filters = $('#filters');
const imageModeControl = $('#image-mode');
const featured = $('#featured');
const featuredEntry = findEntry('ui', 'museumcore');
const query = $('#query');
const total = $('#total');
const groups = $('#groups');
const empty = $('#empty');
const dialog = $('#dialog');
const detail = $('#detail');
const related = dialog.querySelector('.related');
const previous = $('#previous');
const next = $('#next');
const close = dialog.querySelector('.close');
const pageTitle = document.title;
let category = 'all';
let filter = '';
let activeEntry;
let visible = [];
const imageModeKey = 'style-cabinet-image-mode';
let imageMode = 'real';
try {
  if (localStorage.getItem(imageModeKey) === 'drawn') imageMode = 'drawn';
} catch {}

function findEntry(key, id) {
  return items.find(entry => entry.category === key && entry.id === id);
}

function groupOf(entry) {
  return categories[entry.category].groups[entry.group];
}

function filterOf(entry) {
  return groupOf(entry).filter || entry.kind;
}

function el(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function button(label) {
  const node = el('button', '', label);
  node.type = 'button';
  return node;
}

function sourceLink({url, label}) {
  const link = el('a', '', label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function drawing(entry, inDialog = false) {
  const img = el('img');
  img.width = 480;
  img.height = 340;
  img.alt = inDialog ? 'Drawing of ' + entry.name : '';
  if (!inDialog) img.loading = 'lazy';
  img.src = entry.drawn;
  return img;
}

function thumbnail(entry) {
  if (imageMode === 'drawn' || !entry.real) return drawing(entry);
  const img = el('img');
  img.width = 480;
  img.height = 340;
  img.alt = '';
  img.loading = 'lazy';
  img.addEventListener('error', () => img.replaceWith(drawing(entry)), {once: true});
  img.src = entry.real.image;
  return img;
}

function card(entry) {
  const tile = button();
  tile.className = 'tile';
  tile.dataset.entry = entry.id;
  const thumb = el('span', 'thumb');
  thumb.append(thumbnail(entry));
  tile.append(thumb, el('span', 'card-name', entry.name));
  const meta = [entry.kind, entry.era || entry.period || entry.note].filter(Boolean).join(' · ');
  if (meta) tile.append(el('span', 'card-meta', meta));
  if (imageMode === 'real' && entry.real?.kind === 'rendered-example') tile.append(el('span', 'image-kind', 'Example render'));
  return tile;
}

function updateImageMode() {
  for (const node of imageModeControl.children) node.setAttribute('aria-pressed', String(node.value === imageMode));
  featured.querySelector('img').replaceWith(thumbnail(featuredEntry));
}

const searchable = new Map(items.map(entry => [
  entry,
  [
    entry.name, entry.desc, entry.note, entry.era, entry.period, entry.kind, groupOf(entry).title,
    entry.sample, entry.basis, entry.url, categories[entry.category].title,
    ...(entry.links || []).flatMap(link => [link.label, link.url])
  ].join(' ').toLowerCase()
]));

function render() {
  const term = query.value.trim().toLowerCase();
  const scope = category === 'all' ? items : items.filter(entry => entry.category === category);
  const found = scope.filter(entry => (!filter || filterOf(entry) === filter) && searchable.get(entry).includes(term));
  const styles = found.length === scope.length ? `${scope.length} styles` : `${found.length} of ${scope.length} styles`;
  const realCount = found.filter(entry => entry.real).length;
  total.textContent = `${styles} · ${realCount} with a real image`;
  groups.replaceChildren();
  visible = [];
  empty.hidden = found.length > 0;

  for (const [key, config] of Object.entries(categories)) {
    const matches = found.filter(entry => entry.category === key);
    if (!matches.length) continue;
    const collection = el('section', 'category');
    collection.dataset.category = key;
    if (category === 'all') collection.append(el('h2', 'category-title', config.title));

    for (const [id, info] of Object.entries(config.groups)) {
      const entries = matches.filter(entry => entry.group === id);
      if (!entries.length) continue;
      visible.push(...entries);
      const section = el('section', 'group');
      const heading = el(category === 'all' ? 'h3' : 'h2', 'group-title', info.title);
      heading.append(el('span', 'group-count', String(entries.length)));
      section.append(heading);
      if (info.note || info.period) section.append(el('p', 'group-note', info.note || info.period));
      const grid = el('div', 'grid');
      grid.append(...entries.map(card));
      section.append(grid);
      collection.append(section);
    }
    groups.append(collection);
  }
  for (const node of tabs.children) node.setAttribute('aria-pressed', String(node.dataset.category === category));
  for (const node of filters.children) node.setAttribute('aria-pressed', String(node.dataset.filter === filter));
}

function chooseCategory(key) {
  category = key;
  filter = '';
  filters.replaceChildren();
  filters.hidden = key === 'all';
  if (!filters.hidden) {
    for (const label of ['', ...categories[key].filters]) {
      const node = button(label || 'All styles');
      node.dataset.filter = label;
      node.addEventListener('click', () => {
        filter = label;
        render();
      });
      filters.append(node);
    }
  }
  render();
}

for (const [key, label] of [['all', 'All'], ...Object.entries(categories).map(([id, config]) => [id, config.title])]) {
  const node = button(label);
  node.dataset.category = key;
  const count = key === 'all' ? items.length : items.filter(entry => entry.category === key).length;
  node.append(el('span', 'tab-count', String(count)));
  node.addEventListener('click', () => chooseCategory(key));
  tabs.append(node);
}

function showDialog(title, ...nodes) {
  document.title = title + ' · ' + pageTitle;
  detail.replaceChildren(...nodes);
  detail.querySelector('h2').id = 'dialog-title';
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function imageCredit(real) {
  const credit = el('figcaption', 'image-credit');
  if (real.kind === 'rendered-example') credit.append(el('span', 'image-kind', 'Example render'));
  credit.append('Source ', sourceLink({url: real.sourceUrl, label: real.sourceTitle}));
  if (real.author) credit.append((real.kind === 'rendered-example' ? ' · uses ' : ' · by ') + real.author);
  if (real.licence) credit.append(' · ', real.licenceUrl ? sourceLink({url: real.licenceUrl, label: real.licence}) : real.licence);
  if (/^CC BY/.test(real.licence)) credit.append(' · cropped');
  if (real.notices) {
    credit.append(' · Licence text: ');
    real.notices.forEach((file, index) => credit.append(index ? ', ' : '', sourceLink({url: file, label: file.split('/').slice(1, -1).join('/')})));
  }
  return credit;
}

function detailPlate(entry) {
  const plate = el('div', 'detail-plate');
  const {real} = entry;
  if (!real) {
    plate.append(drawing(entry, true));
    return plate;
  }

  const figure = el('figure', 'real-preview');
  const fullSize = sourceLink({url: real.image});
  fullSize.setAttribute('aria-label', 'Open full-size image of ' + entry.name);
  const img = el('img');
  img.alt = entry.name;
  img.src = real.image;
  fullSize.append(img);
  figure.append(fullSize, imageCredit(real));

  const original = el('figure', 'drawing-preview');
  original.append(drawing(entry, true), el('figcaption', '', 'Drawing'));
  plate.append(figure, original);
  return plate;
}

function copyLinkButton() {
  const node = button('Copy link');
  node.className = 'text-button copy-link';
  node.addEventListener('click', async () => {
    const link = location.protocol === 'file:' ? siteUrl + location.hash : location.href;
    try {
      await navigator.clipboard.writeText(link);
      node.textContent = 'Link copied';
    } catch {
      prompt('Copy this link', link);
    }
  });
  return node;
}

function siblingsOf(entry) {
  return visible.includes(entry) ? visible : items.filter(item => item.category === entry.category);
}

function showEntry(entry) {
  activeEntry = entry;
  const config = categories[entry.category];
  const group = groupOf(entry);
  const copy = el('article', 'copy');
  const metadata = [config.title, entry.kind || group.title, entry.era || entry.period || group.period].filter(Boolean);
  if (entry.number) metadata.push('No. ' + entry.number);
  copy.append(el('p', 'detail-meta', metadata.join(' · ')), el('h2', '', entry.name), copyLinkButton());
  if (entry.desc || entry.note) copy.append(el('p', '', entry.desc || entry.note));
  if (entry.desc && entry.note) copy.append(el('p', 'note', entry.note));
  if (entry.basis) copy.append(el('h3', '', 'Dating the example'), el('p', '', entry.basis));

  const links = entry.url ? [{url: entry.url, label: 'Explore the source'}] : [];
  for (const link of entry.links || []) links.push({url: link.url, label: link.label || new URL(link.url).hostname});
  if (links.length) {
    const list = el('ul', 'source-links');
    for (const link of links) {
      const item = el('li');
      item.append(sourceLink(link));
      list.append(item);
    }
    copy.append(el('h3', '', group.linksTitle || 'Examples and sources'), list);
  }
  const siblings = siblingsOf(entry);
  previous.disabled = entry === siblings[0];
  next.disabled = entry === siblings.at(-1);
  related.hidden = false;
  showDialog(entry.name, detailPlate(entry), copy);
}

function paragraph(...nodes) {
  const node = el('p');
  node.append(...nodes);
  return node;
}

function showAbout() {
  related.hidden = true;
  const copy = el('article', 'copy about');
  copy.append(
    el('h2', '', 'About'),
    el('p', '', 'This is my personal reference of design styles: README layouts, interface aesthetics and GitHub profiles. When I have a look in mind but not its name, I find it here and give my coding agent the link to the entry.'),
    el('p', '', 'Drawn shows an illustration made for this site. Real shows a reference image where one is available and the drawing everywhere else. Open a style to see the image credit and source. Cards marked Example render show a sample README written for this site.'),
    paragraph(
      'Most real images show other people’s work, cropped and resized. They keep their own rights and terms, and the MIT License of this repository does not cover them. A licence named in a credit is the source’s own and covers only the source’s own material. If one of them is yours and you want it removed or credited differently, ',
      sourceLink({url: repository + '/issues', label: 'open an issue'}),
      '.'
    ),
    paragraph(
      'Every style is also listed as plain text in ',
      sourceLink({url: repository + '/blob/main/STYLES.md', label: 'STYLES.md'}),
      ', and every image credit in ',
      sourceLink({url: repository + '/blob/main/CREDITS.md', label: 'CREDITS.md'}),
      '.'
    ),
    el('h3', '', 'README.md'),
    el('p', '', 'A README can have a visual treatment, an information structure and a profile format at the same time. Each card isolates one choice you can borrow.'),
    el('p', '', 'The emerging patterns are conventions tied to recent tools or publishing practices. Their order does not measure popularity. The established styles follow the dates of their examples or enabling features, newest first. Open a card for its dating note.'),
    el('h3', '', 'UI aesthetics'),
    el('p', '', 'The historical collection runs from newer to older influences. Dates are approximate and refer to a style’s visual roots, adoption or revival. This site itself uses Museumcore: specimen plates, archival labels and serif type.'),
    el('h3', '', 'GitHub profiles'),
    el('p', '', 'The trends reflect recent experimentation, not measured adoption across GitHub. Historical dates are approximate periods in which a pattern appeared in profile READMEs. The further aesthetics are transferable styles with little GitHub-specific evidence.'),
    el('p', '', 'The links open real profiles, working demos, rendered templates or galleries.'),
    el('h3', '', 'GitHub profile galleries')
  );
  const list = el('ul', 'directory');
  for (const link of directory) {
    const item = el('li');
    item.append(sourceLink(link), el('p', '', link.desc + ' ' + link.note));
    list.append(item);
  }
  const picks = favorites.map(key => {
    const link = el('a', '', findEntry(...key.split('/')).name);
    link.href = '#' + key;
    link.addEventListener('click', event => {
      event.preventDefault();
      history.replaceState(history.state, '', link.hash);
      route();
    });
    return link;
  });
  copy.append(list, el('h3', '', 'Editor’s picks for 2026'), paragraph(...picks.flatMap((link, index) => index ? [', ', link] : [link]), '.'));
  showDialog('About', copy);
}

function routeTarget() {
  let hash;
  try {
    hash = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  if (hash === 'about') return 'about';
  const [key, id] = hash.split('/');
  return findEntry(key, id);
}

function route() {
  const target = routeTarget();
  if (target === 'about') showAbout();
  else if (target) showEntry(target);
  else if (dialog.open) dialog.close();
}

function open(hash) {
  history.pushState({fromPage: true}, '', '#' + hash);
  route();
}

function step(direction) {
  const focused = document.activeElement;
  const siblings = siblingsOf(activeEntry);
  const neighbor = siblings[siblings.indexOf(activeEntry) + direction];
  if (neighbor) {
    history.replaceState(history.state, '', `#${neighbor.category}/${neighbor.id}`);
    showEntry(neighbor);
  }
  if (focused.disabled) (direction < 0 ? next : previous).focus();
}

groups.addEventListener('click', event => {
  const tile = event.target.closest('[data-entry]');
  if (tile) open(tile.closest('[data-category]').dataset.category + '/' + tile.dataset.entry);
});
featured.addEventListener('click', () => open('ui/' + featuredEntry.id));
imageModeControl.addEventListener('click', event => {
  const choice = event.target.closest('button');
  if (!choice || choice.value === imageMode) return;
  imageMode = choice.value;
  try {
    localStorage.setItem(imageModeKey, imageMode);
  } catch {}
  updateImageMode();
  render();
});
$('#about').addEventListener('click', () => open('about'));
query.addEventListener('input', render);
$('#reset').addEventListener('click', () => {
  filter = '';
  query.value = '';
  render();
  query.focus();
});
previous.addEventListener('click', () => step(-1));
next.addEventListener('click', () => step(1));
close.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  document.title = pageTitle;
  if (!routeTarget()) return;
  if (history.state?.fromPage) history.back();
  else history.replaceState(null, '', location.pathname + location.search);
});
window.addEventListener('popstate', route);
updateImageMode();
chooseCategory('all');
route();
