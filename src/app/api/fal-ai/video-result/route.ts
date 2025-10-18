import { NextRequest, NextResponse } from "next/server";
import { configureFalAI, getVideoResult } from "@/utils/falAI";

export async function GET(request: NextRequest) {
  try {
    configureFalAI();

    const searchParams = request.nextUrl.searchParams;
    const requestId = searchParams.get("requestId");
    const modelId = searchParams.get("modelId") || "fal-ai/fast-svd/text-to-video";

    if (!requestId) {
      return NextResponse.json(
        { error: "requestId is required" },
        { status: 400 }
      );
    }

    const result = await getVideoResult(requestId, modelId);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error getting video result:", error);
    return NextResponse.json(
      { error: "Failed to get video result", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

