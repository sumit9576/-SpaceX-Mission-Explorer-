export const APP_CONFIG = {
  APP_NAME: "SpaceX Mission Explorer",
  FAVORITES_STORAGE_KEY: "spacex-favorites",
  DEBOUNCE_DELAY: 300,
  API_BASE_URL: "https://api.spacexdata.com/v4",
} as const

export const LAUNCH_STATUS = {
  UPCOMING: "upcoming",
  SUCCESS: "success",
  FAILED: "failed",
} as const

export const FILTER_OPTIONS = {
  ALL: "all",
  SUCCESSFUL: "success",
  FAILED: "failed",
} as const