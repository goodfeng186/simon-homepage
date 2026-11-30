import { ArrowLeft } from 'lucide-react';
import planSource from '../content/zero-defect-plan.md?raw';
import { Lang } from '../data/profile';
import { MarkdownDoc } from './MarkdownDoc';

interface PlanReadingPageProps {
  lang: Lang;
  onBack: () => void;
}

export function PlanReadingPage({ lang, onBack }: PlanReadingPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-14">
      <div className="max-w-3xl space-y-4 mb-8 sm:mb-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] hover:border-cyan-500/60 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-500" />
          {lang === 'zh' ? '返回作品' : 'Back to works'}
        </button>
        <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">
          06 · {lang === 'zh' ? '零缺陷策划书' : 'Zero-Defect Plan'}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
          {lang === 'zh' ? '零缺陷策划书' : 'Zero-Defect Plan'}
        </h1>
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
          <ArrowLeft className="w-4 h-4" />
          {lang === 'zh' ? '返回作品' : 'Back to works'}
        </button>
      </div>
    </div>
  );
}
