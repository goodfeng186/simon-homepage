export type Lang = 'zh' | 'en';

export interface BiText {
  zh: string;
  en: string;
}

export const PROFILE = {
  name: { zh: '肖玉丰', en: 'Simon Xiao' },
  creatorBrand: { zh: '质量扫地僧', en: 'Master Sweeper of Quality' },
  location: { zh: '广东 · 东莞', en: 'Dongguan, China' },
  email: '45019296@qq.com',
  headline: {
    zh: '制造业质量数字化转型 · 可进化质量平台架构',
    en: 'Quality Digital Transformation · Evolvable Quality Platform',
  },
  slogan: {
    zh: '扫的不是地，是质量管理中看不见的盲区。',
    en: 'Sweeping away the invisible blind spots in quality management.',
  },
  subline: {
    zh: '肖玉丰（Simon / 丰哥）· 23 年制造现场实战 · CAQ 六西格玛黑带 · 致力于让质量管理从“人治救火”走向“系统治与预防级”',
    en: 'Simon Xiao · 23 Years on Shop Floors · CAQ Six Sigma Black Belt · Moving Quality from Firefighting to Prevention Systems',
  },
};

export const CORE_PHILOSOPHY = [
  {
    code: '01',
    title: { zh: '质量信仰建立', en: 'Quality Belief System' },
    desc: {
      zh: '不满足于事后救火与纸面体系。问题要追到根因，根因要固化进系统，改进必须闭环，让“零缺陷”成为可执行、可验证的日常信仰。',
      en: 'Beyond firefighting and paper compliance. Trace issues to root causes, encode them into systems, and enforce closed-loop verification.',
    },
  },
  {
    code: '02',
    title: { zh: '质量数字化', en: 'Quality Digitalization' },
    desc: {
      zh: '不是把纸面表单简单搬到线上，而是打通制度文件、现场对象、原始证据与人员授权的强关联，消除“文件与执行两张皮”。',
      en: 'Not mere form digitization—binding active SOP versions, shop-floor objects, raw evidence, and human sign-off into one traceable chain.',
    },
  },
  {
    code: '03',
    title: { zh: '可进化平台', en: 'Evolvable Platform' },
    desc: {
      zh: '让机器承担感知、计算与执行的速度，让人保留理解、判断、授权与责任的深度；让每一次异常处理都沉淀为可复用的组织记忆。',
      en: 'Machines carry speed; humans keep judgment and accountability. Every resolved exception becomes reusable organizational memory.',
    },
  },
];

// 能力演进路径（不直接罗列公司名，聚焦角色与能力跃迁）
export const EVOLUTION_PATH = [
  {
    stage: 'Stage 01 · 2003–2008',
    role: { zh: '精密制造一线品质基石', en: 'Shop-Floor Quality Foundation' },
    focus: { zh: '检验级 → 现场控制', en: 'Inspection → Process Control' },
    insight: {
      zh: '扎根精密模具与消费电子产线，建立对制程变异、统计抽样与现场异常排查的肌肉记忆。',
      en: 'Built shop-floor intuition in precision tooling, statistical sampling, and defect root-cause analysis.',
    },
  },
  {
    stage: 'Stage 02 · 2008–2018',
    role: { zh: '跨国体系与欧洲驻厂历练', en: 'Global Standards & EU On-Site' },
    focus: { zh: '经验级 → 体系化治理', en: 'Experience → System Governance' },
    insight: {
      zh: '十年品质管理与欧洲工厂一年驻厂实战，打通欧美客户审核标准，推动国际供方评分从 75 分跃升至 90 分。',
      en: '10 years leading quality ops including 1-year EU plant assignment, lifting international supplier scores from 75 to 90.',
    },
  },
  {
    stage: 'Stage 03 · 2018–2025',
    role: { zh: '通信供应链 PQE 全链路管控', en: 'Telecom Supply Chain PQE' },
    focus: { zh: '体系级 → NPI 预防', en: 'System → NPI Prevention' },
    insight: {
      zh: '主导 12 款通信总装新品量产导入（QCP/SIP 无损传递），打通供应商来料、制程与客户端闭环。',
      en: 'Led 12 telecom hardware NPI launches with zero-loss QCP/SIP transfer across suppliers, lines, and customers.',
    },
  },
  {
    stage: 'Stage 04 · 2025–至今',
    role: { zh: '质量数字化转型与 AI 架构', en: 'Digital Transformation & AI' },
    focus: { zh: '预防级 → 可进化平台', en: 'Prevention → Evolvable Platform' },
    insight: {
      zh: '构建跨基地统一质量数据中台与 AI 审计/8D 工具链，将质量经验固化为可自动运行的数字化逻辑。',
      en: 'Architected unified multi-site quality platforms and LLM audit/8D tools, turning expertise into living system logic.',
    },
  },
];

export const CREDENTIALS_SHORT = [
  { year: '2026', name: { zh: 'CAQ 六西格玛黑带', en: 'CAQ Six Sigma Black Belt' } },
  { year: '2026', name: { zh: 'NVIDIA Isaac 机器人开发', en: 'NVIDIA Isaac Developer' } },
  { year: '2024', name: { zh: 'ISO / QC080000 / RBA 内审员', en: 'ISO / QC080000 / RBA Auditor' } },
];

export type ImpactKind = 'pair' | 'delta' | 'scale' | 'count';

export interface ImpactMetric {
  id: string;
  label: BiText;
  before?: BiText;
  after: BiText;
  note?: BiText;
  kind: ImpactKind;
  /** Work card this metric scrolls to. Not a claim that the demo alone produced the figure. */
  workId: string;
  attribution: BiText;
  /** Display split of an existing scale figure. No new quantities. */
  parts?: { value: BiText; unit: BiText }[];
}

export interface ImpactDimension {
  code: string;
  title: BiText;
  /** Kept as source wording. Rendered on the individual metrics, not as one shared footnote. */
  meaning: BiText;
  layout: 'split' | 'trio' | 'coverage';
  metrics: ImpactMetric[];
}

