import React from 'react'
import { Card, CardContent } from './ui/card'
import { Skeleton } from './ui/skeleton'

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-5 w-5 rounded-full" />
            </div>
            
            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
              
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-4" />
                <Skeleton className="h-4 w-1/3" />
              </div>
              
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            
            <div className="flex justify-center">
              <Skeleton className="h-20 w-20 rounded" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}