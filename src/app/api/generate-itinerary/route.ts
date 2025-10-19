import { OpenAI } from "openai";
import { NextRequest } from "next/server";
import Exa from "exa-js";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const exa = new Exa(process.env.EXA_API_KEY);

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const { from, to, fromLat, fromLon, toLat, toLon } = await req.json();

    if (!from || !to) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: from, to" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Use Exa to get context about the destination
    const searchResponse = await exa.searchAndContents(
      `What are the popular attractions, restaurants, signature foods, and activities to try in ${to}?`,
      {
        numResults: 3,
        highlights: true,
      }
    );

    const context = searchResponse.results
      .map(
        (result) =>
          `Title: ${result.title}\nURL: ${result.url}\nHighlights: ${result.highlights}`
      )
      .join("\n\n---\n\n");

    // Create a prompt for generating a trip itinerary
    const prompt = `**Use the following web search context to create a rich and detailed itinerary.**
    
**Web Search Context:**
${context}

---

**Generate a completed travel itinerary for a 24hr vacation stay in ${to} **

**Trip Details:**
- From: ${from} (${fromLat}°, ${fromLon}°)
- To: ${to} (${toLat}°, ${toLon}°)

**Requirements:**

1. **Trip Overview**
   - Brief destination description
   - Total duration (e.g., "3 days 2 nights")
   - Season/time of year
   - Estimated budget range

2. **Day-by-Day Itinerary**
   - Use clear day headings (Day 1, Day 2, etc.)
   - List activities in chronological order with approximate times
   - Include: attractions, meals, transportation between locations
   - Keep descriptions factual and concise

3. **Practical Information**
   - Recommended local dishes to try
   - Basic cultural tips or customs
   - Transportation notes

4. **Summary**
   - Key highlights of the trip

**Format:**
- Use Markdown with ## for day headings
- Bullet points for activities and lists
- Bold for location names and time indicators
- Past tense, as if the trip already happened

Keep it practical, informative, and easy to scan.`;

    // Stream the response from OpenAI
    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert travel planner who creates detailed, engaging, and practical travel itineraries. Format your responses in well-structured Markdown.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      stream: true,
      temperature: 0.8,
      max_tokens: 2000,
    });

    // Create a readable stream to send back to the client
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content || "";
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (error) {
          console.error("Stream error:", error);
          controller.error(error);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return new Response(
      JSON.stringify({
        error: "Failed to generate itinerary",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