export const IMPACT_DIMENSIONS: ImpactDimension[] = [
  {
    code: '01',
    title: { zh: '质量', en: 'Quality' },
    layout: 'split',
    meaning: {
      zh: '3D 检验地图和 SAB 分级防呆把逃逸挡在工位上；AI 文件评审让文件原因造成的质量问题下降约 65%，一线漏检率下降约 40%。',
      en: 'The 3D inspection map and SAB poka-yoke catch escapes at the station. AI document review cuts document-caused quality issues by about 65% and the frontline miss rate by about 40%.',
    },
    metrics: [
      {
        id: 'response-rate',
        kind: 'pair',
        workId: 'zero-defect-plan',
        label: { zh: '问题回复率', en: 'Issue response rate' },
        before: { zh: '5%', en: '5%' },
        after: { zh: '95%', en: '95%' },
        attribution: {
          zh: '白皮书写明，行动源于初期简单的「回复率」攻坚，并要求「有反应必回复」。公开页保留的前后数字是 5% 到 95%。',
          en: 'The paper says the campaign began as a straightforward push on response rate, and that every issue raised must get a reply. The public before-and-after figures are 5% to 95%.',
        },
      },
      {
        id: 'closure-rate',
        kind: 'pair',
        workId: 'zero-defect-plan',
        label: { zh: '闭环率', en: 'Closure rate' },
        before: { zh: '0%', en: '0%' },
        after: { zh: '75%', en: '75%' },
        attribution: {
          zh: '策划书把「有追究必闭环」写成纲领，对策要经过有效性验证后再落地。公开页保留的前后数字是 0% 到 75%。',
          en: 'The plan writes “what is traced must close” into the program: a fix is verified, then it lands. The public before-and-after figures are 0% to 75%.',
        },
      },
      {
        id: 'repeat-rate',
        kind: 'delta',
        workId: 'sip-3d',
        label: { zh: '同类复发率', en: 'Repeat-issue rate' },
        after: { zh: '下降 45%', en: 'Down 45%' },
        attribution: {
          zh: '质量这组说明里，3D 检验地图和 SAB 分级防呆把逃逸挡在工位上。同类复发率公开给出的是下降 45%，没有单独的改善前基数。',
          en: 'The quality note says the 3D inspection map and SAB poka-yoke keep escapes at the station. The public change for repeat issues is down 45%, with no separate before figure.',
        },
      },
      {
        id: 'supplier-score',
        kind: 'pair',
        workId: 'iqc-arch',
        label: { zh: '国际供方评分', en: 'International supplier score' },
        before: { zh: '75', en: '75' },
        after: { zh: '90', en: '90' },
        attribution: {
          zh: '能力跃迁路径里写的是：十年品质管理与欧洲工厂一年驻厂实战，打通欧美客户审核标准，推动国际供方评分从 75 分跃升至 90 分。来料侧可以接着看 IQC 全景；这组分数不是那张演示单独测出来的。',
          en: 'The career path states it: ten years in quality, including one year in a European plant, aligning US and European audit standards and lifting the international supplier score from 75 to 90. The incoming-quality work beside it is the IQC panorama; that demo is not presented as the measurement of this score.',
        },
      },
    ],
  },
  {
    code: '02',
    title: { zh: '成本与效率', en: 'Cost & efficiency' },
    layout: 'trio',
    meaning: {
      zh: 'SIP 自动生成，以及同类把数小时文档工作压到分钟级的工具，缩短了 8D 撰写、文件审核和问题处理的耗时。',
      en: 'SIP auto-generation and similar tools that compress hours of document work into minutes shorten 8D drafting, file review, and the problem-handling cycle.',
    },
    metrics: [
      {
        id: '8d-drafting',
        kind: 'pair',
        workId: 'sip-gen',
        label: { zh: '8D 撰写', en: '8D drafting' },
        before: { zh: '120 分钟', en: '120 min' },
        after: { zh: '15 分钟', en: '15 min' },
        note: { zh: '耗时下降 87.5%', en: 'Time down 87.5%' },
        attribution: {
          zh: 'SIP 自动生成，以及同类把数小时文档工作压到分钟级的工具，缩短了 8D 撰写的耗时。公开数字是 120 分钟到 15 分钟，耗时下降 87.5%。',
          en: 'SIP auto-generation, and similar tools that compress hours of document work into minutes, shorten 8D drafting. The public figures are 120 minutes to 15 minutes, time down 87.5%.',
        },
      },
      {
        id: 'doc-review',
        kind: 'delta',
        workId: 'qms-neural',
        label: { zh: '文件人工审核工作量', en: 'Manual document-review workload' },
        after: { zh: '下降 80%', en: 'Down 80%' },
        attribution: {
          zh: 'AI 文件评审让文件原因造成的质量问题下降约 65%，一线漏检率下降约 40%。本项单独给出的变化是文件人工审核工作量下降 80%。',
          en: 'AI document review cuts document-caused quality issues by about 65% and the frontline miss rate by about 40%. The change stated for this item itself is manual document-review workload down 80%.',
        },
      },
      {
        id: 'cycle-time',
        kind: 'delta',
        workId: 'sip-gen',
        label: { zh: '问题处理周期', en: 'Problem-handling cycle' },
        after: { zh: '缩短约 60%', en: 'About 60% shorter' },
        attribution: {
          zh: 'SIP 自动生成，以及同类把数小时文档工作压到分钟级的工具，缩短了问题处理的耗时。公开变化是缩短约 60%，页面没有给出改善前基数。',
          en: 'SIP auto-generation, and similar tools that compress hours of document work into minutes, shorten the problem-handling cycle. The public change is about 60% shorter. This page does not give a before figure.',
        },
      },
    ],
  },
  {
    code: '03',
    title: { zh: '体系覆盖', en: 'System coverage' },
    layout: 'coverage',
    meaning: {
      zh: '统一质量数据平台把三地车间收成一套可追溯记录；数字孪生大屏把异常钉在工位上；零缺陷策划书把这套打法写成可执行的纲领。',
      en: 'The quality data platform keeps one traceable record across the sites and lines. The digital-twin screen pins exceptions to stations. The zero-defect plan writes that way of working down as an executable document.',
    },
    metrics: [
      {
        id: 'coverage-scope',
        kind: 'scale',
        workId: 'zero-defect-plan',
        label: { zh: '统一数据范围', en: 'One data scope' },
        after: { zh: '三地 · 24 个车间 · 200 条线体', en: '3 sites · 24 workshops · 200 lines' },
        parts: [
          { value: { zh: '三地', en: '3' }, unit: { zh: '', en: 'sites' } },
          { value: { zh: '24', en: '24' }, unit: { zh: '个车间', en: 'workshops' } },
          { value: { zh: '200', en: '200' }, unit: { zh: '条线体', en: 'lines' } },
        ],
        attribution: {
          zh: '统一质量数据平台把三地车间收成一套可追溯记录。公开范围就是三地、24 个车间、200 条线体。策划书把这套打法写成可执行的纲领。',
          en: 'The unified quality data platform keeps one traceable record across the sites and workshops. The public scope is 3 sites, 24 workshops, and 200 lines. The plan writes that way of working down as an executable document.',
        },
      },
      {
        id: 'record-count',
        kind: 'count',
        workId: 'zero-defect-plan',
        label: { zh: '可追溯记录', en: 'Traceable records' },
        after: { zh: '月均 8,763 条', en: '8,763 records / month' },
        attribution: {
          zh: '白皮书数据章写明，平均每月录入 8763 条质量问题记录。本页记为月均 8,763 条，用来表示规模，不是改善前后对比。',
          en: 'The paper’s data chapter states an average of 8,763 quality-issue records entered each month. This page shows that count as scale, not as a before-and-after.',
        },
      },
    ],
  },
];

export interface VisualShowcaseItem {
  id: string;
  kind: 'demo' | 'read';
  url: string;
  tag: BiText;
  title: BiText;
  summary: BiText;
}

