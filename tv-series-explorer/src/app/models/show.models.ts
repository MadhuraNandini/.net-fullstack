
export interface Rating {
  average: number | null;
}

export interface Image {
  medium: string;
  original: string;
}

export interface Show {
  id: number;
  name: string;
  language: string | null;
  genres: string[];
  rating: Rating;
  runtime: number | null;
  status: string;
  premiered: string | null;
  officialSite: string | null;
  image: Image | null;
  summary: string | null;
  url: string;
}

export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number | null;
  runtime: number | null;
  airdate: string | null;
  summary: string | null;
  image: Image | null;
}

export interface SearchResult {
  score: number;
  show: Show;
}
