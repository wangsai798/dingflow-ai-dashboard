import {
  BarChart3,
  Bot,
  BrainCircuit,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  Factory,
  GraduationCap,
  HeartHandshake,
  Landmark,
  MessageSquareText,
  Network,
  Presentation,
  RadioTower,
  ShoppingBag,
  Sparkles,
  Target,
  UsersRound,
  Workflow
} from "lucide-react";

export const navItems = ["AI会议", "AI销售", "AI知识库", "AI审批"];

export const transformationMetrics = [
  { label: "企业AI转型指数", value: "86.4", delta: "+18.2%", icon: Sparkles },
  { label: "AI成熟度评分", value: "A-", delta: "流程级落地", icon: BarChart3 },
  { label: "组织协同效率", value: "42%", delta: "环比提升", icon: Network },
  { label: "自动化覆盖流程", value: "128", delta: "+31条", icon: Workflow }
];

export const efficiencyItems = [
  { label: "会议耗时", before: 12.5, after: 5.2, unit: "小时/周" },
  { label: "审批耗时", before: 18, after: 6.5, unit: "小时/单" },
  { label: "客户方案制作", before: 9.5, after: 1.8, unit: "小时/份" },
  { label: "日报周报", before: 5.5, after: 0.8, unit: "小时/人" }
];

export const workflowSteps = [
  { title: "会议", detail: "钉钉会议录音与纪要采集", icon: MessageSquareText },
  { title: "AI总结", detail: "提炼决策、风险、责任人", icon: BrainCircuit },
  { title: "自动待办", detail: "生成任务并分配到团队", icon: CheckCircle2 },
  { title: "自动审批", detail: "补齐表单并触发流程", icon: ClipboardCheck },
  { title: "同步钉钉", detail: "消息、任务、知识库闭环", icon: RadioTower }
];

export const industries = [
  {
    name: "制造业",
    icon: Factory,
    pain: "设备异常响应慢，产销协同割裂，质量复盘依赖人工经验。",
    solution: "构建生产 Copilot，自动读取工单、质检、库存和会议纪要，生成排产建议与异常处理方案。",
    roi: "预计减少 32% 停线时间，提升 18% 订单准交率。",
    agents: ["生产计划Agent", "质检Agent", "供应链Agent"]
  },
  {
    name: "零售",
    icon: ShoppingBag,
    pain: "门店反馈分散，活动复盘滞后，会员运营缺少实时洞察。",
    solution: "AI自动汇总门店日报、舆情、销售数据，生成区域运营策略与私域触达话术。",
    roi: "活动策划效率提升 4.6 倍，会员复购率提升 12%。",
    agents: ["门店运营Agent", "会员增长Agent", "客服Agent"]
  },
  {
    name: "金融",
    icon: Landmark,
    pain: "合规审查链路长，客户方案制作成本高，投研信息过载。",
    solution: "行业知识库 + 合规 Agent + 销售 Agent 联动，自动生成客户方案、风险提示和会议材料。",
    roi: "客户方案制作从 2 天缩短到 2 小时，合规漏检风险下降 28%。",
    agents: ["合规Agent", "投研Agent", "客户经理Agent"]
  },
  {
    name: "基金会/公益",
    icon: HeartHandshake,
    pain: "项目执行材料分散，捐赠人沟通弱，影响力报告制作周期长。",
    solution: "AI沉淀项目资料，自动生成捐赠反馈、影响力报告和项目风险提醒。",
    roi: "报告制作效率提升 70%，项目透明度与捐赠人触达显著提升。",
    agents: ["项目Agent", "传播Agent", "财务Agent"]
  },
  {
    name: "教育",
    icon: GraduationCap,
    pain: "教务问答重复，招生线索跟进不稳定，教学质量复盘慢。",
    solution: "AI教务助手统一回答制度、课程、排课问题，并对招生与教学数据做周度分析。",
    roi: "教务咨询自动化率 64%，线索跟进及时率提升 35%。",
    agents: ["教务Agent", "招生Agent", "教学质量Agent"]
  }
];

export const dingFlowModules = [
  {
    title: "AI会议助手",
    icon: MessageSquareText,
    features: ["自动生成会议纪要", "自动提取待办事项", "自动同步钉钉任务"],
    scenario: "项目周会结束后 20 秒内生成纪要、负责人、截止时间并推送到群待办。"
  },
  {
    title: "AI销售助手",
    icon: CircleDollarSign,
    features: ["输入客户行业", "生成AI解决方案", "生成ROI分析", "生成客户拜访提纲"],
    scenario: "销售输入客户行业与规模，AI自动产出拜访材料、PPT大纲和价值测算。"
  },
  {
    title: "AI知识库",
    icon: Building2,
    features: ["企业制度问答", "HR流程问答", "IT帮助台问答"],
    scenario: "员工直接问“报销差旅怎么走”，AI返回制度依据、表单入口和审批人。"
  },
  {
    title: "AI审批助手",
    icon: ClipboardCheck,
    features: ["自然语言发起审批", "自动生成审批单", "自动推送钉钉消息"],
    scenario: "一句话描述采购需求，AI补齐预算、供应商、风险项并拉起审批流。"
  }
];

export const agents = [
  { name: "AI销售助手", role: "客户洞察、方案生成、ROI测算", load: 86, icon: Target },
  { name: "AI HR助手", role: "招聘筛选、制度问答、OKR跟踪", load: 74, icon: UsersRound },
  { name: "AI运营助手", role: "日报周报、活动复盘、增长建议", load: 91, icon: Presentation },
  { name: "AI客服助手", role: "工单分类、知识召回、质检分析", load: 68, icon: Bot },
  { name: "AI知识库助手", role: "知识沉淀、权限问答、经验复用", load: 79, icon: BrainCircuit }
];

export const cockpitCards = [
  { label: "AI处理任务数", value: "24,816", trend: "+36%" },
  { label: "节省工时", value: "7,428h", trend: "+51%" },
  { label: "自动化流程", value: "128", trend: "+31" },
  { label: "AI调用次数", value: "312k", trend: "+88%" },
  { label: "协同效率提升", value: "42%", trend: "+12%" }
];

export const ceoInsights = [
  "销售方案产出效率提升明显，建议优先复制到华东大客户团队。",
  "审批平均等待时长仍高于行业标杆，采购与合同流程可继续拆解自动化节点。",
  "知识库命中率达到 78%，HR 与 IT 高频问题具备进一步无人值守条件。"
];

export const roadmap = [
  "L1 工具接入：会议、审批、知识库完成 AI 助手化",
  "L2 流程嵌入：AI 自动生成待办、表单、消息与报告",
  "L3 Agent协同：销售、HR、运营、客服多Agent按业务目标协作",
  "L4 经营驾驶舱：CEO 可实时查看组织效率、ROI 与风险建议"
];

export const aiExamples = [
  {
    role: "user",
    content: "帮我为一家制造业客户生成AI转型方案。"
  },
  {
    role: "assistant",
    content:
      "建议从生产异常响应、质量复盘、销售预测三个场景切入。首期部署生产计划Agent、质检Agent与销售方案Agent，预计8周完成试点，减少32%异常等待时间。"
  }
];