export const VISUAL_SHOWCASES: VisualShowcaseItem[] = [
  {
    id: 'aidc-3d',
    kind: 'demo',
    url: './demos/aidc-3d-cockpit.html',
    tag: { zh: '01 · 孪生大屏', en: '01 · Twin Screen' },
    title: { zh: 'AIDC 集装箱总装数字孪生大屏', en: 'AIDC Container Assembly Digital Twin' },
    summary: {
      zh: '总装车间的 3D 工位上，能看到实时良率、节拍，以及不良和异常上报。早会和大屏可以直接把异常钉到物理工位。',
      en: 'The 3D assembly stations show live yield, takt, and defect reports, so a daily meeting can see which physical station an exception belongs to.',
    },
  },
  {
    id: 'sip-3d',
    kind: 'demo',
    url: './demos/sip-3d-map.html',
    tag: { zh: '02 · 3D 检验地图', en: '02 · 3D Inspection Map' },
    title: { zh: '机柜结构件 3D 质量检验地图', en: 'Cabinet Structure 3D Inspection Map' },
    summary: {
      zh: '检验条款锚在机柜的 3D 部位上。点开一个点，就看到查什么、怎么查、漏了有什么风险，用来挡住纸面 SIP 容易看漏的逃逸。',
      en: 'Inspection clauses sit on the 3D cabinet. Open a point and you see what to check, how, and the risk of a miss.',
    },
  },
  {
    id: 'iqc-arch',
    kind: 'demo',
    url: './demos/iqc-agent-architecture.html',
    tag: { zh: '03 · IQC 全景', en: '03 · IQC Panorama' },
    title: { zh: 'IQC 来料质量智能体全景图', en: 'IQC Incoming-Quality Panorama' },
    summary: {
      zh: '来料控制塔的全景：数据怎么进来，多个智能体怎么分工，人在哪一步做审批，异常怎么闭环。多品种来料不再只靠个人经验。',
      en: 'The incoming-inspection panorama: how data arrives, how the agents divide the work, where a person still approves, and how an exception closes.',
    },
  },
  {
    id: 'sip-gen',
    kind: 'demo',
    url: './demos/sip-generator.html',
    tag: { zh: '04 · SIP 生成', en: '04 · SIP Generator' },
    title: { zh: 'SIP 检验计划智能生成工具', en: 'SIP Inspection Plan Generator' },
    summary: {
      zh: '把图纸或指导书拖进去，抽出关键尺寸和外观要求，按 SAB 标上风险，几分钟得到一份可审核的检验计划。识别不清的项会停下来等人核对。',
      en: 'Drop in a drawing or work instruction. It extracts dimensions and cosmetic checks, tags SAB risk, and returns a reviewable SIP in minutes. Anything unclear waits for a person.',
    },
  },
  {
    id: 'sab-demo',
    kind: 'demo',
    url: './demos/sab-poka-yoke.html',
    tag: { zh: '05 · SAB 防呆', en: '05 · SAB Poka-Yoke' },
    title: { zh: '“355”框架 SAB 分级防呆系统', en: '"355" SAB Tiered Poka-Yoke' },
    summary: {
      zh: '把防呆经验拆成 S/A/B 分级和 G0–G7 门禁。新产品导入时，风险高的节点审得更深，也更难被绕过。',
      en: 'Poka-yoke becomes S/A/B tiers and G0–G7 gates. Higher-risk NPI nodes get a deeper review and are harder to skip.',
    },
  },
  {
    id: 'zero-defect-plan',
    kind: 'read',
    url: '#/plan',
    tag: { zh: '06 · 零缺陷策划书', en: '06 · Zero-Defect Plan' },
    title: { zh: '零缺陷策划书', en: 'Zero-Defect Plan' },
    summary: {
      zh: '《全程零缺陷作战白皮书》的公开阅读版。它把回复、闭环、统一数据和流程防呆写成一份可执行的纲领，本身不是交互演示。',
      en: 'Public reading edition of the zero-defect campaign paper. It writes response, closure, one data set, and process poka-yoke into an executable plan. It is a document, not a demo.',
    },
  },
  {
    id: 'qms-neural',
    kind: 'demo',
    url: './systems/355-demo/neural-creator/index.html',
    tag: { zh: '07 · 体系神经网络与 AI 文件评审', en: '07 · QMS Neural Net & AI Doc Review' },
    title: { zh: '体系神经网络全景（水母与光 · AI 文件评审）', en: 'QMS Neural Panorama (Jellyfish & AI Doc Review)' },
    summary: {
      zh: '用「水母与光」把体系文件之间的引用铺开，并接上 AI 文件评审。受控文件检查和审厂准备可以沿着关系往下点。',
      en: 'Controlled procedures are laid out as a glowing graph of references, with AI document review beside it, so an audit walkthrough can follow the links.',
    },
  },
];

export const LIVE_SYSTEMS = [
  {
    id: 'aitqm',
    badge: { zh: '社会与行业开放贡献', en: 'Open to Industry' },
    title: { zh: '品质道场 AI 落地工具箱 (aitqm.cn)', en: 'AITQM Quality AI Toolbox' },
    url: 'https://www.aitqm.cn',
    screenshots: [
      { src: './photos/sys-aitqm.jpg', label: { zh: '品质道场工具集实景（10 项质量工具）', en: 'AITQM Toolbox Live Screen' } },
    ],
    desc: {
      zh: '不仅服务于自身工厂转型，更面向全行业质量人开放：内置 8D 闭环助手、QCC 成果报告、SPC 过程能力分析、体系文件评审及螺钉/标签/SMT/钣金/冲压等 10 个实用工具，帮助一线质量人把专业方法落地。',
      en: 'Built not just for internal factory transformation, but to empower quality engineers industry-wide: 10 practical AI tools including 8D Closure, QCC, SPC, SOP Review, and SMT/Sheet-Metal defect advisors.',
    },
    actionLabel: { zh: '进入 aitqm.cn 工具箱', en: 'Open aitqm.cn' },
  },
  {
    id: 'wps',
    badge: { zh: '工厂落地系统 · 脱敏测试版', en: 'Factory System · Sandbox' },
    title: { zh: 'WPS 质量管理系统 V1.6', en: 'WPS Quality System V1.6' },
    url: 'https://www.kdocs.cn/l/cp0oiLGVMuTA',
    screenshots: [
      { src: './photos/sys-wps.jpg', label: { zh: 'A 厂区质量日报看板（WPS 多维表实时闭环）', en: 'WPS Quality Daily Dashboard' } },
    ],
    desc: {
      zh: '源于工厂实际落地的轻量化质量数据闭环系统（脱敏测试版）。展示如何用低门槛工具跑通“问题录入→责任指派→原因分析→验证闭环”全链路，供同行直接上手体验与借鉴。',
      en: 'Sanitized sandbox of our factory-deployed quality closure system. Demonstrates low-barrier end-to-end issue capture, assignment, root-cause analysis, and verification.',
    },
    actionLabel: { zh: '打开 WPS 测试系统', en: 'Open WPS Sandbox' },
  },
  {
    id: 'sys-355',
    badge: { zh: '工厂落地系统 · 全网页可交互版', en: 'Factory System · Live Web Demo' },
    title: { zh: '355 智能体协同系统（全网页演示版）', en: '355 Agentic Quality System (Live Web)' },
    url: './systems/355-demo/index.html',
    screenshots: [
      { src: './photos/sys-355-1.jpg', label: { zh: '体系神经网络全景与作业规范关联', en: 'QMS Neural Panorama & SOP Links' } },
      { src: './photos/sys-355-2.jpg', label: { zh: '355 NPI 智能体协同中枢', en: '355 NPI Agent Hub' } },
      { src: './photos/sys-355-3.jpg', label: { zh: 'IQC 智能体全景控制塔', en: 'IQC Agentic Control Tower' } },
    ],
    desc: {
      zh: '可直接打开交互的 355 纯静态多页系统（涵盖登录门禁、总览看板、水母神经全景/AI 文件评审、体系 AI 问答、IQC 控制塔、SIP 工作台、检验执行与知识中心）。登录提示：公司编码填 DEMO，工号与密码填 demo（或任意非空字符）即可进入体验。',
      en: 'Interactive multi-page 355 web system (Login, Dashboard, QMS Neural Panorama/AI Doc Audit, QMS AI Q&A, IQC Control Tower, SIP Workbench, Inspection & Knowledge Center). Demo login: Company DEMO, ID/Password demo.',
    },
    actionLabel: { zh: '直接打开 355 系统', en: 'Launch 355 System' },
  },
];

export interface CreatorPlatform {
  id: 'douyin' | 'xhs' | 'wechat';
  name: BiText;
  focus: BiText;
  url: string;
  hint: BiText;
  qr?: string;
  actionLabel?: BiText;
}

