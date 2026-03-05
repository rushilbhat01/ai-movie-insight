import { NextRequest, NextResponse } from "next/server";
import { fetchMovieById } from "@/lib/omdb";
import { isValidImdbId } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "IMDb ID is required" }, { status: 400 });
  }

  if (!isValidImdbId(id)) {
    return NextResponse.json(
      {
        error:
          "Invalid IMDb ID format. Expected: tt followed by numbers (e.g., tt0133093)",
      },
      { status: 400 }
    );
  }

  try {
    const movie = await fetchMovieById(id);
    return NextResponse.json({ movie });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch movie";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}
