import React, { useEffect } from 'react'
import { Provider } from 'react-redux'
import { store } from './store/store'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLaunches } from './store/slices/launchesSlice'
import { RootState } from './store/store'
import { LaunchCard } from './components/LaunchCard'
import { FilterBar } from './components/FilterBar'
import { LaunchDetails } from './components/LaunchDetails'
import { Button } from './components/ui/button'
import { Launch } from './types/launch'
import { Rocket, AlertCircle, RefreshCw, Search, X } from 'lucide-react'

const LaunchListContent: React.FC = () => {
  const dispatch = useDispatch()
  const { filteredLaunches, loading, error, favorites, launches } = useSelector((state: RootState) => state.launches)
  const [selectedLaunch, setSelectedLaunch] = React.useState<Launch | null>(null)

  // Debug selectedLaunch state
  React.useEffect(() => {
    console.log('selectedLaunch changed:', selectedLaunch)
  }, [selectedLaunch])

  // Escape Key Support
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedLaunch) {
        setSelectedLaunch(null)
      }
    }

    if (selectedLaunch) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [selectedLaunch])

  useEffect(() => {
    dispatch(fetchLaunches() as any)
  }, [dispatch])

  const handleRetry = () => {
    dispatch(fetchLaunches() as any)
  }

  const handleLaunchClick = (launch: Launch) => {
    console.log('handleLaunchClick called with:', launch.name)
    setSelectedLaunch(launch)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <RefreshCw className="w-12 h-12 text-blue-600 mx-auto mb-4 animate-spin" />
            <h1 className="text-4xl font-bold text-gray-900">Loading SpaceX Missions...</h1>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="container mx-auto px-4 flex items-center justify-center">
          <div className="text-center max-w-md">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Error Loading Data</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Button onClick={handleRetry}>Try Again</Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Rocket className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SpaceX Mission Explorer
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore SpaceX's historic launches, missions, and rocket launches. Discover the journey to the stars.
          </p>
        </div>

        <FilterBar />

        {/* Results Info */}
        <div className="mb-6">
          <span className="text-lg font-semibold text-gray-700">
            Showing {filteredLaunches.length} of {launches.length} missions
          </span>
        </div>

        {/* Launch Grid */}
        {filteredLaunches.length === 0 ? (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <Search className="w-24 h-24 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">No missions found</h3>
              <p className="text-gray-600">Try adjusting your filters or search terms</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLaunches.map((launch: Launch) => (
              <LaunchCard
                key={launch.id}
                launch={launch}
                isFavorite={favorites.includes(launch.id)}
                onToggleFavorite={(id) => dispatch({ type: 'launches/toggleFavorite', payload: id })}
                onClick={handleLaunchClick}
              />
            ))}
          </div>
        )}

        {/* Debug modal state */}
        <div className="fixed hidden top-4 right-4 bg-blue-500 text-white p-2 rounded text-sm">
          Modal State: {selectedLaunch ? 'OPEN' : 'CLOSED'}
        </div>

        {/* Simple Modal */}
        {selectedLaunch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
            <div className="bg-white rounded-lg max-w-6xl w-full max-h-[95vh] overflow-hidden">
              {/* Modal Header with Close Button */}
              <div className="flex justify-between items-center p-4 border-b">
                <h2 className="text-xl font-semibold">Mission Details: {selectedLaunch.name}</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedLaunch(null)}
                  className="hover:bg-gray-100"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              
              {/* Modal Content */}
              <div className="max-h-[calc(95vh-80px)] overflow-y-auto">
                <LaunchDetails 
                  launch={selectedLaunch} 
                  onClose={() => setSelectedLaunch(null)}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <LaunchListContent />
    </Provider>
  )
}

export default App