export const CREATOR_PLATFORMS: CreatorPlatform[] = [
  {
    id: 'douyin' as const,
    name: { zh: '抖音 · 质量扫地僧', en: 'Douyin · Master Sweeper' },
    focus: { zh: '8D 实战 · 质量管理深度思考 · 质量信仰建立', en: '8D Playbooks · Deep Quality Thinking' },
    url: 'https://www.douyin.com/user/self/search/%E8%B4%A8%E9%87%8F%E6%89%AB%E5%9C%B0%E5%83%A7?aid=e733899d-d386-4678-90c1-97b85c659989&type=general',
    hint: { zh: '抖音号: 91812220249', en: 'Douyin ID: 91812220249' },
  },
  {
    id: 'xhs' as const,
    name: { zh: '小红书 · 质量扫地僧', en: 'Xiaohongshu · Master Sweeper' },
    focus: { zh: '一线防呆方法论 · AI 质量工具拆解', en: 'Poka-Yoke Methods · AI Tool Breakdowns' },
    url: 'https://www.xiaohongshu.com/user/profile/69ac1516000000003303b56e',
    hint: { zh: '小红书号: 49990416353', en: 'RED ID: 49990416353' },
  },
  {
    id: 'wechat' as const,
    name: { zh: '微信视频号 · 质量扫地僧', en: 'WeChat Channels · Master Sweeper' },
    focus: { zh: '20 年质量修行：渡己，渡人，渡产品', en: '20 Years of Quality Craft & Mindset' },
    url: 'https://weixin.qq.com/sph/A0jL9Q1L4w',
    qr: './photos/wechat-channels-qr.jpg',
    hint: {
      zh: '扫码关注「质量扫地僧」。视频号没有稳定的公开主页，按钮打开的是视频「什么是因果链？」。',
      en: 'Scan to follow. Channels has no stable public profile page. The button opens the video “What is a causal chain?”.',
    },
    actionLabel: { zh: '观看这条视频', en: 'Watch this video' },
  },
];

export const PHOTO_WALL = [
  { src: './photos/whiteboard-thinking.jpg', caption: { zh: '白板系统化推演 · QMS-OS 底层逻辑', en: 'Whiteboard System Architecture' } },
  { src: './photos/paul-session.jpg', caption: { zh: 'AI 架构师吴嘉亮技术分享现场', en: 'Technical Deep-Dive with AI Architect Paul Wu' } },
  { src: './photos/paul-session-2.jpg', caption: { zh: '智能体系统架构研讨', en: 'Multi-Agent Architecture Workshop' } },
  { src: './photos/indoor-workshop.jpg', caption: { zh: '产线数字化方案深度对焦', en: 'Shop-Floor Digitalization Alignment' } },
  { src: './photos/office-team.jpg', caption: { zh: '东莞 · 深圳一线调研研讨', en: 'Dongguan & Shenzhen Fieldwork' } },
  { src: './photos/team-thumbsup.jpg', caption: { zh: '深夜白板攻坚后的团队合影', en: 'Team After Late-Night Architecture Session' } },
  { src: './photos/team-hands-up.jpg', caption: { zh: '核心团队共创并肩聚力', en: 'Core Team Co-Creation Alignment' } },
  { src: './photos/team-dinner-thumbsup.jpg', caption: { zh: '多地核心专家深度聚首复盘', en: 'Cross-Site Experts Strategy Dinner' } },
  { src: './photos/team-dinner-celebration.jpg', caption: { zh: '跨地域核心团队聚首欢庆时刻', en: 'Cross-Regional Team Celebration' } },
];

export interface QmsValueItem {
  id: string;
  title: BiText;
  behavior: BiText;
  mechanism: BiText;
  cadence: BiText;
}

export interface QmsProblemItem {
  code: string;
  painTitle: BiText;
  painDesc: BiText;
  solutionTitle: BiText;
  solutionDesc: BiText;
}

