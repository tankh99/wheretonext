import { NextRequest, NextResponse } from "next/server";
import { configureFalAI, checkVideoStatus } from "@/utils/falAI";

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

    const status = await checkVideoStatus(requestId, modelId);

    return NextResponse.json(status);
  } catch (error) {
    console.error("Error checking video status:", error);
    return NextResponse.json(
      { error: "Failed to check video status", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

