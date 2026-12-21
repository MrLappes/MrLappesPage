// Minimal, dependency-free Markdown renderer for the static legal texts.
// Supports headings, paragraphs (single newlines become line breaks), bold,
// inline code, links, bare URLs and e-mail addresses, ordered/unordered lists
// and tables. All input is HTML-escaped before any markdown rule is applied.
//
// Besides the full HTML, renderMarkdown returns the document in parts so a
// page can lay it out: the title, the version lines that follow it, the intro
// before the first section and one entry per second-level heading.

const SITE_ORIGIN = 'https://plate-pal.de';

export function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function slugify(text) {
  return (
    text
      .toLowerCase()
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section'
  );
}

function stripInline(text) {
  return text.replace(/\*\*/g, '').replace(/`/g, '');
}

function anchor(rawUrl, labelHtml) {
  // rawUrl is already HTML-escaped (only & and similar are altered).
  const url = rawUrl.replace(/&amp;/g, '&');
  if (/^mailto:/i.test(url)) {
    return `<a href="${escapeHtml(url)}">${labelHtml}</a>`;
  }
  if (!/^https?:\/\//i.test(url)) {
    return labelHtml;
  }
  if (url === SITE_ORIGIN || url.startsWith(`${SITE_ORIGIN}/`)) {
    const path = url.slice(SITE_ORIGIN.length) || '/';
    return `<a href="${escapeHtml(path)}" data-internal="true">${labelHtml}</a>`;
  }
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${labelHtml}</a>`;
}

export function renderInline(raw) {
  const stash = [];
  const keep = (html) => {
    stash.push(html);
    return `\u0000${stash.length - 1}\u0000`;
  };
  let text = escapeHtml(raw);

  text = text.replace(/`([^`]+)`/g, (_, code) => keep(`<code>${code}</code>`));
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) =>
    keep(anchor(url, label))
  );
  text = text.replace(/https?:\/\/[^\s<]+/g, (match) => {
    let url = match;
    let tail = '';
    while (/[.,;:!?)]$/.test(url) && !/&(amp|lt|gt|quot|#39);$/.test(url)) {
      tail = url.slice(-1) + tail;
      url = url.slice(0, -1);
    }
    return keep(anchor(url, url)) + tail;
  });
  text = text.replace(
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
    (mail) => keep(anchor(`mailto:${mail}`, mail))
  );
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // eslint-disable-next-line no-control-regex
  return text.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[Number(i)]);
}

function splitRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

const isTableSep = (line) => /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line);

// Cells carry their column heading (data-label) and a role (index, title or
// field) so a stylesheet can show a wide table as one record per row. The
// explicit ARIA roles keep the table semantics when CSS changes the display.
function renderTable(head, rows, { tableLabel, stackTables }) {
  const labels = head.map((c) => escapeHtml(stripInline(c)));
  const hasIndex = head.length > 2 && /^(#|nr\.?|no\.?)$/i.test(labels[0]);
  const titleCol = hasIndex ? 1 : 0;
  const cellClass = (n) =>
    hasIndex && n === 0 ? 'cell-index' : n === titleCol ? 'cell-title' : 'cell-field';
  const classes = ['legal-table', `cols-${head.length}`];
  if (hasIndex) classes.push('has-index');
  if (stackTables || head.length >= RECORDS_MIN_COLS) classes.push('is-records');
  const th = head
    .map((c) => `<th scope="col" role="columnheader">${renderInline(c)}</th>`)
    .join('');
  const body = rows
    .map((r) => {
      const cells = r
        .map(
          (c, n) =>
            `<td role="cell" class="${cellClass(n)}" data-label="${labels[n] || ''}">${renderInline(c)}</td>`
        )
        .join('');
      return `<tr role="row">${cells}</tr>`;
    })
    .join('');
  return (
    `<div class="table-scroll" role="region" tabindex="0" aria-label="${escapeHtml(tableLabel)}">` +
    `<table role="table" class="${classes.join(' ')}"><thead role="rowgroup"><tr role="row">${th}</tr></thead>` +
    `<tbody role="rowgroup">${body}</tbody></table></div>`
  );
}

// Tables with at least this many columns do not fit a reading column and are
// always marked as records.
const RECORDS_MIN_COLS = 5;

export function renderMarkdown(source, { tableLabel = 'Table', stackTables = false } = {}) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  const toc = [];
  const marks = [];
  let titleHtml = '';
  let titleAt = -1;
  let meta = [];
  let metaAt = -1;
  const usedIds = new Map();
  let title = '';
  let i = 0;

  const uniqueId = (text) => {
    const base = slugify(text);
    const n = usedIds.get(base) || 0;
    usedIds.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    const heading = /^(#{1,4})\s+(.*?)\s*#*\s*$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const plain = stripInline(heading[2]);
      if (level === 1 && !title) {
        title = plain;
        titleHtml = renderInline(heading[2]);
        titleAt = out.length;
        out.push(`<h1>${titleHtml}</h1>`);
      } else {
        const id = uniqueId(plain);
        if (level === 2) {
          toc.push({ id, text: plain });
          marks.push(out.length);
        }
        out.push(`<h${level} id="${id}">${renderInline(heading[2])}</h${level}>`);
      }
      i++;
      continue;
    }

    if (line.trim().startsWith('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      out.push(renderTable(head, rows, { tableLabel, stackTables }));
      continue;
    }

    const listMatch = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(line);
    if (listMatch) {
      const ordered = /\d/.test(listMatch[2]);
      const items = [];
      while (i < lines.length) {
        const m = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(lines[i]);
        if (m && /\d/.test(m[2]) === ordered) {
          items.push(m[3]);
          i++;
        } else if (lines[i].trim() && /^\s{2,}\S/.test(lines[i]) && items.length) {
          items[items.length - 1] += ` ${lines[i].trim()}`;
          i++;
        } else {
          break;
        }
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map((t) => `<li>${renderInline(t)}</li>`).join('')}</${tag}>`);
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^#{1,4}\s/.test(lines[i]) &&
      !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) &&
      !lines[i].trim().startsWith('|')
    ) {
      para.push(lines[i].trim());
      i++;
    }
    // The version lines directly below the title ("Version … / German version: …").
    if (titleAt === out.length - 1 && /^Version\b/.test(para[0])) {
      meta = para.map(renderInline);
      metaAt = out.length;
    }
    out.push(`<p>${para.map(renderInline).join('<br>')}</p>`);
  }

  const bodyStart = Math.max(titleAt, metaAt) + 1;
  const firstMark = marks.length ? marks[0] : out.length;
  const intro = out.slice(Math.min(bodyStart, firstMark), firstMark).join('\n');
  const sections = toc.map((entry, n) => ({
    ...entry,
    html: out.slice(marks[n] + 1, n + 1 < marks.length ? marks[n + 1] : out.length).join('\n')
  }));

  return { html: out.join('\n'), toc, title, titleHtml, meta, intro, sections };
}