export const QMS_OS_IDENTITY = {
  repoBadge: { zh: 'QMS-OS 可信质量中枢 · 团队纲领与工程实践', en: 'QMS-OS Trusted Quality Hub · Mission & Manifesto' },
  whoWeAre: {
    heading: { zh: '我们是谁', en: 'Who We Are' },
    lead: {
      zh: '一支跨越硅谷 AI 架构与中国制造一线的「质量扫地僧 × QMS-OS」实战共建团队',
      en: 'A cross-border team uniting 20+ years of frontline factory quality mastery with Silicon Valley Agentic AI engineering.',
    },
    body: {
      zh: '我们拒绝空谈概念的软件外包。核心成员既有扎根精密制造与通信供应链 23 年的六西格玛黑带、IQC/NPI 质量专家，也有曾任职顶尖高校科研与硅谷 SaaS/工业自动化系统的总架构师。我们把一线血泪教训与「人在环」多智能体工程融为一体，打造中国中型制造企业真正用得起、信得过、能自证清白的“第二套质量中枢”。',
      en: 'We pair 23-year Six Sigma Black Belts and supply-chain quality leads with ex-Yale AI researchers and Silicon Valley industrial automation architects. Together we build QMS-OS — an evolvable, human-in-the-loop quality evidence operating system forged directly on real shop floors.',
    },
    positioningQuote: {
      zh: '从“愿意上云”，到“敢把质量数据放到你的云上”—— 先做可信的质量运营闭环，再做“AI 只建议、人签字、系统留痕”的 AI 质量助手。',
      en: 'From “willing to go cloud” to “trusting your cloud with mission-critical quality evidence”: build trusted closed-loop operations first, then human-signed AI assistance.',
    },
  },
  mission: {
    label: { zh: '团队使命 · MISSION', en: 'OUR MISSION' },
    text: {
      zh: '以可信、轻量、闭环的数字底座，堵住制造现场看不见的盲区与质量失血；让机器承担感知、计算与执行的速度，让人保留理解、判断、授权与责任的深度——渡己、渡人、渡产品。',
      en: 'Plug hidden quality blind spots and shop-floor margin leaks with a trusted, closed-loop OS. Let machines carry speed while humans keep understanding, authorization, and accountability.',
    },
    litmusTest: {
      zh: '唯一检验标准：「明天客户带着律师来查这条记录，它能自证清白吗？」',
      en: 'Litmus Test: “If a customer brings an auditor tomorrow, can every record prove itself cleanly?”',
    },
  },
  vision: {
    label: { zh: '长远愿景 · VISION', en: 'OUR VISION' },
    text: {
      zh: '用高度可规模化、能启发与赋能他人的技术，让每一家制造企业都拥有透明、抗篡改、可进化的质量操作系统，帮助千万一线质量人从无尽“救火”中解放，活出专业价值与职业尊严。',
      en: 'Empower manufacturers everywhere with transparent, tamper-evident, continuously learning quality operating systems — freeing frontline engineers from endless firefighting so they can build lasting professional dignity.',
    },
  },
  covenantAxiom: {
    zh: '「价值观若无强制机制，即是装饰。」—— 每条理念必须绑定可观察行为、证据账本与定期复盘门禁。',
    en: '“A value with no enforcing mechanism is mere decoration.” — Every principle binds to observable evidence and review gates.',
  },
  values: [
    {
      id: 'ownership',
      title: { zh: '彻底担当', en: 'Radical Ownership' },
      behavior: { zh: '对自己主责域全权主动负责，不推诿、不等指令，每个需求挂具名责任人。', en: 'Own your domain end-to-end with zero finger-pointing; every deliverable carries a named owner.' },
      mechanism: { zh: 'DACI 单一拍板人 + 季度 Rocks 完成率验证', en: 'Single DACI owner + Quarterly Rocks tracking' },
      cadence: { zh: '季度硬门复盘', en: 'Quarterly Gate' },
    },
    {
      id: 'trust',
      title: { zh: '高信任 · 高透明', en: 'High Trust & Transparency' },
      behavior: { zh: '不隐瞒、不粉饰、坏消息先讲；拒绝事后扯皮，一切重大决策先入账再执行。', en: 'Surface bad news early without spin; log critical decisions before execution.' },
      mechanism: { zh: 'Handbook-first 原则 · 不可篡改审计链与决策日志', en: 'Handbook-first & immutable audit ledger' },
      cadence: { zh: '每周同步对齐', en: 'Weekly Sync' },
    },
    {
      id: 'courage',
      title: { zh: '逆境勇气', en: 'Courage Under Fire' },
      behavior: { zh: '面对产线僵局与客户稽核危机，先 D3 止血保护现场，不回避硬骨头问题。', en: 'Confront line crises directly: contain first (D3), never let hard defects pile up.' },
      mechanism: { zh: 'IDS 硬问题清单追踪，拒绝积压超 2 个月', en: 'Tracked IDS blocker resolution' },
      cadence: { zh: '月度专项清零', en: 'Monthly Purge' },
    },
    {
      id: 'mission',
      title: { zh: '使命对齐', en: 'Mission-Aligned' },
      behavior: { zh: '不为短期噱头或纯财务算计偏离初心：先问「这是否真能帮一线降不良、提良率？」', en: 'Every roadmap choice asks first: does it genuinely eliminate shop-floor blind spots?' },
      mechanism: { zh: '与使命冲突的伪需求一票否决', en: 'Mission alignment mutual check-in' },
      cadence: { zh: '季度互评校验', en: 'Quarterly Check' },
    },
    {
      id: 'human-in-loop',
      title: { zh: '机制进化 · 人在环', en: 'Evolvable · Human-in-Loop' },
      behavior: { zh: '相信机制大于善意：把踩过的坑写进规则引擎与 AI 防呆，但最终放行永远由人签字。', en: 'Good intentions fade; systems endure. Encode lessons into workflows while humans sign final releases.' },
      mechanism: { zh: 'AI 只生成草稿/预警 · 终态只读 + 人工签署门禁', en: 'AI drafts & alerts only; immutable human sign-off' },
      cadence: { zh: '每次迭代固化', en: 'Every Iteration' },
    },
  ] as QmsValueItem[],
  whatWeSolve: [
    {
      code: '01',
      painTitle: { zh: '质量事实散落多系统，追溯断链', en: 'Fragmented Data & Broken Traceability' },
      painDesc: {
        zh: '检验记录、不良品与改善单分散在 Excel、群聊、纸单和孤立系统里，出事后查不到完整来龙去脉。',
        en: 'Facts scattered across spreadsheets, chat threads, paper slips, and siloed tools break traceability.',
      },
      solutionTitle: { zh: '统一「质量证据系统」与 16 域闭环', en: 'Unified Quality Evidence Hub (16 Modules)' },
      solutionDesc: {
        zh: '把 IQC 来料、制程 SPC、客诉 8D、客退流转、SCAR 整改、文控与校准收口成单源证据链（5W2H + 终态只读 + 哈希留痕）。',
        en: 'Unifies IQC, SPC, 8D, Returns, SCAR, Document Control, and Calibration with immutable audit trails.',
      },
    },
    {
      code: '02',
      painTitle: { zh: '外部价格内卷，内部千万级质量失血', en: 'Margin Compression & Hidden Quality Loss' },
      painDesc: {
        zh: '靠人治救火和事后抽检“挑质量”，漏检、返工与客诉索赔在看不见的地方持续吞噬工厂利润。',
        en: 'Firefighting and downstream inspection let escapes, rework, and scrap silently drain factory profit.',
      },
      solutionTitle: { zh: 'AI 原生防错与实时 SPC 自动联动', en: 'AI Poka-Yoke & Real-Time SPC Closed-Loop' },
      solutionDesc: {
        zh: '8 条 WE/Nelson 判异 + Cpk 预警一触即发，自动拉起 D3 遏制与 NCR/SCAR，把 SAB 分级防呆钉在物理工位上。',
        en: '8 SPC rules + Cpk alerts auto-trigger D3 containment and NCR/SCAR, anchoring SAB poka-yoke to every station.',
      },
    },
    {
      code: '03',
      painTitle: { zh: '文件与现场“两张皮”，新人上手慢', en: 'SOP-to-Shop-Floor Drift & Skill Bottleneck' },
      painDesc: {
        zh: '几百页 SOP 与检验标准沉睡在文件夹，现场还在用旧版本或全靠老师傅经验口传心授。',
        en: 'Controlled SOPs gather dust while operators rely on outdated files or tribal memory.',
      },
      solutionTitle: { zh: '3D 检验地图 × 水母神经图谱 × SIP 秒级生成', en: '3D Inspection Maps × Neural SOP × AI SIP' },
      solutionDesc: {
        zh: '图纸直出带 SAB 风险的 SIP 草稿（120 分钟压到 15 分钟），受控文件引用自动检测冲突并陪伴一线实时检索。',
        en: 'Extract SIP drafts directly from drawings (120m to 15m), map SOP dependencies, and verify active revisions live.',
      },
    },
    {
      code: '04',
      painTitle: { zh: '担心 AI 黑盒失控与企业数据泄密', en: 'AI Black-Box Risk & Data Trust Anxiety' },
      painDesc: {
        zh: '传统工业软件重而僵，通用大模型又不敢喂进敏感产线数据，担心 AI 越权擅自放行不合格品。',
        en: 'Legacy eQMS is rigid, while unguarded LLMs raise IP leakage and unauthorized release concerns.',
      },
      solutionTitle: { zh: '多租户隔离 · 人在环（Human-in-the-Loop）', en: 'Tenant Isolation & Human-in-the-Loop' },
      solutionDesc: {
        zh: 'AI 只负责感知、检索与草拟建议，绝不越权批准；支持多租户严格隔离、一键完整导出反锁定，默认不跨企训练。',
        en: 'AI drafts & flags risks; humans sign off every gate. Strict tenant isolation, one-click export, zero cross-tenant training.',
      },
    },
  ] as QmsProblemItem[],
  strategicPillars: [
    { code: 'P1', title: { zh: '可信边界（地基）', en: 'Trusted Boundary' }, desc: { zh: '租户级隔离 · 不可篡改审计链 · 反锁定完整导出 · 四档灵活部署', en: 'Tenant isolation · Immutable hash audit · Anti-lock-in full export' } },
    { code: 'P2', title: { zh: '闭环质量运营（第一价值）', en: 'Closed-Loop Ops' }, desc: { zh: '实时 SPC + NCR / 8D / CAPA / SCAR 端到端强闭环，满足严格审厂自证', en: 'Real-time SPC + NCR/8D/CAPA/SCAR end-to-end closure' } },
    { code: 'P3', title: { zh: '开放工业生态（横向）', en: 'Open Ecosystem' }, desc: { zh: 'ERP / MES 无缝协同，日常群聊与移动表单伴随式触发，零额外填表负担', en: 'ERP/MES links + ambient capture from daily floor chats' } },
    { code: 'P4', title: { zh: '可解释 AI 助手（后置乘数）', en: 'Explainable AI Copilot' }, desc: { zh: 'Cpk 概率预警 · 历史案例召回 · SIP/8D 智能草拟（全程可追溯署名）', en: 'Cpk alerts · Past-case recall · Audited SIP/8D drafting' } },
  ],
};

export interface TeamVideoItem {
  id: string;
  src: string;
  poster: string;
  badge: BiText;
  duration: string;
  title: BiText;
  subtitle: BiText;
  highlights: BiText[];
}

