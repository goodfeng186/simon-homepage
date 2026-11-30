import { useMemo, type ReactNode } from 'react';
import { anchorForPlanHeading } from '../data/planChapters';
import { DocBlock, parseDocument } from '../lib/markdownDoc';

function RichText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex}>
          {lineIndex > 0 && <br />}
          <RichLine text={line} />
        </span>
      ))}
    </>
  );
}

function RichLine({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*\n]+\*\*|`[^`\n]+`)/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-slate-900 dark:text-white">
          {token.slice(2, -2)}
        </strong>
      );
    } else {
      nodes.push(
        <code key={key} className="font-mono text-[0.92em] text-cyan-700 dark:text-cyan-300">
          {token.slice(1, -1)}
        </code>
      );
    }
    key += 1;
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

function headingTag(level: number): 'h1' | 'h2' | 'h3' | 'h4' {
  if (level <= 1) return 'h1';
  if (level === 2) return 'h2';
  if (level === 3) return 'h3';
  return 'h4';
}

const HEADING_CLASS = [
  '',
  'scroll-mt-28 text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 first:mt-0',
  'scroll-mt-28 text-xl sm:text-2xl font-bold tracking-tight mt-12 mb-3 pt-8 border-t border-slate-200 dark:border-white/10 text-cyan-800 dark:text-cyan-200',
  'scroll-mt-28 text-lg font-semibold mt-8 mb-2',
  'scroll-mt-28 text-base font-semibold mt-6 mb-2 text-slate-800 dark:text-slate-100',
];

function cellTight(text: string): string {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (!flat || flat.includes('\n') || flat.length > 16) return '';
  return 'whitespace-nowrap';
}

function DocTable({ block }: { block: Extract<DocBlock, { type: 'table' }> }) {
  if (block.header.length === 0 && block.body.length === 0) return null;
  const headerKey = block.header.join('|');
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
      <table className="w-full min-w-[36rem] border-collapse text-left text-xs sm:text-sm">
        {block.caption && (
          <caption className="px-3 py-2.5 text-left text-sm font-semibold bg-slate-100 dark:bg-white/[0.04] text-slate-900 dark:text-white">
            <RichText text={block.caption} />
          </caption>
        )}
        {block.header.some(Boolean) && (
          <thead>
            <tr>
              {block.header.map((cell, index) => (
                <th
                  key={index}
                  className={`px-3 py-2.5 align-top font-semibold border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-800 dark:text-slate-100 ${cellTight(cell)}`}
                >
                  <RichText text={cell} />
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {block.body.map((row, rowIndex) => {
            const repeated = row.join('|') === headerKey;
            return (
              <tr
                key={rowIndex}
                className={
                  repeated
                    ? 'bg-slate-100/80 dark:bg-white/[0.04]'
                    : 'odd:bg-white even:bg-slate-50/70 dark:odd:bg-transparent dark:even:bg-white/[0.02]'
                }
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-3 py-2 align-top border-b border-slate-100 dark:border-white/5 leading-relaxed text-slate-700 dark:text-slate-300 ${cellTight(cell)}`}
                  >
                    <RichText text={cell} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function MarkdownDoc({ source }: { source: string }) {
  const blocks = useMemo(() => parseDocument(source), [source]);
  const outline = useMemo(() => {
    const items: { id: string; level: number; text: string }[] = [];
    let count = 0;
    for (const block of blocks) {
      if (block.type !== 'heading' || block.level > 2) continue;
      items.push({
        id: anchorForPlanHeading(block.level, block.text) ?? `plan-h-${count}`,
        level: block.level,
        text: block.text,
      });
      count += 1;
    }
    return items;
  }, [blocks]);

  let headingCursor = 0;

  return (
    <div className="space-y-2">
      {outline.length > 0 && (
        <details className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] px-4 py-3">
          <summary className="cursor-pointer text-sm font-semibold text-slate-800 dark:text-slate-100">
            章节目录
          </summary>
          <ol className="mt-3 max-h-72 overflow-y-auto space-y-1.5 pr-1">
            {outline.map((item) => (
              <li key={item.id} className={item.level === 2 ? 'pl-4' : ''}>
                <a
                  href={`#${item.id}`}
                  className="text-sm text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ol>
        </details>
      )}

      <article>
        {blocks.map((block, index) => {
          if (block.type === 'heading') {
            const id =
              block.level <= 2
                ? anchorForPlanHeading(block.level, block.text) ?? `plan-h-${headingCursor}`
                : undefined;
            if (block.level <= 2) headingCursor += 1;
            const Tag = headingTag(block.level);
            return (
              <Tag key={index} id={id} className={HEADING_CLASS[Math.min(block.level, 4)]}>
                <RichText text={block.text} />
              </Tag>
            );
          }
          if (block.type === 'list') {
            return (
              <ul key={index} className="my-4 space-y-2.5">
                {block.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span className="shrink-0 font-mono text-[12px] leading-6 text-cyan-700 dark:text-cyan-400">
                      {item.marker}
                    </span>
                    <span className="min-w-0">
                      <RichText text={item.text} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          }
          if (block.type === 'table') return <DocTable key={index} block={block} />;
          return (
            <p
              key={index}
              className="my-3 text-sm sm:text-[15px] leading-7 text-slate-700 dark:text-slate-300"
            >
              <RichText text={block.text} />
            </p>
          );
        })}
      </article>
    </div>
  );
}
