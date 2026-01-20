import { NextRequest, NextResponse } from "next/server";
import { generatePromptFromVocabulary } from "@/lib/prompt-template";
import { getAvailableThemes } from "@/lib/vocabulary";

export async function POST(request: NextRequest) {
  try {
    const { theme, title } = await request.json();

    if (!theme || !title) {
      return NextResponse.json(
        { error: "Missing theme or title" },
        { status: 400 }
      );
    }

    // 使用预设词库生成提示词
    const prompt = generatePromptFromVocabulary(theme, title);

    return NextResponse.json({ prompt });
  } catch (error) {
    console.error("Error generating prompt:", error);
    return NextResponse.json(
      { error: "Failed to generate prompt" },
      { status: 500 }
    );
  }
}

// 获取可用主题列表
export async function GET() {
  const themes = getAvailableThemes();
  return NextResponse.json({ themes });
}
