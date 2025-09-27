import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import {  FilterState, AppState } from '../../types/launch'
import { spacexApi } from '../../services/spacexApi'
import { filterLaunches } from '../../utils/filters'

const initialState: AppState = {
  launches: [],
  filteredLaunches: [],
  favorites: JSON.parse(localStorage.getItem('spacex-favorites') || '[]'),
  filters: {
    search: '',
    year: '',
    success: null,
    favorites: false
  },
  loading: false,
  error: null
}

export const fetchLaunches = createAsyncThunk(
  'launches/fetchLaunches',
  async (_, { rejectWithValue }) => {
    try {
      return await spacexApi.getLaunches()
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error')
    }
  }
)

const launchesSlice = createSlice({
  name: 'launches',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<FilterState>>) => {
      state.filters = { ...state.filters, ...action.payload }
      state.filteredLaunches = filterLaunches(state.launches, state.filters, state.favorites)
    },
    resetFilters: (state) => {
      state.filters = initialState.filters
      state.filteredLaunches = filterLaunches(state.launches, state.filters, state.favorites)
    },
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const launchId = action.payload
      const isFavorite = state.favorites.includes(launchId)
      
      if (isFavorite) {
        state.favorites = state.favorites.filter((id: string) => id !== launchId)
      } else {
        state.favorites.push(launchId)
      }
      
      localStorage.setItem('spacex-favorites', JSON.stringify(state.favorites))
      state.filteredLaunches = filterLaunches(state.launches, state.filters, state.favorites)
    },
    clearError: (state) => {
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLaunches.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchLaunches.fulfilled, (state, action) => {
        state.loading = false
        state.launches = action.payload
        state.filteredLaunches = filterLaunches(action.payload, state.filters, state.favorites)
      })
      .addCase(fetchLaunches.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  }
})

export const { setFilters, resetFilters, toggleFavorite, clearError } = launchesSlice.actions
export default launchesSlice.reducer