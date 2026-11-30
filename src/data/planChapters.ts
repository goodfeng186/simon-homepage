import { BiText } from './profile';

export interface PlanChapter {
  id: string;
  anchor: string;
  label: BiText;
  /** One sentence already in the desensitized white paper. */
  preview: BiText;
}

export const PLAN_CHAPTERS: PlanChapter[] = [
  {
    id: 'belief',
    anchor: 'plan-chapter-belief',
    label: { zh: '理念', en: 'Belief' },
    preview: {
      zh: '“零缺陷”的核心是第一次就把正确的事情做正确。',
      en: 'The core of “zero defect” is doing the right thing right the first time.',
    },
  },
  {
    id: 'model',
    anchor: 'plan-chapter-model',
    label: { zh: '模型', en: 'Model' },
    preview: {
      zh: '依托“2+2+1”模型：2个正向控制（新产品导入与内置质量）与2个逆向追溯（物料质量与QE闭环），以及1个体系保障（流程梳理）。',
      en: 'It rests on the “2+2+1” model: two forward controls (new-product introduction and built-in quality), two reverse traces (material quality and QE closure), and one system safeguard (process mapping).',
    },
  },
  {
    id: 'data',
    anchor: 'plan-chapter-data',
    label: { zh: '数据', en: 'Data' },
    preview: {
      zh: '数据库作为整个“全程零缺陷行动”的核心数据中枢，是所有质量报告与管理决策的唯一可信数据来源，其准确性、及时性与完整性直接关系到行动的成败与持续效果。',
      en: 'The database is the core data hub of the end-to-end zero-defect campaign and the single trusted source for quality reports and management decisions. Its accuracy, timeliness, and completeness decide whether the campaign holds.',
    },
  },
  {
    id: 'ops',
    anchor: 'plan-chapter-ops',
    label: { zh: '运作', en: 'Operating' },
    preview: {
      zh: '每日针对前一日发生的质量问题进行专项复盘，由责任单位汇报根本原因与纠正措施，[质量部门]负责跟踪对策执行及效果验证，确保问题及时关闭、不再复发。',
      en: 'Each day the previous day’s quality issues are reviewed: the responsible unit reports root cause and corrective action, [质量部门] checks that the fix holds, and the issue is closed so it does not recur.',
    },
  },
  {
    id: 'cases',
    anchor: 'plan-chapter-cases',
    label: { zh: '案例', en: 'Cases' },
    preview: {
      zh: '“最佳与最差上榜评比”是“全程零缺陷”行动中驱动行为改变最有效的管理工具。',
      en: 'The best-and-worst ranking is the management tool in the end-to-end zero-defect campaign that most effectively changes behavior.',
    },
  },
];

/** Parentheticals from the paper’s chain: 反应 → 回复 → 追究 → 闭环. */
export const PLAN_PATH: BiText[] = [
  { zh: '反应', en: 'Detect' },
  { zh: '回复', en: 'Reply' },
  { zh: '追究', en: 'Trace' },
  { zh: '闭环', en: 'Close' },
];

export function anchorForPlanHeading(level: number, text: string): string | undefined {
  if (level !== 1) return undefined;
  const flat = text.replace(/\s+/g, '');
  if (flat.startsWith('1.') || flat.includes('理念认知')) return 'plan-chapter-belief';
  if (flat.startsWith('2.')) return 'plan-chapter-model';
  if (flat.startsWith('3.')) return 'plan-chapter-data';
  if (flat.startsWith('4.')) return 'plan-chapter-ops';
  if (flat.startsWith('7.')) return 'plan-chapter-cases';
  return undefined;
}

export function readPlanChapter(hash = window.location.hash): string | null {
  const match = /^#\/plan\/([a-z0-9-]+)/.exec(hash);
  if (!match) return null;
  return PLAN_CHAPTERS.some((chapter) => chapter.id === match[1]) ? match[1] : null;
}

export function planChapterAnchor(id: string | null | undefined): string | null {
  if (!id) return null;
  return PLAN_CHAPTERS.find((chapter) => chapter.id === id)?.anchor ?? null;
}
