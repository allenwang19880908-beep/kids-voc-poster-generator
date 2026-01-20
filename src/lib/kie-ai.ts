const KIE_AI_BASE_URL = "https://api.kie.ai/api/v1/jobs";

export interface CreateTaskResponse {
  code: number;
  msg: string;
  data: {
    taskId: string;
  };
}

export interface TaskStatusResponse {
  code: number;
  msg: string;
  data: {
    taskId: string;
    model: string;
    state: "waiting" | "success" | "fail";
    param: string;
    resultJson: string | null;
    failCode: string | null;
    failMsg: string | null;
    costTime: number | null;
    completeTime: number | null;
    createTime: number;
  };
}

export interface TaskResult {
  resultUrls: string[];
}

export async function createImageTask(prompt: string): Promise<string> {
  const response = await fetch(`${KIE_AI_BASE_URL}/createTask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.KIE_AI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "nano-banana-pro",
      input: {
        prompt,
        aspect_ratio: "2:3", // 竖版 A4 比例
        resolution: "2K",
        output_format: "png",
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to create task: ${response.status}`);
  }

  const data: CreateTaskResponse = await response.json();

  if (data.code !== 200) {
    throw new Error(`API error: ${data.msg}`);
  }

  return data.data.taskId;
}

export async function getTaskStatus(taskId: string): Promise<{
  state: "waiting" | "success" | "fail";
  imageUrl?: string;
  error?: string;
}> {
  const response = await fetch(
    `${KIE_AI_BASE_URL}/recordInfo?taskId=${taskId}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.KIE_AI_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to get task status: ${response.status}`);
  }

  const data: TaskStatusResponse = await response.json();

  if (data.code !== 200) {
    throw new Error(`API error: ${data.msg}`);
  }

  const { state, resultJson, failMsg } = data.data;

  if (state === "success" && resultJson) {
    const result: TaskResult = JSON.parse(resultJson);
    return {
      state,
      imageUrl: result.resultUrls[0],
    };
  }

  if (state === "fail") {
    return {
      state,
      error: failMsg || "Unknown error",
    };
  }

  return { state };
}