export const TEAM_VIDEOS: TeamVideoItem[] = [
  {
    id: 'flagship-team-sys',
    src: './videos/qms-ai-flagship.mp4',
    poster: './photos/sys-355-3.jpg',
    badge: { zh: '团队 × 系统 · 旗舰实景片', en: 'Team & System · Flagship' },
    duration: '06:00',
    title: { zh: 'QMS AI 核心团队与可进化智能体系统演示', en: 'QMS AI Core Team & Evolvable Agent System' },
    subtitle: {
      zh: '5 位跨国核心成员联合出镜，完整实演 AI Agent 首页、跨厂公平性趋势看板、多角色量化协同决策与一线极简拍照录入闭环。',
      en: 'Introducing our 5 core builders alongside live walkthroughs of Agent Home, multi-plant fairness analytics, multi-role quantitative decisions, and rapid shop-floor intake.',
    },
    highlights: [
      { zh: '五位实战专家与硅谷 AI 架构师全景介绍', en: '5 manufacturing & AI leaders introduced' },
      { zh: '从单点看板演进为多智能体协同决策工作台', en: 'Multi-agent decision flow beyond static charts' },
      { zh: '拍照+说话自动拆解 24 项结构化质量字段入库', en: 'Photo + voice auto-parsed into 24 fields' },
    ],
  },
  {
    id: 'pokayoke-promo',
    src: './videos/ai-pokayoke-shotcraft.mp4',
    poster: './photos/ui-iqc-arch.jpg',
    badge: { zh: '系统理念 · 专家顾问团', en: 'Vision & Advisory · Promo' },
    duration: '02:30',
    title: { zh: 'AI 原生防错与止损系统：为什么建 & 顾问团阵容', en: 'AI Poka-Yoke & Loss Prevention: Why & Who' },
    subtitle: {
      zh: '直面制造企业“向外卷价格”与“向内堵失血”的战略抉择：用真实成本测算揭开千万级质量损失黑洞，展示跨界专家团打造 4 大引擎的过程。',
      en: 'Exposing hidden annual quality loss black holes and presenting how our cross-disciplinary advisory team built 4 AI poka-yoke engines.',
    },
    highlights: [
      { zh: '直观测算质量失败成本与防错止损 ROI', en: 'Hidden COQ breakdown & loss-prevention ROI' },
      { zh: '硅谷架构 × 顶尖高校 AI × 精益六西格玛黑带联手', en: 'Silicon Valley × Top AI × Six Sigma Black Belts' },
      { zh: '筑牢质量底盘，向内止损增效才有底气拓展市场', en: 'Stronger quality floor drives sustainable growth' },
    ],
  },
  {
    id: '8d-methodology',
    src: './videos/8d-cocreate.mp4',
    poster: './photos/team-dinner-thumbsup.jpg',
    badge: { zh: '方法论共创 · 8D 实战', en: 'Methodology · 8D Practice' },
    duration: '01:55',
    title: { zh: '8D 闭环实战：质量扫地僧联合共创特辑', en: '8D Closed-Loop Field Playbook (Co-Created)' },
    subtitle: {
      zh: '拒绝形式主义填表！阐释 D0–D8「先止血遏制、再深挖根因、最后系统换骨」的实战脉络，传递“渡己、渡人、更渡产品”的团队信念。',
      en: 'Rejecting superficial form-filling: D0–D8 field discipline ("contain first, diagnose root cause, re-architect the process").',
    },
    highlights: [
      { zh: 'D3 紧急遏制与 D4 真因排查的核心分水岭', en: 'Critical split between D3 containment & D4 RCA' },
      { zh: '把每次客诉改善沉淀成可防再发的组织规则', en: 'Turning complaints into permanent prevention' },
    ],
  },
  {
    id: 'quality-roles',
    src: './videos/quality-roles-overview.mp4',
    poster: './photos/ui-sab-pokayoke.jpg',
    badge: { zh: '行业公益 · 质量认知赋能', en: 'Public Mission · Role Guide' },
    duration: '03:15',
    title: { zh: '制造业质量管理岗位全景：系统赋能千万质量人', en: 'Manufacturing Quality Roles Panorama' },
    subtitle: {
      zh: '来自「质量扫地僧」行业公益分享，全面梳理 IQC / IPQC / OQC / QE / SQE / QMS 体系岗位矩阵与双通道职业成长路径。',
      en: 'Public educational guide mapping IQC, IPQC, OQC, QE, SQE, Lab & QMS career ladders to help engineers grow faster.',
    },
    highlights: [
      { zh: '清晰定义来料/制程/出货/体系全链路职责边界', en: 'Clear responsibility matrix across all Q-roles' },
      { zh: '践行“免费帮 10,000+ 人建立质量信仰”的社会初心', en: 'Open educational mission for the broader industry' },
    ],
  },
];

export interface SystemUiItem {
  id: string;
  category: 'agent' | 'twin3d' | 'field';
  src: string;
  tag: BiText;
  title: BiText;
  desc: BiText;
  demoUrl?: string;
}

