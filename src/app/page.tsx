"use client";

import { useState, useCallback } from "react";
import InputForm from "@/components/InputForm";
import GenerationProgress, {
  ProgressStage,
} from "@/components/GenerationProgress";
import ResultDisplay from "@/components/ResultDisplay";

export default function Home() {
  const [stage, setStage] = useState<ProgressStage>("idle");
  const [error, setError] = useState<string>();
  const [imageUrl, setImageUrl] = useState<string>();
  const [generatedPrompt, setGeneratedPrompt] = useState<string>();

  const pollTaskStatus = useCallback(async (taskId: string): Promise<void> => {
    const maxAttempts = 120; // 6 分钟超时
    let attempts = 0;

    while (attempts < maxAttempts) {
      const response = await fetch(`/api/generate-image?taskId=${taskId}`);
      const data = await response.json();

      if (data.state === "success" && data.imageUrl) {
        setImageUrl(data.imageUrl);
        setStage("success");
        return;
      }

      if (data.state === "fail") {
        throw new Error(data.error || "图片生成失败");
      }

      // 等待 3 秒后再次查询
      await new Promise((resolve) => setTimeout(resolve, 3000));
      attempts++;
    }

    throw new Error("生成超时，请重试");
  }, []);

  const handleSubmit = async (theme: string, title: string) => {
    setStage("generating-prompt");
    setError(undefined);
    setImageUrl(undefined);
    setGeneratedPrompt(undefined);

    try {
      // 1. 生成提示词
      const promptResponse = await fetch("/api/generate-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme, title }),
      });

      if (!promptResponse.ok) {
        throw new Error("提示词生成失败");
      }

      const { prompt } = await promptResponse.json();
      setGeneratedPrompt(prompt);

      // 2. 创建图片生成任务
      setStage("creating-task");
      const taskResponse = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!taskResponse.ok) {
        throw new Error("创建图片任务失败");
      }

      const { taskId } = await taskResponse.json();

      // 3. 轮询任务状态
      setStage("waiting");
      await pollTaskStatus(taskId);
    } catch (err) {
      setStage("error");
      setError(err instanceof Error ? err.message : "未知错误");
    }
  };

  const isLoading = ["generating-prompt", "creating-task", "waiting"].includes(
    stage
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            儿童识字小报生成器
          </h1>
          <p className="mt-3 text-gray-600">
            输入主题和标题，AI 自动生成精美的识字小报
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <InputForm onSubmit={handleSubmit} isLoading={isLoading} />
          <GenerationProgress stage={stage} error={error} />
        </div>

        {imageUrl && (
          <ResultDisplay imageUrl={imageUrl} prompt={generatedPrompt} />
        )}
      </div>
    </div>
  );
}
