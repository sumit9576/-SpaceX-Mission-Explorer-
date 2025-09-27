import { Launch, FilterState } from '../types/launch'

export const filterLaunches = (launches: Launch[], filters: FilterState, favorites: string[]): Launch[] => {
  return launches.filter(launch => {
    // Search filter
    if (filters.search && !launch.name.toLowerCase().includes(filters.search.toLowerCase())) {
      return false
    }

    // Year filter
    if (filters.year && new Date(launch.date_utc).getFullYear().toString() !== filters.year) {
      return false
    }

    // Success filter
    if (filters.success !== null && launch.success !== filters.success) {
      return false
    }

    // Favorites filter
    if (filters.favorites && !favorites.includes(launch.id)) {
      return false
    }

    return true
  })
}

export const getAvailableYears = (launches: Launch[]): string[] => {
  const years = launches.map(launch => new Date(launch.date_utc).getFullYear())
  return Array.from(new Set(years))
    .sort((a, b) => b - a)
    .map(year => year.toString())
}