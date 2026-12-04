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
    zh: '精益六西格玛黑带，质量数字化转型负责人，质量管理顾问。长期做两件事：把现场问题追到根因、固化进系统、闭环到不再发生；把质量经验做成一线能用的数字化工具。敬畏质量，坚守良知，尊重事实。',
    en: 'Lean Six Sigma Black Belt, head of quality digital transformation, and quality management consultant. Has long done two things: trace shop-floor problems to the root cause, lock the fix into the system, and close the loop so they do not recur; turn quality experience into digital tools the front line can use. Revere quality, hold to conscience, respect facts.',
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
  { src: './photos/team-thumbsup.jpg', caption: { zh: '阶段性里程碑团队合影', en: 'Milestone Team Photo' } },
  { src: './photos/team-dinner.jpg', caption: { zh: '跨地域核心团队交流合影', en: 'Cross-Regional Team Gathering' } },
];

export const TEAM_MEMBERS = [
  {
    name: { zh: '肖玉丰（Simon / 丰哥）', en: 'Simon Xiao' },
    role: { zh: '质量管理专家 · 数字化转型负责人', en: 'Quality Expert · Digital Transformation' },
    location: { zh: '广东东莞', en: 'Dongguan' },
    bio: PROFILE.subline,
  },
  {
    name: { zh: '赵伟', en: 'Wei Zhao' },
    role: { zh: 'CEO · 负责业务', en: 'CEO · Business' },
    location: { zh: '中国', en: 'China' },
    bio: { zh: '统筹商业化战略、客户拓展与产业生态合作。', en: 'Leads business strategy & enterprise partnerships.' },
  },
  {
    name: { zh: 'Alex J.', en: 'Alex J.' },
    role: { zh: 'CTO · 系统总架构', en: 'CTO · Chief Architect' },
    location: { zh: '温哥华 / 硅谷', en: 'Vancouver / SF Bay' },
    bio: { zh: '中大校友，十余年挚友；SaaS、智能体 AI 与工业自动化创业背景。', en: 'SYSU alumnus; SaaS, Agentic AI & industrial automation leader.' },
  },
  {
    name: { zh: '吴嘉亮（Paul Jialiang Wu）', en: 'Paul Jialiang Wu, Ph.D.' },
    role: { zh: 'AI 架构师', en: 'AI Architect' },
    location: { zh: '硅谷', en: 'Silicon Valley' },
    bio: { zh: '中大数学系，佐治亚理工博士，前耶鲁计算免疫学研究员，主导多智能体架构。', en: 'SYSU Math, Georgia Tech Ph.D., ex-Yale researcher; multi-agent architect.' },
    link: 'https://agentic-portfolio-lovat.vercel.app/',
  },
  {
    name: { zh: '刘伟', en: 'Wei Liu' },
    role: { zh: '质量管理专家', en: 'Quality Expert' },
    location: { zh: '广东', en: 'Guangdong' },
    bio: { zh: '深耕头部供应链与制程质量工程，负责业务规则验证。', en: 'Supply chain & process quality engineering veteran.' },
  },
  {
    name: { zh: '李沅晋', en: 'Yuanjin Li' },
    role: { zh: 'AI 研发成员', en: 'AI Engineering' },
    location: { zh: 'UC Berkeley', en: 'UC Berkeley' },
    bio: { zh: '加州大学伯克利分校在读，协助推进智能体原型研发。', en: 'UC Berkeley student collaborating on AI agent prototypes.' },
  },
  {
    name: { zh: '许琳', en: 'Lin Xu' },
    role: { zh: '运营与协作支持', en: 'Operations' },
    location: { zh: '中国', en: 'China' },
    bio: { zh: '负责团队日常线上协作与内容运营支持。', en: 'Supports online operations & coordination.' },
  },
];

export const RESEARCH_REPORTS = [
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
