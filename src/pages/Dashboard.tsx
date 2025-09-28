import React from 'react'
import { Card } from '../components/Card'
import { MarketTicker } from '../components/MarketTicker'
import { NewsItem } from '../components/NewsItem'
import { PortfolioChart } from '../components/PortfolioChart'
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react'

interface DashboardProps {
  marketData: any[]
  news: any[]
}

export function Dashboard({ marketData, news }: DashboardProps) {
  const totalMarketCap = marketData.reduce((sum, asset) => sum + asset.marketCap, 0)
  const averageChange = marketData.reduce((sum, asset) => sum + asset.change24h, 0) / marketData.length

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value)
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-dark-text-primary mb-2">
          Welcome to ChronoWire
        </h1>
        <p className="text-dark-text-secondary">
          Your AI-powered crypto command center
        </p>
      </div>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary mb-1">Total Market Cap</p>
              <p className="text-xl font-bold text-dark-text-primary">
                {formatCurrency(totalMarketCap)}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-primary" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary mb-1">Avg 24h Change</p>
              <p className={`text-xl font-bold ${averageChange >= 0 ? 'text-success' : 'text-danger'}`}>
                {averageChange >= 0 ? '+' : ''}{averageChange.toFixed(2)}%
              </p>
            </div>
            {averageChange >= 0 ? (
              <TrendingUp className="h-8 w-8 text-success" />
            ) : (
              <TrendingDown className="h-8 w-8 text-danger" />
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary mb-1">Active Assets</p>
              <p className="text-xl font-bold text-dark-text-primary">{marketData.length}</p>
            </div>
            <Activity className="h-8 w-8 text-accent" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary mb-1">News Articles</p>
              <p className="text-xl font-bold text-dark-text-primary">{news.length}</p>
            </div>
            <Activity className="h-8 w-8 text-warning" />
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Market Ticker */}
        <div className="lg:col-span-1">
          <MarketTicker assets={marketData} />
        </div>

        {/* Recent News */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-dark-text-primary">Latest News</h2>
              <span className="text-sm text-dark-text-secondary">
                {news.filter(n => n.isImportant).length} breaking
              </span>
            </div>
            <div className="space-y-4">
              {news.slice(0, 3).map((article) => (
                <NewsItem 
                  key={article.id} 
                  article={article} 
                  variant="compact"
                  isProUser={false}
                />
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Portfolio Overview */}
      <Card>
        <h2 className="text-xl font-semibold text-dark-text-primary mb-4">
          Portfolio Performance
        </h2>
        <PortfolioChart 
          data={[
            { date: '1M', value: 95000 },
            { date: '3W', value: 102000 },
            { date: '2W', value: 108000 },
            { date: '1W', value: 115000 },
            { date: 'Now', value: 125430 }
          ]} 
        />
      </Card>
    </div>
  )
}