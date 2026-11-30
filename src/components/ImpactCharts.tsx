import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { IMPACT_DIMENSIONS, ImpactMetric, Lang, VISUAL_SHOWCASES } from '../data/profile';
import { Magnetic, prefersReducedMotion, scrollToWork } from '../lib/motion';

interface ImpactChartsProps {
  lang: Lang;
}

const WORK_BY_ID = Object.fromEntries(VISUAL_SHOWCASES.map((item) => [item.id, item]));

function textOf(lang: Lang) {
  return (obj: { zh: string; en: string }) => obj[lang];
}

function parseFigure(text: string): number | null {
  const match = text.replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const value = Number(match[0]);
  return Number.isFinite(value) ? value : null;
}

function renderFigure(template: string, value: number): string {
  const grouped = /,\d{3}/.test(template);
  const rendered = grouped ? Math.round(value).toLocaleString('en-US') : String(Math.round(value));
  return template.replace(/-?\d[\d,]*(?:\.\d+)?/, rendered);
}

function deltaPercent(text: string): number {
  const match = text.match(/(\d+(?:\.\d+)?)\s*%/);
  if (!match) return 0;
  return Math.max(0, Math.min(100, Number(match[1])));
}

function useCountedFigure(
  template: string,
  from: number | null,
  to: number | null,
  run: boolean,
  delay = 0
) {
  const reduce = prefersReducedMotion();
  const [text, setText] = useState(template);

  useEffect(() => {
    if (!run || reduce || from == null || to == null) {
      setText(template);
      return;
    }
    setText(renderFigure(template, from));
    let frame = 0;
    const duration = 760;
    const step = (started: number) => (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (progress >= 1) setText(template);
      else setText(renderFigure(template, Math.round(from + (to - from) * eased)));
      if (progress < 1) frame = requestAnimationFrame(step(started));
    };
    const timer = window.setTimeout(() => {
      frame = requestAnimationFrame(step(performance.now()));
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [run, from, to, template, reduce, delay]);

  return text;
}

function MetricNote({
  lang,
  metric,
  open,
  onToggle,
}: {
  lang: Lang;
  metric: ImpactMetric;
  open: boolean;
  onToggle: () => void;
}) {
  const t = textOf(lang);
  const work = WORK_BY_ID[metric.workId];
  return (
    <>
      <button type="button" className="metric-more" aria-expanded={open} onClick={onToggle}>
        {open ? (lang === 'zh' ? '收起' : 'Hide') : lang === 'zh' ? '说明' : 'Note'}
      </button>
      <div className="metric-note">
        <div className="overflow-hidden">
          <div className="px-4 pb-4 pt-1">
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{t(metric.attribution)}</p>
            {work && (
              <div className="mt-2 font-mono text-[11px] text-cyan-700 dark:text-cyan-300">{t(work.tag)}</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function PairVisual({
  metric,
  lang,
  shown,
  delay,
}: {
  metric: ImpactMetric;
  lang: Lang;
  shown: boolean;
  delay: number;
}) {
  const t = textOf(lang);
  const before = metric.before ? t(metric.before) : '';
  const after = t(metric.after);
  const from = metric.before ? parseFigure(before) : null;
  const to = parseFigure(after);
  const live = useCountedFigure(after, from, to, shown, delay);
  const trend = from != null && to != null && to < from ? 'down' : 'up';

  return (
    <div className="mt-4">
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          <div className="font-mono text-sm text-slate-400 dark:text-slate-500">{before}</div>
          <div className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-slate-400">
            {lang === 'zh' ? '改善前' : 'Before'}
          </div>
        </div>
        <div className="pair-track" data-trend={trend} aria-hidden>
          <span className="pair-dot pair-dot-before" />
          <span className="pair-dot pair-dot-after" />
        </div>
        <div className="shrink-0 text-right">
          <div className="pair-after-value font-mono text-2xl font-bold tabular-nums text-cyan-700 dark:text-cyan-300">
            {live}
          </div>
          <div className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-slate-400">
            {lang === 'zh' ? '改善后' : 'After'}
          </div>
        </div>
      </div>
      {metric.note && (
        <div className="mt-2 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">{t(metric.note)}</div>
      )}
    </div>
  );
}

function DeltaVisual({ metric, lang }: { metric: ImpactMetric; lang: Lang }) {
  const after = textOf(lang)(metric.after);
  const percent = deltaPercent(after);
  return (
    <div className="mt-4">
      <div className="font-mono text-2xl font-bold leading-tight text-cyan-700 dark:text-cyan-300">{after}</div>
      <div className="delta-track" style={{ ['--delta' as string]: `${percent}%` }} aria-hidden>
        <span className="delta-fill" />
      </div>
    </div>
  );
}

function ScaleVisual({ metric, lang }: { metric: ImpactMetric; lang: Lang }) {
  const t = textOf(lang);
  return (
    <div className="mt-4 space-y-3">
      <div className="scale-cluster">
        {(metric.parts ?? []).map((part) => {
          const unit = t(part.unit);
          return (
            <div key={`${t(part.value)}-${unit}`} className="scale-cell">
              <div className="font-mono text-xl font-bold text-cyan-700 dark:text-cyan-300 sm:text-2xl">
                {t(part.value)}
              </div>
              {unit ? <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{unit}</div> : null}
            </div>
          );
        })}
      </div>
      <div className="font-mono text-xs text-slate-500 dark:text-slate-400">{t(metric.after)}</div>
    </div>
  );
}

function CountVisual({
  metric,
  lang,
  shown,
  delay,
}: {
  metric: ImpactMetric;
  lang: Lang;
  shown: boolean;
  delay: number;
}) {
  const after = textOf(lang)(metric.after);
  const to = parseFigure(after);
  const live = useCountedFigure(after, to == null ? null : 0, to, shown, delay);
  return (
    <div className="mt-3">
      <div className="font-mono text-3xl font-bold tabular-nums tracking-tight text-cyan-700 dark:text-cyan-300 sm:text-4xl">
        {live}
      </div>
    </div>
  );
}

function MetricCard({
  metric,
  lang,
  shown,
  span,
  delay,
}: {
  metric: ImpactMetric;
  lang: Lang;
  shown: boolean;
  span: string;
  delay: number;
}) {
  const t = textOf(lang);
  const [open, setOpen] = useState(false);
  const figure = metric.before ? `${t(metric.before)} → ${t(metric.after)}` : t(metric.after);
  const jumpLabel = `${t(metric.label)}，${figure}。${lang === 'zh' ? '查看对应作品' : 'Show the related work'}`;

  return (
    <Magnetic max={6} className={`h-full min-w-0 ${span}`}>
      <div className={`metric-card h-full ${shown ? 'is-shown' : ''} ${open ? 'is-open' : ''}`}>
        <button type="button" className="metric-hit" aria-label={jumpLabel} onClick={() => scrollToWork(metric.workId)}>
          <div className="pr-12 text-xs text-slate-500 dark:text-slate-400">{t(metric.label)}</div>
          {metric.kind === 'pair' && <PairVisual metric={metric} lang={lang} shown={shown} delay={delay} />}
          {metric.kind === 'delta' && <DeltaVisual metric={metric} lang={lang} />}
          {metric.kind === 'scale' && <ScaleVisual metric={metric} lang={lang} />}
          {metric.kind === 'count' && <CountVisual metric={metric} lang={lang} shown={shown} delay={delay} />}
        </button>
        <MetricNote lang={lang} metric={metric} open={open} onToggle={() => setOpen((value) => !value)} />
      </div>
    </Magnetic>
  );
}

export function ImpactCharts({ lang }: ImpactChartsProps) {
  const t = textOf(lang);
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'boot' | 'wait' | 'in'>(() =>
    prefersReducedMotion() ? 'in' : 'boot'
  );

  useLayoutEffect(() => {
    if (phase !== 'boot') return;
    const node = rootRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const visible = rect.top < window.innerHeight * 0.92 && rect.bottom > 24;
    setPhase(visible ? 'in' : 'wait');
  }, [phase]);

  useEffect(() => {
    if (phase === 'in') return;
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase('in');
        observer.disconnect();
      },
      { threshold: 0, rootMargin: '0px 0px 18% 0px' }
    );
    observer.observe(node);
    const safety = window.setTimeout(() => setPhase('in'), 8000);
    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, [phase]);

  const shown = phase === 'in';

  return (
    <div ref={rootRef} className="impact-stage space-y-5 sm:space-y-6" data-phase={phase}>
      {IMPACT_DIMENSIONS.map((dimension, index) => (
        <article
          key={dimension.code}
          className="impact-group rounded-3xl border border-slate-200 bg-white/80 p-5 dark:border-white/10 dark:bg-white/[0.03] sm:p-8"
          style={{ animationDelay: `${index * 130}ms` }}
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-sm text-cyan-600 dark:text-cyan-400">{dimension.code}</span>
            <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{t(dimension.title)}</h3>
          </div>
          <div
            className={
              dimension.layout === 'trio'
                ? 'mt-5 grid grid-cols-1 gap-3 md:grid-cols-3'
                : dimension.layout === 'coverage'
                  ? 'mt-5 grid grid-cols-1 gap-3 lg:grid-cols-5'
                  : 'mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2'
            }
          >
            {dimension.metrics.map((metric) => (
              <MetricCard
                key={metric.id}
                metric={metric}
                lang={lang}
                shown={shown}
                span={
                  dimension.layout === 'coverage' ? (metric.kind === 'scale' ? 'lg:col-span-3' : 'lg:col-span-2') : ''
                }
                delay={index * 130}
              />
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
