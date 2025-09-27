export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  date_unix: number;
  date_local: string;
  upcoming: boolean;
  success: boolean | null;
  details: string | null;
  rocket: string;
  flight_number: number;
  static_fire_date_utc: string | null;
  links: {
    patch: {
      small: string | null;
      large: string | null;
    };
    webcast: string | null;
    article: string | null;
    wikipedia: string | null;
    presskit: string | null;
    reddit: {
      campaign: string | null;
      launch: string | null;
      media: string | null;
      recovery: string | null;
    };
    flickr: {
      small: string[];
      original: string[];
    };
  };
}

export interface FilterState {
  search: string;
  year: string;
  success: boolean | null;
  favorites: boolean;
}

export interface AppState {
  launches: Launch[];
  filteredLaunches: Launch[];
  favorites: string[];
  filters: FilterState;
  loading: boolean;
  error: string | null;
}