export const SYSTEM_UI_GALLERY: SystemUiItem[] = [
  {
    id: 'ui-neural-os',
    category: 'agent',
    src: './photos/sys-355-1.jpg',
    tag: { zh: '水母神经网络 · 文控审计', en: 'Neural SOP · Audit' },
    title: { zh: 'QMS OS 质量体系神经网络（水母与光）', en: 'QMS OS Quality Neural Panorama' },
    desc: {
      zh: '将 155 份受控规程、516 条引用链与 156 组双向共振关系可视化铺开，搭配 AI 审厂助手直接下钻条款冲突与 8D 案例。',
      en: 'Maps 155 controlled documents and 516 live citation edges with an AI audit copilot to spot policy gaps before external audits.',
    },
    demoUrl: './systems/355-demo/neural-creator/index.html',
  },
  {
    id: 'ui-npi-hub',
    category: 'agent',
    src: './photos/sys-355-2.jpg',
    tag: { zh: '355 中枢 · 门禁入口', en: '355 Hub · Gate' },
    title: { zh: '355 NPI 智能体协同中枢与多流程闭环', en: '355 NPI Agent Coordination Hub' },
    desc: {
      zh: '以「3 控制底座 · 5 业务流程 · 5 步循环」串联新物料认证、IQC 检验、制程停复线与文控受控，权限隔离可交互演练。',
      en: 'Connects New Material Qualification, IQC, Line Stop/Release, and Document Control under one role-guarded multi-agent hub.',
    },
    demoUrl: './systems/355-demo/login.html',
  },
  {
    id: 'ui-iqc-tower',
    category: 'agent',
    src: './photos/sys-355-3.jpg',
    tag: { zh: 'IQC 控制塔 · 智能决策', en: 'IQC Tower · Decision' },
    title: { zh: 'IQC 智能体全景控制塔（7 层架构）', en: 'IQC Agentic Control Tower' },
    desc: {
      zh: '左侧汇聚图纸/PEBS/历史缺陷输入，中间大脑完成风险定级与动态抽样派工，右侧触达 SQE 与检验员执行闭环。',
      en: 'Unifies drawings, incoming lots, and defect history into risk-scored dynamic sampling dispatch and role-based closure.',
    },
    demoUrl: './demos/iqc-agent-architecture.html',
  },
  {
    id: 'ui-qa-docs',
    category: 'agent',
    src: './photos/ui-355-neural.jpg',
    tag: { zh: '体系 AI · 智能问答', en: 'QMS AI · Q&A' },
    title: { zh: '受控文件智能问答与关联图谱工作台', en: 'Controlled Document AI Q&A Workbench' },
    desc: {
      zh: '一线随时自然语言查询文件升版、不合格隔离与 8D 闭环判定口径，回答直指现行有效受控条款并展示关系拓扑。',
      en: 'Instant frontline natural-language guidance strictly grounded in active controlled SOPs and revision dependency graphs.',
    },
    demoUrl: './systems/355-demo/system-ai.html',
  },
  {
    id: 'ui-sip-gen',
    category: 'agent',
    src: './photos/ui-355-sip.jpg',
    tag: { zh: '图纸识读 · SIP 生成', en: 'CAD Read · SIP' },
    title: { zh: '图纸 → SIP 检验计划智能生成工作台', en: 'Drawing-to-SIP Generation Workbench' },
    desc: {
      zh: 'AI 解析工程图纸特征并按标准模板组装检验项目草稿，低置信项亮黄挂起、关键风险需工程师人工审批方可生效。',
      en: 'Extracts blueprint dimensions into structured SIP drafts with human-in-the-loop approval before releasing to the line.',
    },
    demoUrl: './demos/sip-generator.html',
  },
  {
    id: 'ui-3d-cockpit',
    category: 'twin3d',
    src: './photos/ui-3d-cockpit.jpg',
    tag: { zh: '3D 孪生 · 产线驾舱', en: '3D Twin · Cockpit' },
    title: { zh: '3# 厂房 AIDC 集装箱总装数字孪生驾驶舱', en: 'AIDC Assembly 3D Digital Twin Cockpit' },
    desc: {
      zh: '86 个物理工位实时映射生产节拍、不良品区隔与异常停线红灯，质量早会可直接点击工位钉死异常根因。',
      en: 'Real-time 3D shop-floor telemetry across 86 bays mapping live takt, quarantine zones, and instant station-level defect pinpointing.',
    },
    demoUrl: './demos/aidc-3d-cockpit.html',
  },
  {
    id: 'ui-3d-sip',
    category: 'twin3d',
    src: './photos/ui-3d-sip.jpg',
    tag: { zh: '3D 检验地图 · 立体防漏', en: '3D Map · Poka-Yoke' },
    title: { zh: '机柜结构件 3D 质量检验地图（53 条控制点）', en: 'Cabinet 3D Quality Inspection Map' },
    desc: {
      zh: '彻底告别晦涩二维表格：把 12 处关键部位与 53 条检验重点直接锚定在 3D 结构模型上，精准标示漏检失效风险。',
      en: 'Replaces flat inspection tables by pinning 53 quality checkpoints directly onto an interactive 3D CAD mesh with failure risk cues.',
    },
    demoUrl: './demos/sip-3d-map.html',
  },
  {
    id: 'ui-sab-arch',
    category: 'twin3d',
    src: './photos/ui-sab-pokayoke.jpg',
    tag: { zh: '355 × SAB · 方法论底座', en: '355 × SAB · Architecture' },
    title: { zh: '“355”框架下 NPI 与 SAB 分级防呆架构图', en: '"355" Framework & SAB Poka-Yoke Model' },
    desc: {
      zh: '把“感知→内容生成→风险判断→任务编排→受控执行→验证→沉淀”横向能力嵌进五大业务主线，让结果自动回写控制底座。',
      en: 'Embeds 7 horizontal agent capabilities across 5 NPI workflows with automated feedback writing back into controlled baselines.',
    },
    demoUrl: './demos/sab-poka-yoke.html',
  },
  {
    id: 'ui-wps-board',
    category: 'field',
    src: './photos/sys-wps.jpg',
    tag: { zh: '工厂实景 · 轻量化闭环', en: 'Shop Floor · Light QMS' },
    title: { zh: 'A 厂区质量日报看板（WPS 多维表实时闭环）', en: 'Plant A Daily Quality Closure Dashboard' },
    desc: {
      zh: '零重资产包袱即可在多车间落地的轻量化质量闭环看板，实时跟踪 Open/Ongoing/Close 状态并自动触发未回复提醒。',
      en: 'Lightweight multi-workshop daily closure board tracking Open/Closed ratios, top defect Paretos, and automated escalation.',
    },
    demoUrl: 'https://www.kdocs.cn/l/cp0oiLGVMuTA',
  },
  {
    id: 'ui-aitqm-app',
    category: 'field',
    src: './photos/sys-aitqm.jpg',
    tag: { zh: '行业普惠 · 品质道场', en: 'Open Tools · aitqm.cn' },
    title: { zh: '品质道场 AI 工具集（10 项一线实用质量工具）', en: 'AITQM Quality AI Mobile Toolbox' },
    desc: {
      zh: '面向全国制造业同行的公益与实战工具箱：覆盖 8D 闭环助手、QCC 报告、SPC 能力分析及钣金/SMT/螺钉等场景排故。',
      en: 'Publicly accessible mobile quality toolbox featuring 8D Closure Helper, QCC, SPC analyzer, and domain troubleshooting guides.',
    },
    demoUrl: 'https://www.aitqm.cn',
  },
];

export const TEAM_MEMBERS = [
  {
    name: { zh: '肖玉丰（Simon / 丰哥）', en: 'Simon Xiao' },
    role: { zh: '质量管理专家 · 数字化转型负责人', en: 'Quality Expert · Digital Transformation' },
    domain: { zh: '质量实战 × 数字化架构', en: 'Quality × Digital Lead' },
    location: { zh: '广东东莞', en: 'Dongguan' },
    bio: { zh: '23 年制造业质量实战，CAQ 六西格玛黑带，「质量扫地僧」主理人，主导 355 框架与零缺陷体系落地。', en: '23 yrs in manufacturing quality, CAQ Six Sigma Black Belt, creator of Master Sweeper of Quality.' },
  },
  {
    name: { zh: '赵伟（David Zhao）', en: 'David Wei Zhao' },
    role: { zh: 'CEO · 业务与全生态总架构', en: 'CEO · Strategy & QMS Ecology' },
    domain: { zh: '战略业务 × 领域建模', en: 'Business & Domain Spec' },
    location: { zh: '中国广东', en: 'Guangdong' },
    bio: { zh: '统筹 QMS-OS 商业化战略、行业标准共创与产研生态合作，深耕精密制造质量运营体系。', en: 'Leads commercialization, manufacturing partnerships, and QMS domain operational frameworks.' },
  },
  {
    name: { zh: 'Alex J.', en: 'Alex J.' },
    role: { zh: 'CTO · 首席智能体系统架构师', en: 'CTO · Chief Architect' },
    domain: { zh: '硅谷架构 × 工业自动化', en: 'Agentic & Industrial Architecture' },
    location: { zh: '硅谷 / 温哥华', en: 'SF Bay / Vancouver' },
    bio: { zh: '十余年 SaaS、多智能体 AI 与工业自动化创业经验，主导 QMS-OS 多租户安全与可进化工作流底座。', en: 'Veteran SaaS, Agentic AI & industrial automation builder leading QMS-OS workflow architecture.' },
  },
  {
    name: { zh: '吴嘉亮（Paul Jialiang Wu）', en: 'Paul Jialiang Wu, Ph.D.' },
    role: { zh: '联合创始人 · AI 架构师', en: 'Co-Founder · AI Architect' },
    domain: { zh: 'AI 算法 × 证据闭环引擎', en: 'AI Engineering & Governance' },
    location: { zh: '硅谷', en: 'Silicon Valley' },
    bio: { zh: '中大数学系，佐治亚理工博士，前耶鲁科研人员；主导 QMS-OS 状态飞轮、SPC 引擎与可执行宪章设计。', en: 'SYSU Math, Georgia Tech Ph.D., ex-Yale researcher; architects QMS-OS closed-loop flywheel & Copilot.' },
    link: 'https://agentic-portfolio-lovat.vercel.app/',
  },
  {
    name: { zh: '刘伟', en: 'Wei Liu' },
    role: { zh: '供应链质量管理专家', en: 'Supply Chain Quality Expert' },
    domain: { zh: '供方质量 × 业务规则验证', en: 'SCAR & Process Validation' },
    location: { zh: '中国广东', en: 'Guangdong' },
    bio: { zh: '深耕头部制造业供应链与制程质量工程，负责 SCAR、IQC 抽样转移与现场防呆业务规则严苛校验。', en: 'Supply chain & process quality veteran validating SCAR, IQC switching rules, and shop-floor poka-yoke.' },
  },
  {
    name: { zh: '李沅晋', en: 'Yuanjin Li' },
    role: { zh: 'AI 研发工程师', en: 'AI Engineering' },
    domain: { zh: '智能体原型 × 数据链路', en: 'Agent Prototypes' },
    location: { zh: 'UC Berkeley', en: 'UC Berkeley' },
    bio: { zh: '加州大学伯克利分校背景，协助推进智能体原型开发、前端交互体验与多源数据解析实验。', en: 'UC Berkeley contributor advancing AI agent prototypes and interactive UI experiments.' },
  },
  {
    name: { zh: '许琳', en: 'Lin Xu' },
    role: { zh: '团队运营与内容协作支持', en: 'Operations & Community' },
    domain: { zh: '共创协同 × 行业内容', en: 'Ops & Content Support' },
    location: { zh: '中国', en: 'China' },
    bio: { zh: '统筹团队日常研发协作节奏、科普视频共创排期与「质量扫地僧」全网公益内容传播。', en: 'Coordinates R&D team cadence, educational video co-creation, and community outreach.' },
  },
];

