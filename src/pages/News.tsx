import React, { useState } from 'react'
import { Card } from '../components/Card'
import { NewsItem } from '../components/NewsItem'
import { Search, Filter, Crown } from 'lucide-react'

interface NewsProps {
  news: any[]
  isProUser: boolean
}

export function News({ news, isProUser }: NewsProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showImportantOnly, setShowImportantOnly] = useState(false)

  const categories = ['All', 'Bitcoin', 'DeFi', 'Altcoins', 'Regulation', 'NFTs']

  const filteredNews = news.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
    const matchesImportance = !showImportantOnly || article.isImportant

    return matchesSearch && matchesCategory && matchesImportance
  })

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-dark-text-primary mb-2">
            Crypto News
          </h1>
          <p className="text-dark-text-secondary">
            Stay updated with the latest crypto developments
          </p>
        </div>
        {!isProUser && (
          <Card className="mt-4 sm:mt-0 sm:w-64">
            <div className="flex items-center space-x-3">
              <Crown className="h-5 w-5 text-accent" />
              <div className="flex-1">
                <p className="font-medium text-dark-text-primary text-sm">Upgrade to Pro</p>
                <p className="text-xs text-dark-text-secondary">Get AI summaries & sentiment analysis</p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Filters */}
      <Card>
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-text-secondary" />
            <input
              type="text"
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-dark-card border border-dark-card rounded-lg text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:border-primary"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-dark-card text-dark-text-secondary hover:text-dark-text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Important Only Toggle */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="important"
              checked={showImportantOnly}
              onChange={(e) => setShowImportantOnly(e.target.checked)}
              className="rounded border-dark-card"
            />
            <label htmlFor="important" className="text-sm text-dark-text-secondary">
              Show breaking news only
            </label>
          </div>
        </div>
      </Card>

      {/* News List */}
      <div className="space-y-4">
        {filteredNews.length > 0 ? (
          filteredNews.map((article) => (
            <NewsItem 
              key={article.id} 
              article={article} 
              isProUser={isProUser}
            />
          ))
        ) : (
          <Card>
            <div className="text-center py-8">
              <p className="text-dark-text-secondary">No news articles found matching your criteria.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}