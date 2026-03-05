export interface MovieRating {
  Source: string;
  Value: string;
}

export interface MovieData {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: MovieRating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  BoxOffice: string;
  Response: string;
  Error?: string;
}

export interface SentimentAnalysis {
  summary: string;
  sentiment: "positive" | "mixed" | "negative";
  keyThemes: string[];
  confidence: number;
}

export interface AnalysisResponse {
  analysis: SentimentAnalysis | null;
  reviewsUsed: number;
  error: string | null;
}

export interface SearchHistoryItem {
  id: string;
  title: string;
  poster: string;
  timestamp: number;
}