export const RESEARCH_REPORTS = [
  {
    id: 'qms-10x-covenant',
    tag: { zh: '开源底座 · QMS-OS v2', en: 'QMS-OS · Architecture & Covenant' },
    date: '2026-11',
    title: { zh: 'QMS-OS 可信质量中枢与可执行创始人宪章', en: 'QMS-OS Trusted Hub & Executable Covenant' },
    coreQuote: {
      zh: '“把愿景与价值观写成有证据信号、有节奏、有门禁的可执行契约；把每条质量记录建成在审厂与追责时能自证清白的证据链。”',
      en: '“Encode values into verifiable evidence gates, and build every quality record to stand up cleanly under legal or customer audit.”',
    },
    sections: [
      {
        heading: { zh: '一、16 模块融合统一「质量事件」飞轮', en: '1. 16 Modules → Unified Quality Flywheel' },
        points: [
          { zh: 'FastAPI 异步 + Vue 3 + PostgreSQL 多租户隔离（company_id 强过滤），覆盖 IQC/IPQC/OQC、SPC、8D 客诉、7 段客退、SCAR、文控与仪器校准。', en: 'Multi-tenant FastAPI + Vue 3 + PostgreSQL covering IQC/IPQC/OQC, SPC, 8D, SCAR, Docs, and Calibration.' },
          { zh: '原生实时 SPC 引擎（8 条 WE/Nelson 规则 + Cpk 预警）自动拉起 D3 临时遏制、NCR 与 SCAR 闭环，拒绝“只告警不拦截”。', en: 'Native 8-rule SPC & Cpk engine auto-spawns D3 containment, NCR, and SCAR drafts.' },
          { zh: '终态只读 + 不可篡改审计账本：AI 只做建议与草稿（Copilot 只读演示），关键审批 100% 由具名工程师签字确认。', en: 'Immutable terminal states and audited human-signed approvals for every AI-drafted action.' },
        ],
      },
      {
        heading: { zh: '二、创始人宪章与治理门禁机制', en: '2. Executable Covenant & Governance Gates' },
        points: [
          { zh: '彻底担当 · 高信任透明 · 逆境勇气 · 使命对齐 · 持续成长五大准则全部绑定 ledger 决策记录与季度硬门复盘。', en: 'Five core values bound directly to ledger decision logs and quarterly mutual sign-off gates.' },
          { zh: '坚持声誉高于短期利润与“反锁定”数据主权：默认不跨租户训练 AI，客户可随时一键完整导出全部质量数据。', en: 'Strict data sovereignty: zero cross-tenant AI training by default and full one-click ZIP export.' },
        ],
      },
    ],
  },
  {
    id: 'qms-os',
    tag: { zh: '研究报告 v1.0', en: 'Report v1.0' },
    date: '2026-11-12',
    title: { zh: 'QMS-OS：未来制造业质量管理形态研究报告', en: 'QMS-OS: Future Manufacturing Quality Management' },
    coreQuote: {
      zh: '“让机器承担感知、计算与执行的速度，让人保留理解、判断、授权与责任的深度。”',
      en: '"Let machines carry speed; let humans keep understanding, judgment, and accountability."',
    },
    sections: [
      {
        heading: { zh: '一、三个现实问题', en: '1. Three Structural Realities' },
        points: [
          { zh: '系统分散：质量事实散落在 QMS、ERP、MES、Excel 与群聊中，跨系统追溯困难。', en: 'Fragmented systems across QMS, ERP, MES, Excel, and chats.' },
          { zh: '文件与现场“两张皮”：记录存在不代表执行符合有效版本，需绑定规则、对象与证据链。', en: 'Policy-execution gap: logs must bind to active rule versions and evidence.' },
          { zh: '方法未一体化：将 SAB、防呆、8D、FMEA、SIP 的判断逻辑嵌入 AI 运行，而非简单替代。', en: 'Encode proven methods (SAB, 8D, FMEA, SIP) directly into AI workflows.' },
        ],
      },
      {
        heading: { zh: '二、“五个不是”主张', en: '2. Five Core Boundaries' },
        points: [
          { zh: '不是推倒重来：连接已有系统与防呆实践，解决跨系统闭环。', en: 'Not rip-and-replace: connects existing systems and poka-yoke.' },
          { zh: '不是文件电子化：验证规则版本、现场对象、原始证据与授权的一致性。', en: 'Not mere paper digitization: enforces rule-to-evidence consistency.' },
          { zh: '不是 AI 外挂与无人化：AI 负责感知与关联，人保留复核、例外判断与最终责任。', en: 'Not an AI bolt-on: humans retain final judgment and accountability.' },
        ],
      },
    ],
  },
  {
    id: 'ai-paradigm',
    tag: { zh: '论文初稿', en: 'Working Paper' },
    date: '2026-11',
    title: { zh: '中国制造业 AI 管理范式变化的长期讨论', en: 'AI Management Paradigm Shift in Manufacturing' },
    coreQuote: {
      zh: '提出「伴随式质量管理」与「有选择的组织记忆」：让日常群聊协作沉淀为可复用的组织知识。',
      en: '"Ambient Quality Management" & "Selective Organizational Memory": turning daily collaboration into reusable knowledge.',
    },
    sections: [
      {
        heading: { zh: '一、三层张力与核心概念', en: '1. Core Concepts' },
        points: [
          { zh: '宏观产业规模不等于单个工厂过程稳定；现场往往依赖少数骨干的高成本救火。', en: 'Macro scale does not guarantee plant-level process stability.' },
          { zh: '伴随式质量管理：在不增加一线额外填表负担的前提下，捕获并结构化异常处置过程。', en: 'Captures exception handling naturally without extra paperwork.' },
        ],
      },
      {
        heading: { zh: '二、扩展质量成本视角', en: '2. Expanded Cost of Quality' },
        points: [
          { zh: '在传统 PAF（预防/鉴定/失效）之外，显式核算“跨部门协调成本”与“增量 AI 成本”。', en: 'Explicitly accounts for Coordination Cost & Incremental AI Cost beyond PAF.' },
        ],
      },
    ],
  },
  {
    id: 'iqc-tower',
    tag: { zh: '工程方案 v1.0', en: 'Engineering Spec' },
    date: '2026-09',
    title: { zh: 'IQC 控制塔第二期建设方案', en: 'IQC Control Tower Phase II' },
    coreQuote: {
      zh: 'AI 只生成草稿和建议，不能自行批准；待人工复核事项未完成时，不得绕过提交条件。',
      en: 'AI drafts and recommends, never self-approves; human gates cannot be bypassed.',
    },
    sections: [
      {
        heading: { zh: '一、端到端主线', en: '1. End-to-End Flow' },
        points: [
          { zh: '图纸/规范 → SIP 草稿 → 人工批准 → 批次抽样与派工 → 历史案例提醒 → 异常闭环与知识更新。', en: 'Specs → AI SIP Draft → Human Sign-off → Sampling & Dispatch → Closure.' },
        ],
      },
      {
        heading: { zh: '二、七层控制塔架构', en: '2. Seven-Layer Architecture' },
        points: [
          { zh: '全局总览、数据输入、智能体决策、角色工作台、业务闭环、知识规则库与系统集成。', en: 'Overview, Ingestion, Agent Decisions, Role Workbenches, Closure, Knowledge, Integration.' },
        ],
      },
    ],
  },
];
