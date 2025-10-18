import { OpenAI } from "openai";
import { NextRequest } from "next/server";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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

    // Create a prompt for generating a trip itinerary
    const prompt = `please help me 

Generate a completed and narrative-style travel itinerary for a fictional trip from ${from} to ${to}.

From: ${from} (${fromLat}°, ${fromLon}°) To: ${to} (${toLat}°, ${toLon}°)

This itinerary is part of a travel simulation game, so it should feel cute, personal, and story-like — as if a cheerful, adventurous character just came back from their trip and is recounting it. Do not include disclaimers, failure cases, or “suggestions.” Everything should sound like it already happened.

Please include:

1, Trip Introduction
    - A short and vivid description of the destination and the vibe of the journey.
    - Mention the reason or motivation for the trip (e.g., “She wanted to see the floating lanterns she’d read about since childhood.”)
2. Trip Summary
    - Total duration of stay (e.g., “4 days, 3 nights”)
    - Time of year or season described naturally in context
    - A light, narrative-style budget note (optional — e.g., “She managed to enjoy everything on a cozy backpacker budget.”)
3. Day-by-Day Itinerary (Narrative Format)
    - Write in past tense, as if recounting the experience.
    - Each day should have a short heading (e.g., “Day 2 — Lanterns by the River”)
    - Include time-specific or sequential details naturally (“In the morning, she wandered through…”, “By sunset, she found herself…”).
    - Mention sights, small encounters, meals, emotions, and sensory details (sounds, smells, textures).
    - Keep a warm, cozy, slightly whimsical tone.
4. Local Food Moments
    - Mention dishes the character tried, with emotional or descriptive reactions (e.g., “The mango sticky rice was so sweet it made her smile uncontrollably.”)
    - Little Cultural & Local Touches
    - Short, endearing details about local customs, greetings, or encounters with locals.
5. Closing Reflection
    - A brief reflection on what the character learned, loved most, or wants to return for.
    -End with a sense of closure or a teaser for the next adventure.

Format the output in clean, well-structured Markdown, using:
    - ## for main sections (Introduction, Day 1, Day 2, etc.)
    - **Bold** for day headings or important names
    - Bullets and italics sparingly for variety and emphasis.`;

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

