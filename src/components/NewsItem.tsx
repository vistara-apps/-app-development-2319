import React from 'react'
import { ExternalLink, Zap, Clock } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { Card } from './Card'

interface NewsItemProps {
  article: {
    id: string
    title: string
    url: string
    source: string
    publishedAt: Date
    summary: string
    sentimentScore: number
    isImportant: boolean
    category: string
  }
  variant?: 'compact' | 'detailed'
  isProUser: boolean
}

export function NewsItem({ article, variant = 'detailed', isProUser }: NewsItemProps) {
  const getSentimentColor = (score: number) => {
    if (score > 0.2) return 'text-success'
    if (score < -0.2) return 'text-danger'
    return 'text-warning'
  }

  return (
    <Card interactive className="hover:border-primary/20">
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              {article.isImportant && (
                <div className="flex items-center space-x-1 px-2 py-1 bg-warning/10 rounded-md">
                  <Zap className="h-3 w-3 text-warning" />
                  <span className="text-xs font-medium text-warning">Breaking</span>
                </div>
              )}
              <span className="text-xs text-dark-text-secondary bg-dark-card px-2 py-1 rounded">
                {article.category}
              </span>
            </div>
            
            <h3 className="font-semibold text-dark-text-primary mb-2 leading-tight">
              {article.title}
            </h3>
            
            {isProUser && variant === 'detailed' && (
              <p className="text-sm text-dark-text-secondary mb-3 leading-relaxed">
                {article.summary}
              </p>
            )}
            
            <div className="flex items-center justify-between text-xs text-dark-text-secondary">
              <div className="flex items-center space-x-4">
                <span className="font-medium">{article.source}</span>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{formatDistanceToNow(article.publishedAt, { addSuffix: true })}</span>
                </div>
              </div>
              
              {isProUser && (
                <div className="flex items-center space-x-2">
                  <span className={`font-medium ${getSentimentColor(article.sentimentScore)}`}>
                    {article.sentimentScore > 0 ? 'Positive' : article.sentimentScore < 0 ? 'Negative' : 'Neutral'}
                  </span>
                </div>
              )}
            </div>
          </div>
          
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 p-2 text-dark-text-secondary hover:text-primary transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </Card>
  )
}