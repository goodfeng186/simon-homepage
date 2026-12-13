import {
  ArrowLeft,
  BookOpen,
  Camera,
  CheckCircle2,
  Compass,
  ExternalLink,
  Film,
  Layers,
  MapPin,
  Monitor,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Lang,
  PHOTO_WALL,
  QMS_OS_IDENTITY,
  RESEARCH_REPORTS,
  SYSTEM_UI_GALLERY,
  TEAM_MEMBERS,
  TEAM_VIDEOS,
} from '../data/profile';

interface TeamResearchPageProps {
  lang: Lang;
  onBack: () => void;
}

interface LightboxState {
  src: string;
  title: string;
  desc?: string;
  demoUrl?: string;
}

export function TeamResearchPage({ lang, onBack }: TeamResearchPageProps) {
  const [activeReportId, setActiveReportId] = useState(RESEARCH_REPORTS[0].id);
  const [activeVideoId, setActiveVideoId] = useState(TEAM_VIDEOS[0].id);
  const [uiCategory, setUiCategory] = useState<'all' | 'agent' | 'twin3d' | 'field'>('all');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const t = (b: { zh: string; en: string }) => b[lang];
  const activeReport = RESEARCH_REPORTS.find((r) => r.id === activeReportId) ?? RESEARCH_REPORTS[0];
  const activeVideo = TEAM_VIDEOS.find((v) => v.id === activeVideoId) ?? TEAM_VIDEOS[0];

  const filteredUi =
    uiCategory === 'all'
      ? SYSTEM_UI_GALLERY
      : SYSTEM_UI_GALLERY.filter((item) => item.category === uiCategory);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const jumpLinks = [
    { id: 'problems', label: { zh: '解决痛点', en: 'Problems Solved' } },
    { id: 'covenant', label: { zh: '使命与价值观', en: 'Mission & Values' } },
    { id: 'videos', label: { zh: '团队与系统视频', en: 'Videos' } },
    { id: 'system-ui', label: { zh: '系统界面实景', en: 'System UI' } },
    { id: 'reports', label: { zh: '研究报告', en: 'Research' } },
    { id: 'members', label: { zh: '团队与图集', en: 'Team & Photos' } },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const uiTabs: { id: 'all' | 'agent' | 'twin3d' | 'field'; label: { zh: string; en: string } }[] = [
    { id: 'all', label: { zh: '全部实景 (10)', en: 'All Screens (10)' } },
    { id: 'agent', label: { zh: '355 智能体与 AI 问答', en: '355 Agent & AI Q&A' } },
    { id: 'twin3d', label: { zh: '3D 孪生与检验地图', en: '3D Twin & Map' } },
    { id: 'field', label: { zh: '工厂落地与公益工具', en: 'Shop Floor & Tools' } },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-12 space-y-12 sm:space-y-18">
      {/* Back + Hero: Who We Are */}
      <div className="space-y-5 sm:space-y-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'zh' ? '返回「质量扫地僧」主页' : 'Back to Home'}
        </button>

        <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-10 border border-slate-200/80 dark:border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/90 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-24 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-5 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" />
                {t(QMS_OS_IDENTITY.repoBadge)}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-amber-400">
                {t(QMS_OS_IDENTITY.whoWeAre.heading)}
              </p>
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-tight">
                {t(QMS_OS_IDENTITY.whoWeAre.lead)}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-4xl leading-relaxed">
                {t(QMS_OS_IDENTITY.whoWeAre.body)}
              </p>
            </div>

            <div className="rounded-xl sm:rounded-2xl p-4 sm:p-5 bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <Quote className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-cyan-100 leading-relaxed font-medium">
                  {t(QMS_OS_IDENTITY.whoWeAre.positioningQuote)}
                </p>
              </div>
            </div>

            {/* Section Quick Jumps */}
            <div className="flex flex-wrap gap-2 pt-1">
              {jumpLinks.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-slate-200 transition-colors cursor-pointer"
                >
                  {t(item.label)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: What Problems Do We Solve + 4 Pillars */}
      <section id="problems" className="scroll-mt-20 space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Target className="w-5 h-5 theme-accent-text shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {lang === 'zh' ? '我们能解决什么问题？' : 'What Problems Do We Solve?'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {lang === 'zh'
              ? '直击制造质量现场最痛的四大结构性盲区，拒绝“换壳填表软件”'
              : 'Solving the four structural blind spots on manufacturing shop floors'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {QMS_OS_IDENTITY.whatWeSolve.map((item) => (
            <div
              key={item.code}
              className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400">
                    {lang === 'zh' ? `痛点 ${item.code}` : `PAIN ${item.code}`}
                  </span>
                </div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                  {t(item.painTitle)}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(item.painDesc)}
                </p>
              </div>

              <div className="pt-3.5 border-t border-slate-100 dark:border-white/10 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold theme-accent-text">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{t(item.solutionTitle)}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {t(item.solutionDesc)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Four Strategic Pillars Strip */}
        <div className="rounded-2xl p-4 sm:p-6 theme-section-alt border border-slate-200/80 dark:border-white/10">
          <div className="flex items-center gap-2 mb-3.5">
            <Layers className="w-4 h-4 theme-accent-text" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {lang === 'zh' ? 'QMS-OS 四大技术与研究支柱' : 'Four Strategic Architecture Pillars'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QMS_OS_IDENTITY.strategicPillars.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-xl p-3.5 bg-white dark:bg-slate-900/70 border border-slate-200/70 dark:border-white/10 space-y-1"
              >
                <div className="text-[11px] font-mono font-bold theme-accent-text">{pillar.code}</div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white">
                  {t(pillar.title)}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(pillar.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Mission, Vision & 5 Executable Covenant Values */}
      <section id="covenant" className="scroll-mt-20 space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 theme-accent-text shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {lang === 'zh' ? 'QMS-OS 使命 · 愿景 · 核心价值观' : 'Mission, Vision & Executable Values'}
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {lang === 'zh' ? '源自 QMS-OS 创始人可执行宪章' : 'From the QMS-OS Founders’ Covenant'}
          </span>
        </div>

        {/* Mission & Vision Pair */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <div className="rounded-2xl p-5 sm:p-7 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 text-white border border-cyan-500/25 space-y-4">
            <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-cyan-300">
              {t(QMS_OS_IDENTITY.mission.label)}
            </span>
            <p className="text-base sm:text-lg font-medium leading-relaxed text-white">
              {t(QMS_OS_IDENTITY.mission.text)}
            </p>
            <div className="pt-3 border-t border-white/10 text-xs sm:text-sm text-amber-300 font-medium">
              {t(QMS_OS_IDENTITY.mission.litmusTest)}
            </div>
          </div>

          <div className="rounded-2xl p-5 sm:p-7 bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] theme-accent-text">
                {t(QMS_OS_IDENTITY.vision.label)}
              </span>
              <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {t(QMS_OS_IDENTITY.vision.text)}
              </p>
            </div>
            <div className="rounded-xl p-3.5 bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-700 dark:text-amber-100/90 leading-relaxed">
                {t(QMS_OS_IDENTITY.covenantAxiom)}
              </p>
            </div>
          </div>
        </div>

        {/* 5 Executable Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {QMS_OS_IDENTITY.values.map((val, idx) => (
            <div
              key={val.id}
              className="rounded-2xl p-4 sm:p-5 bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between gap-3 shadow-sm"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold theme-accent-text">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full theme-accent-soft font-medium">
                    {t(val.cadence)}
                  </span>
                </div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  {t(val.title)}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(val.behavior)}
                </p>
              </div>
              <div className="pt-2.5 border-t border-slate-100 dark:border-white/10 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {lang === 'zh' ? '机制：' : 'Gate: '}
                </span>
                {t(val.mechanism)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Team & System Video Theater */}
      <section id="videos" className="scroll-mt-20 space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Film className="w-5 h-5 theme-accent-text shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {lang === 'zh' ? '团队介绍与系统实战视频' : 'Team & System Video Showcase'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {lang === 'zh'
              ? '点击右侧节目单切换观看团队全阵容介绍、系统实演与方法论共创'
              : 'Select a film from the playlist to watch team intros and live system walkthroughs'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Active Video Player */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-slate-950 border border-slate-200/20 dark:border-white/10 shadow-xl">
            <div className="aspect-video bg-black relative">
              <video
                key={activeVideo.id}
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-4 sm:p-6 bg-slate-900/95 text-white space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {t(activeVideo.badge)}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {activeVideo.duration}
                </span>
              </div>
              <h3 className="text-base sm:text-xl font-bold">{t(activeVideo.title)}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t(activeVideo.subtitle)}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {activeVideo.highlights.map((hl, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                  >
                    <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0" />
                    {t(hl)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Playlist Switcher */}
          <div className="lg:col-span-5 space-y-3">
            {TEAM_VIDEOS.map((vid, idx) => {
              const isActive = vid.id === activeVideo.id;
              return (
                <button
                  key={vid.id}
                  onClick={() => setActiveVideoId(vid.id)}
                  className={`w-full text-left rounded-2xl p-3.5 sm:p-4 border transition-all flex gap-3.5 items-center ${
                    isActive
                      ? 'bg-slate-900 text-white border-cyan-400/60 shadow-lg ring-1 ring-cyan-400/30'
                      : 'bg-white dark:bg-white/[0.03] border-slate-200/80 dark:border-white/10 hover:border-cyan-500/40'
                  }`}
                >
                  <div className="relative w-24 sm:w-28 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0">
                    <img
                      src={vid.poster}
                      alt={t(vid.title)}
                      className="w-full h-full object-cover opacity-85"
                    />
                    <div
                      className={`absolute inset-0 flex items-center justify-center ${
                        isActive ? 'bg-cyan-500/35' : 'bg-black/35'
                      }`}
                    >
                      <Play className="w-5 h-5 text-white fill-white/90" />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={`font-mono ${
                          isActive ? 'text-cyan-300' : 'theme-accent-text'
                        }`}
                      >
                        0{idx + 1} · {vid.duration}
                      </span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-200 text-[10px]">
                          {lang === 'zh' ? '当前播放' : 'Playing'}
                        </span>
                      )}
                    </div>
                    <h4
                      className={`font-semibold text-sm line-clamp-2 leading-snug ${
                        isActive ? 'text-white' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {t(vid.title)}
                    </h4>
                    <p
                      className={`text-xs line-clamp-1 ${
                        isActive ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {t(vid.badge)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: System Interface & Architecture Gallery */}
      <section id="system-ui" className="scroll-mt-20 space-y-5 sm:space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Monitor className="w-5 h-5 theme-accent-text shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {lang === 'zh' ? '系统界面与架构实景' : 'System UI & Live Screens'}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {uiTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setUiCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  uiCategory === tab.id
                    ? 'theme-accent-bg border-transparent shadow-sm'
                    : 'bg-white dark:bg-white/[0.04] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
                }`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredUi.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl overflow-hidden bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 shadow-sm flex flex-col justify-between group"
            >
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: item.src,
                    title: t(item.title),
                    desc: t(item.desc),
                    demoUrl: item.demoUrl,
                  })
                }
                className="relative aspect-[16/10] bg-slate-950 overflow-hidden w-full text-left"
              >
                <img
                  src={item.src}
                  alt={t(item.title)}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-center justify-between">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-black/50 text-cyan-200 backdrop-blur-sm">
                    {t(item.tag)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-white/90 bg-black/45 px-2 py-0.5 rounded">
                    <ZoomIn className="w-3 h-3" />
                    {lang === 'zh' ? '放大' : 'Zoom'}
                  </span>
                </div>
              </button>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                    {t(item.title)}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(item.desc)}
                  </p>
                </div>

                {item.demoUrl && (
                  <div className="pt-2 border-t border-slate-100 dark:border-white/10">
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium theme-accent-text hover:underline"
                    >
                      {lang === 'zh' ? '打开可交互界面 / 系统' : 'Open Live Interface'}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 6: Research Reports */}
      <section id="reports" className="scroll-mt-20 space-y-5 sm:space-y-6">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 theme-accent-text" />
          <h2 className="text-xl sm:text-2xl font-bold">
            {lang === 'zh' ? '核心研究报告与理论骨架' : 'Research Reports & Core Papers'}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {RESEARCH_REPORTS.map((r) => (
            <button
              key={r.id}
              onClick={() => setActiveReportId(r.id)}
              className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                activeReport.id === r.id
                  ? 'theme-accent-bg border-transparent shadow-sm'
                  : 'bg-white dark:bg-white/[0.04] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
              }`}
            >
              {t(r.tag)} · {t(r.title).split('：')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-10 bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 shadow-sm space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
              <span className="px-2.5 py-0.5 rounded-full theme-accent-soft font-medium">
                {t(activeReport.tag)}
              </span>
              <span>{activeReport.date}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold">{t(activeReport.title)}</h3>
          </div>

          <blockquote className="rounded-xl sm:rounded-2xl p-4 sm:p-5 bg-slate-900 dark:bg-cyan-950/30 border border-cyan-500/20 text-white flex items-start gap-3">
            <Quote className="w-5 h-5 text-cyan-400 shrink-0 mt-1" />
            <p className="text-sm sm:text-base font-medium leading-relaxed text-cyan-100">
              {t(activeReport.coreQuote)}
            </p>
          </blockquote>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeReport.sections.map((sec, i) => (
              <div key={i} className="space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-white">{t(sec.heading)}</h4>
                <ul className="space-y-2.5">
                  {sec.points.map((pt, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0 mt-2" />
                      <span>{t(pt)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Core Team Members */}
      <section id="members" className="scroll-mt-20 space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 theme-accent-text" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {lang === 'zh' ? '核心共建团队' : 'Core Collaborators'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {lang === 'zh'
              ? '制造质量一线老兵 × 硅谷智能体架构 × 高校 AI 研发共同驱动'
              : 'Manufacturing quality veterans × Silicon Valley AI architects'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TEAM_MEMBERS.map((m, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 space-y-3 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full theme-accent-soft text-[11px] font-medium">
                    {t(m.domain)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 shrink-0">
                    <MapPin className="w-3 h-3" />
                    {t(m.location)}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                    {t(m.name)}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium theme-accent-text mt-0.5">
                    {t(m.role)}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(m.bio)}
                </p>
              </div>

              {m.link && (
                <div className="pt-2 border-t border-slate-100 dark:border-white/10">
                  <a
                    href={m.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium theme-accent-text hover:underline"
                  >
                    {lang === 'zh' ? '访问个人主页' : 'Personal Site'}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: Team & Fieldwork Photo Wall */}
      <section className="space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Camera className="w-5 h-5 theme-accent-text" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {lang === 'zh' ? '研发共创与一线研讨纪实' : 'Team Co-Creation & Fieldwork Photos'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {lang === 'zh' ? '点击任意照片可放大查看细节' : 'Click any photo to view full size'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PHOTO_WALL.map((p, idx) => (
            <figure
              key={idx}
              className="rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-white dark:bg-white/[0.03] shadow-sm group"
            >
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: p.src,
                    title: t(p.caption),
                  })
                }
                className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900 w-full block"
              >
                <img
                  src={p.src}
                  alt={t(p.caption)}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 text-[11px] text-white bg-black/55 px-2 py-0.5 rounded opacity-90 group-hover:opacity-100">
                  <ZoomIn className="w-3 h-3" />
                </span>
              </button>
              <figcaption className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                {t(p.caption)}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/15 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/10 text-white">
              <h3 className="font-semibold text-sm sm:text-base truncate">{lightbox.title}</h3>
              <div className="flex items-center gap-2 shrink-0">
                {lightbox.demoUrl && (
                  <a
                    href={lightbox.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full theme-accent-bg text-xs font-medium"
                  >
                    {lang === 'zh' ? '进入演示' : 'Open Demo'}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            {lightbox.desc && (
              <p className="px-4 sm:px-5 py-3 text-xs sm:text-sm text-slate-300 border-t border-white/10">
                {lightbox.desc}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
