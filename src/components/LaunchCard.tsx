import React from 'react'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Launch } from '../types/launch'
import { Heart, Calendar, Rocket, CheckCircle, XCircle, Clock, Eye } from 'lucide-react'
import { cn } from '../lib/utils'

interface LaunchCardProps {
  launch: Launch
  isFavorite: boolean
  onToggleFavorite: (launchId: string) => void
  onClick: (launch: Launch) => void
}

export const LaunchCard: React.FC<LaunchCardProps> = ({
  launch,
  isFavorite,
  onToggleFavorite,
  onClick
}) => {
  const launchDate = new Date(launch.date_utc).toLocaleDateString()
  const launchYear = new Date(launch.date_utc).getFullYear()

  const getStatusIcon = () => {
    if (launch.upcoming) return <Clock className="w-4 h-4" />
    if (launch.success) return <CheckCircle className="w-4 h-4" />
    return <XCircle className="w-4 h-4" />
  }

  const getStatusText = () => {
    if (launch.upcoming) return 'Upcoming'
    if (launch.success) return 'Success'
    return 'Failed'
  }

  const getStatusColor = () => {
    if (launch.upcoming) return 'text-yellow-600 bg-yellow-100'
    if (launch.success) return 'text-green-600 bg-green-100'
    return 'text-red-600 bg-red-100'
  }

  const handleViewDetails = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    console.log('🔴 VIEW DETAILS BUTTON CLICKED:', launch.name)
    onClick(launch)
  }

  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault()
    console.log('🔴 CARD CLICKED:', launch.name)
    onClick(launch)
  }

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    console.log('🔴 FAVORITE CLICKED:', launch.id)
    onToggleFavorite(launch.id)
  }

  return (
    <Card 
      className="cursor-pointer transition-all duration-300 hover:shadow-lg border-2 hover:border-blue-300 h-full flex flex-col"
      onClick={handleCardClick}
    >
      <CardContent className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900 line-clamp-2 flex-1 mr-2">
            {launch.name}
          </h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleFavoriteClick}
            className={cn(
              "transition-colors duration-200 flex-shrink-0",
              isFavorite ? "text-red-500 hover:text-red-600" : "text-gray-400 hover:text-gray-600"
            )}
          >
            <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
          </Button>
        </div>

        <div className="space-y-3 mb-4 flex-grow">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{launchDate}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Rocket className="w-4 h-4" />
            <span>Year: {launchYear}</span>
          </div>

          <div className={cn(
            "inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium w-fit",
            getStatusColor()
          )}>
            {getStatusIcon()}
            {getStatusText()}
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
            <span>Flight #{launch.flight_number || 'N/A'}</span>
            <span>{new Date(launch.date_utc).getFullYear()}</span>
          </div>
        </div>

        {launch.links.patch.small && (
          <div className="flex justify-center mb-4">
            <img 
              src={launch.links.patch.small} 
              alt={`${launch.name} mission patch`}
              className="w-20 h-20 object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}

        {/* View Details Button */}
        <Button 
          onClick={handleViewDetails}
          variant="default" 
          className="w-full mt-auto flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
        >
          <Eye className="w-4 h-4" />
          View Details
        </Button>
      </CardContent>
    </Card>
  )
}