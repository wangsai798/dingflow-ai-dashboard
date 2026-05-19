"use client";

import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Bell,
  Bot,
  ChevronRight,
  ClipboardList,
  LineChart,
  Menu,
  Moon,
  PanelRightOpen,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Workflow,
  Zap
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  agents,
  ceoInsights,
  cockpitCards,
  dingFlowModules,
  efficiencyItems,
  industries,
  navItems,
  roadmap,
  transformationMetrics,
  workflowSteps
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  from: "ai" | "user";
  text: string;
};

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: "easeOut" }
};

export default function Home() {
  const [dark, setDark] = useState(false);
  const [industryIndex, setIndustryIndex] = useState(0);
  const [roiHours, setRoiHours] = useState(720);
  const [showChat, setShowChat] = useState(true);
  const selectedIndustry = industries[industryIndex];
  const roi = useMemo(() => Math.round(roiHours * 180 * 0.62), [roiHours]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid-light bg-[size:44px_44px] opacity-70" />
      <Header dark={dark} setDark={setDark} />

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:pb-16 lg:pt-12">
        <motion.div {...fadeUp} className="flex flex-col justify-center">
          <Badge className="mb-5 w-fit gap-2 border-primary/30 bg-primary/10 text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            钉钉生态 · 企业AI转型展示平台
          </Badge>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-normal text-foreground sm:text-5xl lg:text-6xl">
            让AI成为企业的超级协作者
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            基于钉钉生态的企业级AI Agent平台，把会议、审批、销售、HR、知识库与经营驾驶舱串成可度量的组织效率系统。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg">
              免费体验 <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg">
              <Play className="mr-2 h-4 w-4" />
              查看Demo
            </Button>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {transformationMetrics.map((metric) => (
              <Card key={metric.label} className="p-4">
                <metric.icon className="mb-3 h-5 w-5 text-primary" />
                <div className="text-2xl font-semibold">{metric.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{metric.label}</div>
                <div className="mt-2 text-xs font-medium text-primary">{metric.delta}</div>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp} className="relative">
          <DashboardPreview />
        </motion.div>
      </section>

      <SectionHeader
        eyebrow="Efficiency Before / After"
        title="组织效率分析"
        description="把企业AI化前后的时间成本直接量化，客户能立刻看到ROI和流程价值。"
      />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {efficiencyItems.map((item, index) => {
          const saved = Math.round(((item.before - item.after) / item.before) * 100);
          return (
            <motion.div key={item.label} {...fadeUp} transition={{ delay: index * 0.05 }}>
              <Card className="h-full p-5">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">{item.label}</div>
                  <Badge className="bg-primary/10 text-primary">-{saved}%</Badge>
                </div>
                <div className="mt-5 space-y-4">
                  <ProgressRow label="AI前" value={item.before} max={20} muted unit={item.unit} />
                  <ProgressRow label="AI后" value={item.after} max={20} unit={item.unit} />
                </div>
              </Card>
            </motion.div>
          );
        })}
      </section>

      <section className="mx-auto mt-8 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.2fr_.8fr] lg:px-8">
        <WorkflowDemo />
        <RoiCalculator roiHours={roiHours} setRoiHours={setRoiHours} roi={roi} />
      </section>

      <SectionHeader
        eyebrow="DingFlow AI Workspace"
        title="钉钉企业AI工作助手"
        description="不是单点聊天，而是嵌入会议、销售、知识库、审批和待办的企业工作台。"
      />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {dingFlowModules.map((mod, index) => (
          <motion.div key={mod.title} {...fadeUp} transition={{ delay: index * 0.05 }}>
            <Card className="group h-full overflow-hidden">
              <CardHeader>
                <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition group-hover:scale-105">
                  <mod.icon className="h-5 w-5" />
                </div>
                <CardTitle>{mod.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mod.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ChevronRight className="h-3.5 w-3.5 text-primary" />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-md bg-muted/60 p-3 text-sm leading-6 text-muted-foreground">
                  {mod.scenario}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="mx-auto mt-8 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <IndustrySolutions
          selectedIndustry={selectedIndustry}
          industryIndex={industryIndex}
          setIndustryIndex={setIndustryIndex}
        />
        <AgentLegion />
      </section>

      <section className="mx-auto mt-8 grid max-w-7xl gap-6 px-4 pb-12 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
        <CeoCockpit />
        <EmployeeAssistant />
      </section>

      <Roadmap />

      <button
        onClick={() => setShowChat((value) => !value)}
        className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow"
        aria-label="打开AI侧边栏"
      >
        <PanelRightOpen className="h-5 w-5" />
      </button>
      {showChat ? <AiSidebar /> : null}
    </main>
  );
}

function Header({
  dark,
  setDark
}: {
  dark: boolean;
  setDark: (value: boolean) => void;
}) {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-glow">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold">AI Transformation Dashboard</div>
            <div className="hidden text-xs text-muted-foreground sm:block">Powered by DingFlow AI</div>
          </div>
        </div>
        <nav className="hidden items-center gap-1 rounded-md bg-muted/60 p-1 lg:flex">
          {navItems.map((item) => (
            <a key={item} href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-card hover:text-foreground">
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Badge className="hidden gap-2 bg-primary/10 text-primary md:inline-flex">
            <Activity className="h-3.5 w-3.5" /> AI指数 86.4
          </Badge>
          <Button variant="ghost" size="icon" onClick={() => setDark(!dark)} aria-label="切换深色模式">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-sm font-semibold text-white sm:flex">
            CEO
          </div>
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}

function DashboardPreview() {
  return (
    <Card className="relative overflow-hidden p-5">
      <div className="absolute right-5 top-5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,.9)]" />
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <div className="text-sm text-muted-foreground">企业AI驾驶舱</div>
          <div className="mt-1 text-xl font-semibold">组织效率实时态势</div>
        </div>
        <Badge className="bg-emerald-500/10 text-emerald-500">Live</Badge>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {cockpitCards.slice(0, 4).map((card) => (
          <div key={card.label} className="rounded-lg border bg-card/70 p-4">
            <div className="text-xs text-muted-foreground">{card.label}</div>
            <div className="mt-2 text-2xl font-semibold">{card.value}</div>
            <div className="mt-1 text-xs text-primary">{card.trend}</div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-lg border bg-muted/40 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium">Agent协同链路</span>
          <span className="text-xs text-muted-foreground">会议 → 任务 → 审批 → 复盘</span>
        </div>
        <div className="flex items-center gap-2">
          {["销售", "HR", "运营", "知识库"].map((item, index) => (
            <div key={item} className="flex flex-1 items-center gap-2">
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, delay: index * 0.18, repeat: Infinity }}
                className="flex h-12 flex-1 items-center justify-center rounded-md bg-primary/10 text-sm font-medium text-primary"
              >
                {item}
              </motion.div>
              {index < 3 ? <div className="h-px w-6 origin-left animate-pulse-line bg-primary" /> : null}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div {...fadeUp} className="mx-auto max-w-7xl px-4 pb-5 pt-12 sm:px-6 lg:px-8">
      <Badge className="mb-3 bg-primary/10 text-primary">{eyebrow}</Badge>
      <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
      <p className="mt-3 max-w-3xl text-muted-foreground">{description}</p>
    </motion.div>
  );
}

function ProgressRow({
  label,
  value,
  max,
  unit,
  muted
}: {
  label: string;
  value: number;
  max: number;
  unit: string;
  muted?: boolean;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value}{unit}</span>
      </div>
      <div className="h-2 rounded-full bg-muted">
        <div
          className={cn("h-2 rounded-full", muted ? "bg-slate-400" : "bg-primary")}
          style={{ width: `${Math.min((value / max) * 100, 100)}%` }}
        />
      </div>
    </div>
  );
}

function WorkflowDemo() {
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">AI工作流演示</div>
          <h3 className="mt-1 text-xl font-semibold">会议到钉钉闭环自动流转</h3>
        </div>
        <Workflow className="h-5 w-5 text-primary" />
      </div>
      <div className="grid gap-3 md:grid-cols-5">
        {workflowSteps.map((step, index) => (
          <div key={step.title} className="relative">
            <motion.div
              animate={{ opacity: [0.76, 1, 0.76] }}
              transition={{ duration: 2.4, delay: index * 0.2, repeat: Infinity }}
              className="h-full rounded-lg border bg-card/70 p-4"
            >
              <step.icon className="mb-3 h-5 w-5 text-primary" />
              <div className="font-semibold">{step.title}</div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{step.detail}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function RoiCalculator({
  roiHours,
  setRoiHours,
  roi
}: {
  roiHours: number;
  setRoiHours: (value: number) => void;
  roi: number;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">AI ROI计算器</div>
          <h3 className="mt-1 text-xl font-semibold">节省工时价值测算</h3>
        </div>
        <LineChart className="h-5 w-5 text-primary" />
      </div>
      <div className="mt-6">
        <label className="text-sm text-muted-foreground">月度可自动化工时：{roiHours}h</label>
        <input
          value={roiHours}
          onChange={(event) => setRoiHours(Number(event.target.value))}
          type="range"
          min="120"
          max="1800"
          step="60"
          className="mt-4 w-full accent-blue-500"
        />
      </div>
      <div className="mt-6 rounded-lg bg-primary/10 p-5">
        <div className="text-sm text-primary">预计月度效率价值</div>
        <div className="mt-2 text-3xl font-semibold">¥{roi.toLocaleString()}</div>
        <div className="mt-2 text-sm text-muted-foreground">按180元/小时与62%可释放效率估算</div>
      </div>
    </Card>
  );
}

function IndustrySolutions({
  selectedIndustry,
  industryIndex,
  setIndustryIndex
}: {
  selectedIndustry: (typeof industries)[number];
  industryIndex: number;
  setIndustryIndex: (value: number) => void;
}) {
  return (
    <Card className="p-5">
      <div className="flex flex-wrap gap-2">
        {industries.map((industry, index) => (
          <button
            key={industry.name}
            onClick={() => setIndustryIndex(index)}
            className={cn(
              "inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition",
              industryIndex === index ? "bg-primary text-primary-foreground" : "bg-card/70 text-muted-foreground hover:text-foreground"
            )}
          >
            <industry.icon className="h-4 w-4" />
            {industry.name}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <InfoBlock title="企业痛点" content={selectedIndustry.pain} />
        <InfoBlock title="AI解决方案" content={selectedIndustry.solution} />
        <InfoBlock title="ROI分析" content={selectedIndustry.roi} />
      </div>
      <div className="mt-5 rounded-lg border bg-muted/40 p-4">
        <div className="mb-3 text-sm font-medium">AI Agent协同流程</div>
        <div className="flex flex-wrap items-center gap-2">
          {selectedIndustry.agents.map((agent, index) => (
            <div key={agent} className="flex items-center gap-2">
              <Badge className="bg-card text-foreground">{agent}</Badge>
              {index < selectedIndustry.agents.length - 1 ? <ArrowRight className="h-4 w-4 text-primary" /> : null}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function InfoBlock({ title, content }: { title: string; content: string }) {
  return (
    <div className="rounded-lg border bg-card/70 p-4">
      <div className="text-sm font-semibold">{title}</div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{content}</p>
    </div>
  );
}

function AgentLegion() {
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">AI Agent军团</div>
          <h3 className="mt-1 text-xl font-semibold">AI不是聊天，而是组织协同</h3>
        </div>
        <Bot className="h-5 w-5 text-primary" />
      </div>
      <div className="space-y-3">
        {agents.map((agent) => (
          <div key={agent.name} className="rounded-lg border bg-card/70 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <agent.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-semibold">{agent.name}</div>
                  <div className="text-xs text-primary">{agent.load}%活跃</div>
                </div>
                <div className="mt-1 text-sm text-muted-foreground">{agent.role}</div>
                <div className="mt-3 h-1.5 rounded-full bg-muted">
                  <div className="h-1.5 rounded-full bg-primary" style={{ width: `${agent.load}%` }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function CeoCockpit() {
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">AI CEO驾驶舱</div>
          <h3 className="mt-1 text-xl font-semibold">经营数据、AI建议与风险提醒</h3>
        </div>
        <ShieldCheck className="h-5 w-5 text-primary" />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {["收入预测 +12%", "交付风险 3项", "客户机会 28个"].map((item) => (
          <div key={item} className="rounded-lg border bg-card/70 p-4 text-center font-semibold">
            {item}
          </div>
        ))}
      </div>
      <div className="mt-5 space-y-3">
        {ceoInsights.map((insight) => (
          <div key={insight} className="flex gap-3 rounded-lg bg-muted/50 p-4 text-sm leading-6">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {insight}
          </div>
        ))}
      </div>
    </Card>
  );
}

function EmployeeAssistant() {
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">AI员工助手</div>
          <h3 className="mt-1 text-xl font-semibold">日报、提醒、OKR自动跟踪</h3>
        </div>
        <Bell className="h-5 w-5 text-primary" />
      </div>
      <div className="space-y-3">
        {[
          ["09:30", "自动整理昨日日报，补充项目风险与今日重点"],
          ["11:00", "提醒销售与客户复盘会议，附带拜访提纲"],
          ["17:30", "根据钉钉待办与OKR进展生成周报草稿"]
        ].map(([time, text]) => (
          <div key={time} className="flex gap-3 rounded-lg border bg-card/70 p-4">
            <div className="text-sm font-semibold text-primary">{time}</div>
            <div className="text-sm leading-6 text-muted-foreground">{text}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Roadmap() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <Card className="p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground">AI转型路线图</div>
            <h3 className="mt-1 text-xl font-semibold">从工具接入到组织升级</h3>
          </div>
          <ClipboardList className="h-5 w-5 text-primary" />
        </div>
        <div className="grid gap-3 lg:grid-cols-4">
          {roadmap.map((item, index) => (
            <div key={item} className="rounded-lg border bg-card/70 p-4">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
                {index + 1}
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function AiSidebar() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      from: "ai",
      text: "我已读取本周经营数据：销售方案生成效率提升 61%，但合同审批仍有瓶颈。"
    },
    {
      id: "sample-user",
      from: "user",
      text: "帮我生成制造业客户拜访方案。"
    },
    {
      id: "sample-ai",
      from: "ai",
      text: "已生成：客户痛点、AI场景清单、ROI测算、PPT大纲，并同步到销售群待办。"
    }
  ]);
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submitPrompt = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      from: "user",
      text: trimmedPrompt
    };

    setMessages((current) => [...current, userMessage]);
    setPrompt("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmedPrompt })
      });

      if (!response.ok) {
        throw new Error("AI服务暂时不可用");
      }

      const result = (await response.json()) as { answer?: string };
      setMessages((current) => [
        ...current,
        {
          id: `ai-${Date.now()}`,
          from: "ai",
          text: result.answer || "已收到请求，但当前没有生成有效内容。"
        }
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: `ai-error-${Date.now()}`,
          from: "ai",
          text: "AI Copilot 连接失败。当前演示环境可以继续使用 Mock 数据，请稍后重试。"
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <aside className="fixed bottom-20 left-4 right-4 top-20 z-30 flex flex-col rounded-lg border bg-card/95 shadow-soft backdrop-blur-xl lg:left-auto lg:right-5 lg:w-[380px]">
      <div className="border-b p-4">
        <div className="flex items-center gap-2 font-semibold">
          <Bot className="h-5 w-5 text-primary" />
          DingFlow AI Copilot
        </div>
        <div className="mt-1 text-xs text-muted-foreground">接入钉钉会议、审批、待办与知识库</div>
      </div>
      <div className="no-scrollbar flex-1 space-y-3 overflow-auto p-4">
        {messages.map((message) => (
          <ChatBubble key={message.id} from={message.from} text={message.text} />
        ))}
        {isLoading ? <ChatBubble from="ai" text="正在生成企业AI方案..." /> : null}
        <div className="rounded-lg bg-primary/10 p-3 text-xs leading-5 text-primary">
          AI生成PPT：制造业AI转型试点方案，共12页，包含现状诊断、Agent架构、实施路线与ROI。
        </div>
      </div>
      <form onSubmit={submitPrompt} className="border-t p-4">
        <div className="flex items-center gap-2 rounded-md border bg-background px-3 py-2">
          <input
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            placeholder="输入企业场景，让AI生成方案"
          />
          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="发送"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </aside>
  );
}

function ChatBubble({ from, text }: { from: "ai" | "user"; text: string }) {
  return (
    <div className={cn("rounded-lg p-3 text-sm leading-6", from === "ai" ? "bg-muted" : "bg-primary text-primary-foreground")}>
      {text}
    </div>
  );
}
