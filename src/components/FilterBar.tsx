import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilters, resetFilters } from '../store/slices/launchesSlice'
import { RootState } from '../store/store'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Search, FilterX, Rocket, Calendar, Star } from 'lucide-react'
import { debounce } from '../utils/debounce'
import { getAvailableYears } from '../utils/filters'

export const FilterBar: React.FC = () => {
  const dispatch = useDispatch()
  const { launches, filters } = useSelector((state: RootState) => state.launches)
  const [searchTerm, setSearchTerm] = useState(filters.search)
  
  const availableYears = getAvailableYears(launches)

  const debouncedSearch = debounce((value: string) => {
    dispatch(setFilters({ search: value }))
  }, 300)

  useEffect(() => {
    debouncedSearch(searchTerm)
  }, [searchTerm])

  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          {/* Search Input */}
          <div className="lg:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              <Search className="w-4 h-4 inline mr-1" />
              Search Missions
            </label>
            <Input
              id="search"
              type="text"
              placeholder="Search by mission name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Year Filter */}
          <div>
            <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Launch Year
            </label>
            <select
              id="year"
              value={filters.year}
              onChange={(e) => dispatch(setFilters({ year: e.target.value }))}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="">All Years</option>
              {availableYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Rocket className="w-4 h-4 inline mr-1" />
              Status
            </label>
            <select
              value={filters.success === null ? 'all' : filters.success ? 'success' : 'failed'}
              onChange={(e) => {
                const value = e.target.value
                dispatch(setFilters({
                  success: value === 'all' ? null : value === 'success'
                }))
              }}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="all">All</option>
              <option value="success">Successful</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              variant={filters.favorites ? "default" : "outline"}
              onClick={() => dispatch(setFilters({ favorites: !filters.favorites }))}
              className="flex items-center gap-2"
            >
              <Star className="w-4 h-4" />
              Favorites
            </Button>
            
            <Button
              variant="outline"
              onClick={() => {
                dispatch(resetFilters())
                setSearchTerm('')
              }}
              className="flex items-center gap-2"
            >
              <FilterX className="w-4 h-4" />
              Reset
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}