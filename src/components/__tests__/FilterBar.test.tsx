import { describe, it, expect,} from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import launchesReducer from '../../store/slices/launchesSlice'
import { FilterBar } from '../FilterBar'

describe('FilterBar Component', () => {
  const store = configureStore({
    reducer: {
      launches: launchesReducer
    }
  })

  it('renders all filter controls', () => {
    render(
      <Provider store={store}>
        <FilterBar />
      </Provider>
    )

    expect(screen.getByPlaceholderText('Search by mission name...')).toBeInTheDocument()
    expect(screen.getByLabelText(/launch year/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument()
    expect(screen.getByText('Favorites')).toBeInTheDocument()
    expect(screen.getByText('Reset')).toBeInTheDocument()
  })

  it('handles search input changes', () => {
    render(
      <Provider store={store}>
        <FilterBar />
      </Provider>
    )

    const searchInput = screen.getByPlaceholderText('Search by mission name...')
    fireEvent.change(searchInput, { target: { value: 'test mission' } })
    
    expect(searchInput).toHaveValue('test mission')
  })
})