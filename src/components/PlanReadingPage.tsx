import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import planSource from '../content/zero-defect-plan.md?raw';
import { PLAN_CHAPTERS, planChapterAnchor } from '../data/planChapters';
import { Lang } from '../data/profile';
import { isViewTransitionActive, prefersReducedMotion } from '../lib/motion';
import { MarkdownDoc } from './MarkdownDoc';

interface PlanReadingPageProps {
  lang: Lang;
  chapter?: string | null;
  onBack: () => void;
}

export function PlanReadingPage({ lang, chapter, onBack }: PlanReadingPageProps) {
  const t = (obj: { zh: string; en: string }) => obj[lang];

  useEffect(() => {
    const anchor = planChapterAnchor(chapter);
    if (!anchor) return;
    const reduce = prefersReducedMotion();
    const wait = reduce ? 0 : isViewTransitionActive() ? 640 : 40;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(anchor);
      if (!el) return;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      el.classList.add('chapter-target');
      window.setTimeout(() => el.classList.remove('chapter-target'), 1800);
    }, wait);
    return () => window.clearTimeout(timer);
  }, [chapter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-14">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-medium transition-colors hover:border-cyan-500/60 dark:border-white/10 dark:bg-white/[0.04] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4 text-cyan-500" />
        {lang === 'zh' ? '返回作品' : 'Back to works'}
      </button>

      <div className="plan-cover-shell relative mb-8 overflow-hidden rounded-3xl bg-[#071018] text-white sm:mb-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_0%,rgba(34,211,238,0.16),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.035),transparent_30%)]" />
        <div className="pointer-events-none absolute inset-3 rounded-[1.25rem] border border-cyan-400/30 sm:inset-4" />
        <div className="relative space-y-6 p-5 sm:p-8">
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-cyan-300">
            <span>06</span>
            <span>{lang === 'zh' ? '公开阅读' : 'PUBLIC READING'}</span>
          </div>
          <div className="max-w-3xl space-y-2">
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              {lang === 'zh' ? '零缺陷策划书' : 'Zero-Defect Plan'}
            </h1>
            <p className="text-sm text-slate-300 sm:text-lg">
              {lang === 'zh' ? '全程零缺陷作战白皮书' : 'End-to-End Zero-Defect Campaign Paper'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {PLAN_CHAPTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  const el = document.getElementById(item.anchor);
                  el?.scrollIntoView({
                    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                    block: 'start',
                  });
                }}
                className="rounded-xl border border-white/10 px-3 py-2 text-left text-xs font-semibold text-slate-100 hover:border-cyan-400/50 hover:bg-cyan-400/10 cursor-pointer"
              >
                {t(item.label)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl space-y-4 mb-8 sm:mb-10">
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {lang === 'zh'
            ? '《全程零缺陷作战白皮书》的公开阅读版。方括号里的名称保持原文占位，例如 [公司]、[姓名]、[工厂A]、[质量部门]。原稿中的插图没有放在这一页。'
            : 'Public reading edition of the end-to-end zero-defect campaign paper. Bracketed names stay as written, such as [公司], [姓名], [工厂A], and [质量部门]. Figures from the source are not included on this page.'}
        </p>
      </div>

      <MarkdownDoc source={planSource} />

      <div className="mt-12 pt-6 border-t border-slate-200 dark:border-white/10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-cyan-700 dark:text-cyan-300 hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          {lang === 'zh' ? '返回作品' : 'Back to works'}
        </button>
      </div>
    </div>
  );
}
