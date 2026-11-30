import { IMPACT_DIMENSIONS, Lang } from '../data/profile';

interface ImpactChartsProps {
  lang: Lang;
}

export function ImpactCharts({ lang }: ImpactChartsProps) {
  const t = (obj: { zh: string; en: string }) => obj[lang];

  return (
    <div className="space-y-5 sm:space-y-6">
      {IMPACT_DIMENSIONS.map((dimension) => (
        <article
          key={dimension.code}
          className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] p-5 sm:p-8"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-sm text-cyan-600 dark:text-cyan-400">{dimension.code}</span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{t(dimension.title)}</h3>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dimension.metrics.map((metric) => (
              <div
                key={t(metric.label)}
                className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-black/20 px-4 py-3.5"
              >
                <div className="text-xs text-slate-500 dark:text-slate-400">{t(metric.label)}</div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  {metric.before && (
                    <>
                      <span className="font-mono text-base text-slate-400 dark:text-slate-500 sm:text-lg">
                        {t(metric.before)}
                      </span>
                      <span className="font-mono text-cyan-600 dark:text-cyan-400" aria-hidden>
                        →
                      </span>
                    </>
                  )}
                  <span
                    className={`font-mono font-bold tracking-tight text-cyan-700 dark:text-cyan-300 ${
                      t(metric.after).length > 14 ? 'text-lg leading-snug sm:text-xl' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    {t(metric.after)}
                  </span>
                </div>
                {metric.note && (
                  <div className="mt-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                    {t(metric.note)}
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="mt-5 border-l-2 border-cyan-500 pl-4 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {t(dimension.meaning)}
          </p>
        </article>
      ))}
    </div>
  );
}
