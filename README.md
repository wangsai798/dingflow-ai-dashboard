# DingFlow AI / AI Transformation Dashboard

面向 ToB 客户演示的企业 AI 转型展示平台，融合“钉钉企业 AI 工作助手”和“AI Transformation Dashboard”的销售演示视角。

## 功能亮点

- 企业 AI 转型指数与 AI 成熟度评分
- 组织效率前后对比：会议、审批、客户方案、日报周报
- 钉钉风格工作流：会议 → AI总结 → 自动待办 → 自动审批 → 同步钉钉
- 行业 AI 解决方案切换：制造业、零售、金融、基金会/公益、教育
- AI Agent 军团协同动画
- AI CEO 驾驶舱、AI 员工助手、AI ROI 计算器
- AI 聊天侧边栏与 AI 生成 PPT / 日报周报 / 任务分配模拟
- 深色模式与移动端响应式

## 技术栈

- Next.js
- React
- TypeScript
- TailwindCSS
- shadcn/ui 风格组件
- Framer Motion
- OpenAI SDK

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

## OpenAI 示例接口

项目内置 `/api/ai-demo`。如果设置了环境变量：

```bash
OPENAI_API_KEY=你的Key
```

接口会调用 OpenAI SDK；如果没有设置，则返回 Mock 企业 AI 方案，方便演示。

## 演示定位

这个 Demo 的目标不是展示通用聊天机器人，而是帮助企业客户直观看懂：

> AI 如何嵌入企业工作流、驱动组织效率提升，并形成可衡量的 ROI。
