import React from 'react'
import { Launch } from '../types/launch'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Calendar, Rocket, ExternalLink, CheckCircle, XCircle, Clock, MapPin, Users, Satellite, Target } from 'lucide-react'

interface LaunchDetailsProps {
  launch: Launch
  onClose: () => void
}

export const LaunchDetails: React.FC<LaunchDetailsProps> = ({ launch, onClose }) => {
  const launchDate = new Date(launch.date_utc).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  })

  const getStatusInfo = () => {
    if (launch.upcoming) {
      return { 
        text: 'Upcoming', 
        icon: Clock, 
        color: 'text-yellow-600 bg-yellow-100',
        description: 'Mission is scheduled for future launch'
      }
    }
    if (launch.success) {
      return { 
        text: 'Successful', 
        icon: CheckCircle, 
        color: 'text-green-600 bg-green-100',
        description: 'Mission completed successfully'
      }
    }
    return { 
      text: 'Failed', 
      icon: XCircle, 
      color: 'text-red-600 bg-red-100',
      description: 'Mission did not achieve its objectives'
    }
  }

  const statusInfo = getStatusInfo()
  const StatusIcon = statusInfo.icon

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{launch.name}</h2>
          <div className="flex items-center gap-4 flex-wrap">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${statusInfo.color}`}>
              <StatusIcon className="w-4 h-4" />
              {statusInfo.text}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              {launchDate}
            </div>
          </div>
        </div>
        <Button variant="outline" onClick={onClose} className="flex-shrink-0">
          Close
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mission Patch and Basic Info */}
        <div className="lg:col-span-1 space-y-6">
          {launch.links.patch.large && (
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <img 
                    src={launch.links.patch.large} 
                    alt={`${launch.name} mission patch`}
                    className="w-48 h-48 object-contain mx-auto"
                  />
                  <h3 className="text-lg font-semibold mt-4">Mission Patch</h3>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Stats */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Mission Overview</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Status</span>
                  <span className={`text-sm font-medium ${statusInfo.color.split(' ')[0]}`}>
                    {statusInfo.text}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Flight Number</span>
                  <span className="text-sm font-medium">#{launch.flight_number || 'N/A'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Upcoming</span>
                  <span className="text-sm font-medium">{launch.upcoming ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mission Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mission Description */}
          {launch.details && (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Satellite className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold">Mission Details</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{launch.details}</p>
                <p className="text-sm text-gray-500 mt-2">{statusInfo.description}</p>
              </CardContent>
            </Card>
          )}

          {/* Rocket Information */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Rocket className="w-5 h-5 text-orange-600" />
                <h3 className="text-lg font-semibold">Rocket Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-600">Rocket ID</span>
                  <p className="font-medium">{launch.rocket}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Launch Type</span>
                  <p className="font-medium">{launch.upcoming ? 'Future Launch' : 'Completed Launch'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-semibold">Additional Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-600">UTC Launch Time</span>
                  <p className="font-medium text-sm">{new Date(launch.date_utc).toISOString()}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Local Launch Time</span>
                  <p className="font-medium text-sm">{launch.date_local}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Unix Timestamp</span>
                  <p className="font-medium">{launch.date_unix}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Static Fire Date</span>
                  <p className="font-medium">
                    {launch.static_fire_date_utc 
                      ? new Date(launch.static_fire_date_utc).toLocaleDateString()
                      : 'N/A'
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Links Section */}
          {(launch.links.wikipedia || launch.links.webcast || launch.links.article || launch.links.presskit) && (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <ExternalLink className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-semibold">Related Links</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {launch.links.wikipedia && (
                    <a 
                      href={launch.links.wikipedia} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Wikipedia
                    </a>
                  )}
                  {launch.links.webcast && (
                    <a 
                      href={launch.links.webcast} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Watch Webcast
                    </a>
                  )}
                  {launch.links.article && (
                    <a 
                      href={launch.links.article} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Read Article
                    </a>
                  )}
                  {launch.links.presskit && (
                    <a 
                      href={launch.links.presskit} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Press Kit
                    </a>
                  )}
                  {launch.links.reddit && (
                    <a 
                      href={launch.links.reddit.campaign ?? launch.links.reddit.launch ?? undefined} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Reddit Discussion
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Images */}
          {launch.links.flickr && (launch.links.flickr.original.length > 0) && (
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Mission Photos</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {launch.links.flickr.original.slice(0, 6).map((image, index) => (
                    <a key={index} href={image} target="_blank" rel="noopener noreferrer">
                      <img 
                        src={image} 
                        alt={`${launch.name} mission photo ${index + 1}`}
                        className="w-full h-24 object-cover rounded-md hover:opacity-80 transition-opacity"
                      />
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}