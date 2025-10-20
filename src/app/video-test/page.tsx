import VideoGenerator from "@/components/VideoGenerator";
import Link from "next/link";

export default function VideoTestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Video Generator Test
          </h1>
          <p className="text-gray-600">
            Generate travel videos from text descriptions using Fal AI
          </p>
        </div>
        
        <VideoGenerator />
        
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Visit <Link href="/" className="text-blue-600 hover:underline">home page</Link> to see the globe</p>
        </div>
      </div>
    </div>
  );
}

