import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PLAN_CHAPTERS, PLAN_PATH } from '../data/planChapters';
import { Lang } from '../data/profile';

interface PlanCoverProps {
  lang: Lang;
  onOpen: (chapterId?: string) => void;
}

export function PlanCover({ lang, onOpen }: PlanCoverProps) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const activeId = pinnedId ?? hoverId;
  const t = (obj: { zh: string; en: string }) => obj[lang];

  return (
    <div className="plan-cover-shell relative overflow-hidden bg-[#071018] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_0%,rgba(34,211,238,0.16),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.035),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-3 rounded-[1.25rem] border border-cyan-400/30 sm:inset-4" />
      <div className="relative flex flex-col gap-6 p-5 sm:gap-7 sm:p-8">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-cyan-300">
          <span>06</span>
          <span>{lang === 'zh' ? '公开阅读' : 'PUBLIC READING'}</span>
        </div>

        <div className="max-w-3xl space-y-2">
          <h3 className="text-3xl font-bold tracking-tight sm:text-5xl">
            {lang === 'zh' ? '零缺陷策划书' : 'Zero-Defect Plan'}
          </h3>
          <p className="text-sm text-slate-300 sm:text-lg">
            {lang === 'zh' ? '全程零缺陷作战白皮书' : 'End-to-End Zero-Defect Campaign Paper'}
          </p>
        </div>

        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2" aria-hidden>
            {PLAN_PATH.map((step, index) => (
              <div key={step.zh} className="flex items-center gap-2">
                {index > 0 && <span className="h-px w-5 bg-gradient-to-r from-slate-500 to-cyan-300 sm:w-8" />}
                <span className="inline-flex items-center gap-1.5">
                  <span className="grid h-5 w-5 place-items-center rounded-full border border-cyan-400/50 font-mono text-[10px] text-cyan-200">
                    {index + 1}
                  </span>
                  <span className="text-xs text-slate-100 sm:text-sm">{t(step)}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="sr-only">
            {lang === 'zh'
              ? '发现问题（反应）→ 快速响应（回复）→ 根因分析（追究）→ 预防措施（闭环）'
              : 'Detect the issue, reply, trace the root cause, then close it.'}
          </p>
        </div>

        <div
          className="chapter-strip"
          onMouseLeave={() => setHoverId(null)}
        >
          {PLAN_CHAPTERS.map((chapter) => {
            const active = activeId === chapter.id;
            return (
              <div key={chapter.id} className={`chapter-item ${active ? 'is-active' : ''}`}>
                <button
                  type="button"
                  className="chapter-tab"
                  aria-expanded={active}
                  onMouseEnter={() => setHoverId(chapter.id)}
                  onFocus={() => setHoverId(chapter.id)}
                  onClick={() => setPinnedId((current) => (current === chapter.id ? null : chapter.id))}
                >
                  {t(chapter.label)}
                </button>
                <div className="chapter-preview">
                  <div className="overflow-hidden">
                    <div className="px-3 pb-3">
                      <p className="text-xs leading-relaxed text-slate-200 sm:text-[13px]">{t(chapter.preview)}</p>
                      <button
                        type="button"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300"
                        onClick={() => onOpen(chapter.id)}
                      >
                        {lang === 'zh' ? '阅读本章' : 'Read this chapter'}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
