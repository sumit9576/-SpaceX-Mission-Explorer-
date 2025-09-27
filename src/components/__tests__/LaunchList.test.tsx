import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import launchesReducer from '../../store/slices/launchesSlice'
import App from '../../App'

// Mock the API
vi.mock('../../services/spacexApi', () => ({
  spacexApi: {
    getLaunches: vi.fn(() => Promise.resolve([
      {
        id: '1',
        name: 'Test Mission 1',
        date_utc: '2020-01-01T00:00:00.000Z',
        success: true,
        upcoming: false,
        details: 'Test mission details',
        rocket: 'rocket1',
        links: {
          patch: { small: 'patch1.jpg', large: 'patch1-large.jpg' },
          webcast: 'https://youtube.com/watch?v=test1',
          article: 'https://article.com/test1',
          wikipedia: 'https://wikipedia.com/test1'
        }
      },
      {
        id: '2',
        name: 'Test Mission 2',
        date_utc: '2021-01-01T00:00:00.000Z',
        success: false,
        upcoming: false,
        details: 'Test mission details 2',
        rocket: 'rocket2',
        links: {
          patch: { small: 'patch2.jpg', large: 'patch2-large.jpg' },
          webcast: null,
          article: null,
          wikipedia: null
        }
      }
    ]))
  }
}))

describe('LaunchList Component', () => {
  let store: any

  beforeEach(() => {
    store = configureStore({
      reducer: {
        launches: launchesReducer
      }
    })
    
    // Clear localStorage before each test
    localStorage.clear()
  })

  it('renders and filters the list', async () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    )

    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.getByText('Test Mission 1')).toBeInTheDocument()
    })

    expect(screen.getByText('Test Mission 2')).toBeInTheDocument()

    // Test search filter
    const searchInput = screen.getByPlaceholderText('Search by mission name...')
    fireEvent.change(searchInput, { target: { value: 'Mission 1' } })

    await waitFor(() => {
      expect(screen.getByText('Test Mission 1')).toBeInTheDocument()
      expect(screen.queryByText('Test Mission 2')).not.toBeInTheDocument()
    })
  })

  it('handles favorites toggle and persistence', async () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    )

    await waitFor(() => {
      expect(screen.getByText('Test Mission 1')).toBeInTheDocument()
    })

    // Click favorite button
    const favoriteButtons = screen.getAllByRole('button', { name: /favorite/i })
    fireEvent.click(favoriteButtons[0])

    // Check if favorite is persisted in localStorage
    await waitFor(() => {
      const favorites = JSON.parse(localStorage.getItem('spacex-favorites') || '[]')
      expect(favorites).toContain('1')
    })

    // Test favorites filter
    const favoritesButton = screen.getByText('Favorites')
    fireEvent.click(favoritesButton)

    await waitFor(() => {
      expect(screen.getByText('Test Mission 1')).toBeInTheDocument()
      expect(screen.queryByText('Test Mission 2')).not.toBeInTheDocument()
    })
  })

  it('renders detail view correctly', async () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    )

    await waitFor(() => {
      expect(screen.getByText('Test Mission 1')).toBeInTheDocument()
    })

    // Click on a mission card to open details
    const missionCard = screen.getByText('Test Mission 1').closest('.cursor-pointer')
    fireEvent.click(missionCard!)

    // Check if detail view opens with correct content
    await waitFor(() => {
      expect(screen.getByText('Mission Details')).toBeInTheDocument()
      expect(screen.getByText('Test mission details')).toBeInTheDocument()
    })
  })
})