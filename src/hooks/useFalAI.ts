import { useState, useCallback } from "react";

interface TextToVideoInput {
  prompt: string;
  model?: string;
  duration?: number;
  aspectRatio?: string;
  seed?: number;
}

interface VideoResult {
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

interface VideoStatus {
  status: "IN_PROGRESS" | "COMPLETED" | "FAILED";
  logs?: string[];
}

export function useFalAI() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "generating" | "polling" | "completed" | "error">("idle");

  /**
   * Generate a video from text prompt
   */
  const generateVideo = useCallback(
    async (input: TextToVideoInput): Promise<string | null> => {
      setLoading(true);
      setError(null);
      setVideoUrl(null);
      setProgress([]);
      setStatus("generating");

      try {
        // Step 1: Submit the video generation request
        const submitResponse = await fetch("/api/fal-ai/generate-video", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(input),
        });

        if (!submitResponse.ok) {
          throw new Error("Failed to submit video generation request");
        }

        const { requestId } = await submitResponse.json();
        setProgress((prev) => [...prev, `Request submitted: ${requestId}`]);

        // Step 2: Poll for completion
        setStatus("polling");
        const result = await pollForCompletion(requestId, input.model);

        setVideoUrl(result.video.url);
        setStatus("completed");
        setLoading(false);

        return result.video.url;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
        setError(errorMessage);
        setStatus("error");
        setLoading(false);
        return null;
      }
    },
    []
  );

  /**
   * Poll for video generation completion
   */
  const pollForCompletion = async (
    requestId: string,
    modelId?: string,
    maxAttempts: number = 60,
    interval: number = 2000
  ): Promise<VideoResult> => {
    let attempts = 0;

    while (attempts < maxAttempts) {
      const statusResponse = await fetch(
        `/api/fal-ai/video-status?requestId=${requestId}${
          modelId ? `&modelId=${modelId}` : ""
        }`
      );

      if (!statusResponse.ok) {
        throw new Error("Failed to check video status");
      }

      const statusData: VideoStatus = await statusResponse.json();

      if (statusData.logs && statusData.logs.length > 0) {
        setProgress((prev) => [...prev, ...statusData.logs!]);
      }

      if (statusData.status === "COMPLETED") {
        // Get the final result
        const resultResponse = await fetch(
          `/api/fal-ai/video-result?requestId=${requestId}${
            modelId ? `&modelId=${modelId}` : ""
          }`
        );

        if (!resultResponse.ok) {
          throw new Error("Failed to get video result");
        }

        const result: VideoResult = await resultResponse.json();
        return result;
      }

      if (statusData.status === "FAILED") {
        throw new Error("Video generation failed");
      }

      // Wait before polling again
      await new Promise((resolve) => setTimeout(resolve, interval));
      attempts++;
    }

    throw new Error("Video generation timed out");
  };

  /**
   * Reset the hook state
   */
  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
    setVideoUrl(null);
    setProgress([]);
    setStatus("idle");
  }, []);

  return {
    generateVideo,
    loading,
    error,
    videoUrl,
    progress,
    status,
    reset,
  };
}

