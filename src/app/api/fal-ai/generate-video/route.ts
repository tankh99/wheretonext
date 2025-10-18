import { NextRequest, NextResponse } from "next/server";
import {
  configureFalAI,
  submitTextToVideo,
  TextToVideoInput,
} from "@/utils/falAI";

export async function POST(request: NextRequest) {
  try {
    // Configure Fal AI with the API key from environment
    configureFalAI();

    const body: TextToVideoInput = await request.json();

    if (!body.prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const result = await submitTextToVideo(body);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error generating video:", error);
    return NextResponse.json(
      { error: "Failed to generate video", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

