// Minimal, dependency-free Markdown renderer for the static legal texts.
// Supports headings, paragraphs (single newlines become line breaks), bold,
// inline code, links, bare URLs and e-mail addresses, ordered/unordered lists
// and tables. All input is HTML-escaped before any markdown rule is applied.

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

export function renderMarkdown(source, { tableLabel = 'Table' } = {}) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  const toc = [];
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
        out.push(`<h1>${renderInline(heading[2])}</h1>`);
      } else {
        const id = uniqueId(plain);
        if (level === 2) toc.push({ id, text: plain });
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
      const th = head.map((c) => `<th scope="col">${renderInline(c)}</th>`).join('');
      const body = rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
        .join('');
      out.push(
        `<div class="table-scroll" role="region" tabindex="0" aria-label="${escapeHtml(tableLabel)}">` +
          `<table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`
      );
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
    out.push(`<p>${para.map(renderInline).join('<br>')}</p>`);
  }

  return { html: out.join('\n'), toc, title };
}
