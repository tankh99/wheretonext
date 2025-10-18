import { fal } from "@fal-ai/client";

// Configure Fal AI with your API key
// This should be done server-side for security
export function configureFalAI(apiKey?: string) {
  if (apiKey) {
    fal.config({
      credentials: apiKey,
    });
  } else if (process.env.FAL_KEY) {
    fal.config({
      credentials: process.env.FAL_KEY,
    });
  }
}

// Text-to-video generation types
export interface TextToVideoInput {
  prompt: string;
  model?: string;
  duration?: number;
  aspectRatio?: string;
  seed?: number;
}

export interface TextToVideoResult {
  video: {
    url: string;
    content_type: string;
    file_name: string;
    file_size: number;
  };
  seed?: number;
  timings?: {
    inference: number;
  };
}

export interface VideoGenerationStatus {
  status: "IN_PROGRESS" | "COMPLETED" | "FAILED";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  logs?: any[];
}

/**
 * Submit a text-to-video generation request
 * @param input - The text prompt and configuration
 * @returns Request ID for tracking the generation
 */
export async function submitTextToVideo(input: TextToVideoInput) {
  const modelId = input.model || "fal-ai/fast-svd/text-to-video";
  
  const { request_id } = await fal.queue.submit(modelId, {
    input: {
      prompt: input.prompt,
      ...(input.duration && { num_frames: input.duration * 24 }), // assuming 24 fps
      ...(input.aspectRatio && { aspect_ratio: input.aspectRatio }),
      ...(input.seed && { seed: input.seed }),
    },
  });

  return { requestId: request_id };
}

/**
 * Check the status of a video generation request
 * @param requestId - The request ID from submitTextToVideo
 * @param modelId - The model ID used for generation
 */
export async function checkVideoStatus(
  requestId: string,
  modelId: string = "fal-ai/fast-svd/text-to-video"
): Promise<VideoGenerationStatus> {
  const status = await fal.queue.status(modelId, {
    requestId,
    logs: true,
  });

  return {
    status: status.status as "IN_PROGRESS" | "COMPLETED" | "FAILED",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    logs: (status as any).logs,
  };
}

/**
 * Get the result of a completed video generation
 * @param requestId - The request ID from submitTextToVideo
 * @param modelId - The model ID used for generation
 */
export async function getVideoResult(
  requestId: string,
  modelId: string = "fal-ai/fast-svd/text-to-video"
): Promise<TextToVideoResult> {
  const result = await fal.queue.result(modelId, {
    requestId,
  });

  return result.data as unknown as TextToVideoResult;
}

/**
 * Subscribe to a video generation request with real-time updates
 * @param input - The text prompt and configuration
 * @param onProgress - Callback for progress updates
 */
export async function subscribeToVideoGeneration(
  input: TextToVideoInput,
  onProgress?: (status: VideoGenerationStatus) => void
) {
  const modelId = input.model || "fal-ai/fast-svd/text-to-video";

  const result = await fal.subscribe(modelId, {
    input: {
      prompt: input.prompt,
      ...(input.duration && { num_frames: input.duration * 24 }),
      ...(input.aspectRatio && { aspect_ratio: input.aspectRatio }),
      ...(input.seed && { seed: input.seed }),
    },
    logs: true,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onQueueUpdate: (update: any) => {
      if (onProgress && update.status === "IN_PROGRESS") {
        onProgress({
          status: "IN_PROGRESS",
          logs: update.logs,
        });
      }
    },
  });

  return result as unknown as TextToVideoResult;
}

// Alternative: Avatar text-to-video (for speaking avatars)
export interface AvatarTextToVideoInput {
  avatar: string; // Avatar name or ID
  text: string; // Text for avatar to speak
  voice: string; // Voice name
}

export async function submitAvatarVideo(input: AvatarTextToVideoInput) {
  const { request_id } = await fal.queue.submit("argil/avatars/text-to-video", {
    input: {
      avatar_id: input.avatar,
      text: input.text,
      voice_id: input.voice,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any,
  });

  return { requestId: request_id };
}

export async function getAvatarVideoResult(requestId: string) {
  const result = await fal.queue.result("argil/avatars/text-to-video", {
    requestId,
  });

  return result.data;
}

