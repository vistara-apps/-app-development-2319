import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Calendar, Clock, MapPin, Filter, Crown } from 'lucide-react'
import { format, isAfter, isBefore } from 'date-fns'
import { mockEvents } from '../data/mockData'

interface EventsProps {
  isProUser: boolean
}

export function Events({ isProUser }: EventsProps) {
  const [events] = useState(mockEvents)
  const [selectedType, setSelectedType] = useState('All')
  const [timeFilter, setTimeFilter] = useState('All')

  const eventTypes = ['All', 'Protocol Update', 'Network Upgrade', 'Token Event', 'Product Launch']
  const timeFilters = ['All', 'Upcoming', 'Past']

  const filteredEvents = events.filter(event => {
    const matchesType = selectedType === 'All' || event.type === selectedType
    
    let matchesTime = true
    if (timeFilter === 'Upcoming') {
      matchesTime = isAfter(event.timestamp, new Date())
    } else if (timeFilter === 'Past') {
      matchesTime = isBefore(event.timestamp, new Date())
    }

    return matchesType && matchesTime
  })

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'Protocol Update':
        return '🔄'
      case 'Network Upgrade':
        return '⬆️'
      case 'Token Event':
        return '🪙'
      case 'Product Launch':
        return '🚀'
      default:
        return '📅'
    }
  }

  const getEventColor = (timestamp: Date) => {
    const now = new Date()
    const daysDiff = Math.ceil((timestamp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    
    if (daysDiff < 0) return 'text-dark-text-secondary' // Past
    if (daysDiff <= 7) return 'text-warning' // This week
    if (daysDiff <= 30) return 'text-primary' // This month
    return 'text-accent' // Future
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-dark-text-primary mb-2">
            Crypto Events
          </h1>
          <p className="text-dark-text-secondary">
            Stay ahead with upcoming crypto events
          </p>
        </div>
        {!isProUser && (
          <Card className="mt-4 sm:mt-0 sm:w-64">
            <div className="flex items-center space-x-3">
              <Crown className="h-5 w-5 text-accent" />
              <div className="flex-1">
                <p className="font-medium text-dark-text-primary text-sm">Upgrade to Pro</p>
                <p className="text-xs text-dark-text-secondary">Get event notifications & reminders</p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Filters */}
      <Card>
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-dark-text-secondary" />
            <span className="font-medium text-dark-text-primary">Filters</span>
          </div>
          
          <div className="space-y-3">
            {/* Event Type Filter */}
            <div>
              <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                Event Type
              </label>
              <div className="flex flex-wrap gap-2">
                {eventTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedType === type
                        ? 'bg-primary text-white'
                        : 'bg-dark-card text-dark-text-secondary hover:text-dark-text-primary'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Filter */}
            <div>
              <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                Time Period
              </label>
              <div className="flex flex-wrap gap-2">
                {timeFilters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setTimeFilter(filter)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      timeFilter === filter
                        ? 'bg-primary text-white'
                        : 'bg-dark-card text-dark-text-secondary hover:text-dark-text-primary'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <Card key={event.id} interactive>
              <div className="flex items-start space-x-4">
                <div className="text-2xl">{getEventIcon(event.type)}</div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-dark-text-primary">{event.title}</h3>
                    <span className="text-xs bg-dark-card px-2 py-1 rounded text-dark-text-secondary">
                      {event.type}
                    </span>
                  </div>
                  
                  <p className="text-dark-text-secondary mb-3 leading-relaxed">
                    {event.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className={`flex items-center space-x-1 ${getEventColor(event.timestamp)}`}>
                        <Calendar className="h-4 w-4" />
                        <span>{format(event.timestamp, 'MMM dd, yyyy')}</span>
                      </div>
                      <div className={`flex items-center space-x-1 ${getEventColor(event.timestamp)}`}>
                        <Clock className="h-4 w-4" />
                        <span>{format(event.timestamp, 'HH:mm')}</span>
                      </div>
                    </div>
                    
                    {isAfter(event.timestamp, new Date()) && (
                      <div className="flex items-center space-x-1 text-xs text-accent">
                        <MapPin className="h-3 w-3" />
                        <span>
                          {Math.ceil((event.timestamp.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days left
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card>
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-dark-text-secondary mx-auto mb-4" />
              <p className="text-dark-text-secondary">No events found matching your criteria.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}