import { NextRequest, NextResponse } from "next/server";

const OMDB_BASE_URL = "https://www.omdbapi.com";

interface SearchResult {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q");

  if (!query || query.trim().length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const response = await fetch(
      `${OMDB_BASE_URL}/?s=${encodeURIComponent(query.trim())}&apikey=${process.env.OMDB_API_KEY}&type=movie`
    );

    if (!response.ok) {
      return NextResponse.json({ results: [] });
    }

    const data = await response.json();

    if (data.Response === "False") {
      return NextResponse.json({ results: [] });
    }

    const results: SearchResult[] = (data.Search || []).slice(0, 6);
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [] });
  }
}
