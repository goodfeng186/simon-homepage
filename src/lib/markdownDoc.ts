export interface DocListItem {
  marker: string;
  text: string;
}

export type DocBlock =
  | { type: 'heading'; level: number; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: DocListItem[] }
  | { type: 'table'; caption?: string; header: string[]; body: string[][] };

const CLASSIFICATION_LINE = /^密级\s*[:：]/;

function decodeEntities(value: string): string {
  return value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"');
}

function stripImages(value: string): string {
  return value.replace(/!\[[^\]]*\]\([^)]*\)/g, '');
}

function cleanInlineHtml(value: string): string {
  const withMarks = value
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?(strong|b)>/gi, '**')
    .replace(/<[^>]+>/g, '');
  return decodeEntities(stripImages(withMarks)).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function cleanCell(raw: string): string {
  const hadImage = /!\[[^\]]*\]\(/.test(raw);
  const text = cleanInlineHtml(raw).trim();
  if (text) return text;
  return hadImage ? '—' : '';
}

function matchList(line: string): { marker: string; text: string } | null {
  const patterns = [
    /^[-*]\s+/,
    /^\d+[.、．]\s+/,
    /^\d+(?:\.\d+)+\s+/,
    /^\d+(?:\.\d+)+(?=[\u4e00-\u9fff“"【\[《])/,
    /^\d+[）)]\.?\s*/,
    /^[a-z](?:\.\d+)+\s+/,
    /^[a-z][.、．]\s*/,
  ];
  for (const pattern of patterns) {
    const matched = pattern.exec(line);
    if (!matched) continue;
    const text = stripImages(line.slice(matched[0].length)).trim();
    if (!text) return null;
    return { marker: matched[0].trim(), text };
  }
  return null;
}

function isSeparatorRow(line: string): boolean {
  const cells = splitRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell.replace(/\s/g, '')));
}

function splitRow(line: string): string[] {
  let value = line.trim();
  if (value.startsWith('|')) value = value.slice(1);
  if (value.endsWith('|')) value = value.slice(0, -1);
  return value.split('|').map((cell) => cell.trim());
}

function parseMarkdownTable(lines: string[]): DocBlock {
  const rows = lines
    .filter((line) => !isSeparatorRow(line))
    .map((line) => splitRow(line).map((cell) => cleanCell(cell)));
  if (rows.length === 0) return { type: 'table', header: [], body: [] };
  const [header, ...body] = rows;
  const width = Math.max(header.length, ...body.map((row) => row.length));
  const pad = (row: string[]) => Array.from({ length: width }, (_, index) => row[index] ?? '');
  return {
    type: 'table',
    header: pad(header),
    body: body.map(pad).filter((row) => row.some((cell) => cell && cell !== '—')),
  };
}

function parseHtmlTable(html: string): DocBlock {
  const rowMatches = [...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
  const rows = rowMatches
    .map((row) =>
      [...row[1].matchAll(/<td\b([^>]*)>([\s\S]*?)<\/td>/gi)].map((cell) => cleanCell(cell[2]))
    )
    .filter((row) => row.some((cell) => cell && cell !== '—'));

  if (rows.length === 0) return { type: 'table', header: [], body: [] };

  let caption: string | undefined;
  let rest = rows;
  if (rows[0].length === 1 && rows.length > 1) {
    caption = rows[0][0];
    rest = rows.slice(1);
  }
  const [header, ...body] = rest;
  const width = Math.max(header.length, ...body.map((row) => row.length), 1);
  const pad = (row: string[]) => Array.from({ length: width }, (_, index) => row[index] ?? '');
  return { type: 'table', caption, header: pad(header), body: body.map(pad) };
}

function nextContentIndex(lines: string[], start: number): number {
  let index = start;
  while (index < lines.length && !lines[index].trim()) index += 1;
  return index;
}

export function parseDocument(markdown: string): DocBlock[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: DocBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();

    if (!line || CLASSIFICATION_LINE.test(line) || line === '内部文件') {
      index += 1;
      continue;
    }

    if (line.startsWith('<table')) {
      const chunk = [lines[index]];
      index += 1;
      while (index < lines.length && !chunk.join('\n').toLowerCase().includes('</table>')) {
        chunk.push(lines[index]);
        index += 1;
      }
      blocks.push(parseHtmlTable(chunk.join('\n')));
      continue;
    }

    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    if (heading) {
      const text = stripImages(heading[2]).trim();
      if (text) blocks.push({ type: 'heading', level: heading[1].length, text });
      index += 1;
      continue;
    }

    if (/^!\[[^\]]*\]\([^)]*\)\s*$/.test(line)) {
      index += 1;
      continue;
    }

    if (line.startsWith('|')) {
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        tableLines.push(lines[index].trim());
        index += 1;
      }
      blocks.push(parseMarkdownTable(tableLines));
      continue;
    }

    const listed = matchList(line);
    if (listed) {
      const items: DocListItem[] = [];
      while (index < lines.length) {
        const current = lines[index].trim();
        if (!current) {
          const ahead = nextContentIndex(lines, index);
          if (ahead === index + 1 && ahead < lines.length && matchList(lines[ahead].trim())) {
            index = ahead;
            continue;
          }
          break;
        }
        const item = matchList(current);
        if (!item) break;
        items.push(item);
        index += 1;
      }
      if (items.length) blocks.push({ type: 'list', items });
      continue;
    }

    const text = stripImages(line).trim();
    if (text) blocks.push({ type: 'p', text });
    index += 1;
  }

  return blocks;
}

export function documentPlainText(blocks: DocBlock[]): string {
  return blocks
    .map((block) => {
      if (block.type === 'heading' || block.type === 'p') return block.text;
      if (block.type === 'list') return block.items.map((item) => `${item.marker} ${item.text}`).join('\n');
      return [block.caption, block.header.join(' '), ...block.body.map((row) => row.join(' '))]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');
}
