import OpenAI from "openai";
import { SentimentAnalysis, MovieData } from "@/types";

// Groq provides a free, OpenAI-compatible API. We use the openai SDK with a custom baseURL.
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

/**
 * Builds a structured prompt from movie metadata + scraped reviews,
 * sends it to Groq (Llama 3.3 70B), and parses the JSON response
 * into a typed SentimentAnalysis object.
 */
export async function analyzeSentiment(
  movie: MovieData,
  reviews: string[]
): Promise<SentimentAnalysis> {
  const ratingsContext = movie.Ratings.map(
    (r) => `${r.Source}: ${r.Value}`
  ).join(", ");

  const reviewsSection =
    reviews.length > 0
      ? `\n\nAudience Reviews (${reviews.length} samples):\n${reviews
          .map((r, i) => `${i + 1}. "${r}"`)
          .join("\n")}`
      : "\n\nNo direct audience reviews were retrieved. Analyze based on ratings, votes, and metadata above.";

  const prompt = `Analyze the audience sentiment for this movie:

Title: ${movie.Title} (${movie.Year})
Genre: ${movie.Genre}
Director: ${movie.Director}
Plot: ${movie.Plot}
IMDb Rating: ${movie.imdbRating}/10 (${movie.imdbVotes} votes)
Ratings: ${ratingsContext}
Awards: ${movie.Awards}
${reviewsSection}

Respond with ONLY valid JSON (no markdown, no code fences) in this exact format:
{
  "summary": "2-3 sentence analysis of overall audience sentiment and reception",
  "sentiment": "positive" or "mixed" or "negative",
  "keyThemes": ["theme1", "theme2", "theme3", "theme4"],
  "confidence": 0.0 to 1.0
}`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content:
          "You are a film critic AI that analyzes audience sentiment for movies. Respond with valid JSON only. No markdown formatting or code fences.",
      },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
    max_tokens: 500,
  });

  const content = completion.choices[0]?.message?.content?.trim();

  if (!content) {
    throw new Error("Empty response from AI");
  }

  // Strip markdown code fences that LLMs sometimes add despite instructions
  const cleaned = content.replace(/```json\n?|\n?```/g, "").trim();
  const parsed = JSON.parse(cleaned);

  return {
    summary: parsed.summary,
    sentiment: parsed.sentiment,
    keyThemes: parsed.keyThemes,
    confidence: parsed.confidence,
  };
}
