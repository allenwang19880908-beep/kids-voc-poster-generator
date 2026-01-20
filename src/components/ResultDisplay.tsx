"use client";

import { useState } from "react";

interface ResultDisplayProps {
  imageUrl: string;
  prompt?: string;
}

export default function ResultDisplay({ imageUrl, prompt }: ResultDisplayProps) {
  const [showPrompt, setShowPrompt] = useState(false);

  const handleDownload = async () => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `识字小报_${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch {
      window.open(imageUrl, "_blank");
    }
  };

  return (
    <div className="mt-8">
      <div className="relative rounded-xl overflow-hidden shadow-lg bg-white">
        <img
          src={imageUrl}
          alt="生成的识字小报"
          className="w-full h-auto"
        />
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={handleDownload}
          className="flex-1 py-3 px-6 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors"
        >
          下载图片
        </button>
        {prompt && (
          <button
            onClick={() => setShowPrompt(!showPrompt)}
            className="py-3 px-6 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
          >
            {showPrompt ? "隐藏提示词" : "查看提示词"}
          </button>
        )}
      </div>

      {showPrompt && prompt && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-700 mb-2">生成的提示词：</h3>
          <pre className="whitespace-pre-wrap text-sm text-gray-600 font-mono">
            {prompt}
          </pre>
        </div>
      )}
    </div>
  );
}
