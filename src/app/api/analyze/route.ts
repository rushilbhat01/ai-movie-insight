import { NextRequest, NextResponse } from "next/server";
import { fetchMovieById, scrapeIMDbReviews } from "@/lib/omdb";
import { analyzeSentiment } from "@/lib/openai";
import { isValidImdbId } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");

  if (!id || !isValidImdbId(id)) {
    return NextResponse.json(
      { error: "Valid IMDb ID is required" },
      { status: 400 }
    );
  }

  try {
    const [movie, reviews] = await Promise.all([
      fetchMovieById(id),
      scrapeIMDbReviews(id),
    ]);

    const analysis = await analyzeSentiment(movie, reviews);

    return NextResponse.json({
      analysis,
      reviewsUsed: reviews.length,
      error: null,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Sentiment analysis failed";
    return NextResponse.json(
      { analysis: null, reviewsUsed: 0, error: message },
      { status: 500 }
    );
  }
}
