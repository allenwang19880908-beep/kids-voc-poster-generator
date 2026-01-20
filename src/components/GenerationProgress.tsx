"use client";

export type ProgressStage =
  | "idle"
  | "generating-prompt"
  | "creating-task"
  | "waiting"
  | "success"
  | "error";

interface GenerationProgressProps {
  stage: ProgressStage;
  error?: string;
}

const stageMessages: Record<ProgressStage, string> = {
  idle: "",
  "generating-prompt": "正在生成提示词...",
  "creating-task": "正在创建图片生成任务...",
  waiting: "图片生成中，请稍候...",
  success: "生成完成！",
  error: "生成失败",
};

export default function GenerationProgress({
  stage,
  error,
}: GenerationProgressProps) {
  if (stage === "idle") return null;

  const isLoading = ["generating-prompt", "creating-task", "waiting"].includes(
    stage
  );
  const isSuccess = stage === "success";
  const isError = stage === "error";

  return (
    <div className="mt-6 p-4 rounded-lg bg-gray-50 border border-gray-200">
      <div className="flex items-center gap-3">
        {isLoading && (
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        )}
        {isSuccess && (
          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        )}
        {isError && (
          <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        )}
        <span
          className={`font-medium ${
            isSuccess
              ? "text-green-600"
              : isError
              ? "text-red-600"
              : "text-gray-700"
          }`}
        >
          {stageMessages[stage]}
        </span>
      </div>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}
