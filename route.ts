import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { prompt } = (await request.json()) as { prompt?: string };
  const userPrompt = prompt?.trim();

  if (!userPrompt) {
    return NextResponse.json(
      { mode: "error", answer: "请输入企业场景或客户需求，AI会生成可演示的转型方案。" },
      { status: 400 }
    );
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      mode: "mock",
      answer:
        "Mock AI方案：建议先从会议纪要、审批自动化、销售方案生成三个高频场景切入，使用DingFlow AI连接钉钉消息、待办、审批与企业知识库，4-8周内验证ROI。"
    });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "你是企业AI转型解决方案架构师，请用中文输出结构化、可销售演示的ToB AI方案。"
        },
        { role: "user", content: userPrompt }
      ]
    });

    return NextResponse.json({
      mode: "openai",
      answer: completion.choices[0]?.message.content
    });
  } catch {
    return NextResponse.json(
      {
        mode: "error",
        answer: "AI服务调用失败，请检查 OPENAI_API_KEY、OPENAI_MODEL 或网络连接。"
      },
      { status: 500 }
    );
  }
}
