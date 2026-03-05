import { MovieData } from "@/types";

const OMDB_BASE_URL = "https://www.omdbapi.com";

/** Fetches full movie details from OMDB by IMDb ID (e.g. tt0133093). Uses &plot=full for extended synopsis. */
export async function fetchMovieById(imdbId: string): Promise<MovieData> {
  const response = await fetch(
    `${OMDB_BASE_URL}/?i=${encodeURIComponent(imdbId)}&apikey=${process.env.OMDB_API_KEY}&plot=full`
  );

  if (!response.ok) {
    throw new Error(`OMDB API request failed with status ${response.status}`);
  }

  const data: MovieData = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Movie not found");
  }

  return data;
}

/**
 * Scrapes audience reviews from IMDb's AJAX reviews endpoint.
 * Uses regex to extract review text from the HTML response.
 * Returns up to 15 reviews, each capped at 500 chars.
 * Gracefully returns [] on timeout or bot-protection blocks.
 */
export async function scrapeIMDbReviews(imdbId: string): Promise<string[]> {
  try {
    const response = await fetch(
      `https://www.imdb.com/title/${imdbId}/reviews/_ajax`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          "Accept-Language": "en-US,en;q=0.9",
        },
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!response.ok) return [];

    const html = await response.text();
    // Regex targets IMDb's review container; captures inner text including nested HTML
    const reviewPattern =
      /<div class="text show-more__control">([\s\S]*?)<\/div>/g;
    const reviews: string[] = [];
    let match;

    while (
      (match = reviewPattern.exec(html)) !== null &&
      reviews.length < 15
    ) {
      const cleanText = match[1]
        .replace(/<[^>]*>/g, "")
        .replace(/\s+/g, " ")
        .trim();

      if (cleanText.length > 30) {
        reviews.push(cleanText.slice(0, 500));
      }
    }

    return reviews;
  } catch {
    return [];
  }
}
