import { NextRequest, NextResponse } from "next/server";
import { createImageTask, getTaskStatus } from "@/lib/kie-ai";

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json({ error: "Missing prompt" }, { status: 400 });
    }

    const taskId = await createImageTask(prompt);

    return NextResponse.json({ taskId });
  } catch (error) {
    console.error("Error creating image task:", error);
    return NextResponse.json(
      { error: "Failed to create image task" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const taskId = request.nextUrl.searchParams.get("taskId");

    if (!taskId) {
      return NextResponse.json({ error: "Missing taskId" }, { status: 400 });
    }

    const status = await getTaskStatus(taskId);

    return NextResponse.json(status);
  } catch (error) {
    console.error("Error getting task status:", error);
    return NextResponse.json(
      { error: "Failed to get task status" },
      { status: 500 }
    );
  }
}
