"use client";

import { useState } from "react";

interface InputFormProps {
  onSubmit: (theme: string, title: string) => void;
  isLoading: boolean;
}

const AVAILABLE_THEMES = [
  "超市",
  "医院",
  "公园",
  "厨房",
  "学校",
  "动物园",
  "海滩",
  "农场",
];

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const [theme, setTheme] = useState("");
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (theme.trim() && title.trim()) {
      onSubmit(theme.trim(), title.trim());
    }
  };

  const handleThemeSelect = (selectedTheme: string) => {
    setTheme(selectedTheme);
    // 自动生成标题建议
    if (!title) {
      setTitle(`走进${selectedTheme}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          选择主题
        </label>
        <div className="flex flex-wrap gap-2 mb-3">
          {AVAILABLE_THEMES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleThemeSelect(t)}
              disabled={isLoading}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                theme === t
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              } disabled:opacity-50`}
            >
              {t}
            </button>
          ))}
        </div>
        <input
          type="text"
          id="theme"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          placeholder="或输入自定义主题"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
          disabled={isLoading}
        />
        <p className="mt-1 text-xs text-gray-500">
          支持的主题：{AVAILABLE_THEMES.join("、")}
        </p>
      </div>

      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          小报标题
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="例如：走进超市、快乐医院"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !theme.trim() || !title.trim()}
        className="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {isLoading ? "生成中..." : "生成识字小报"}
      </button>
    </form>
  );
}
