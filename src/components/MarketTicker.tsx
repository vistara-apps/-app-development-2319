import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface MarketTickerProps {
  assets: Array<{
    id: string
    symbol: string
    name: string
    price: number
    change24h: number
    logoUrl: string
  }>
  variant?: 'default' | 'mini'
}

export function MarketTicker({ assets, variant = 'default' }: MarketTickerProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: price < 1 ? 6 : 2,
      maximumFractionDigits: price < 1 ? 6 : 2,
    }).format(price)
  }

  const formatChange = (change: number) => {
    return `${change >= 0 ? '+' : ''}${change.toFixed(2)}%`
  }

  return (
    <div className="bg-dark-surface rounded-lg p-4">
      <h3 className="font-semibold text-dark-text-primary mb-4">Market Overview</h3>
      <div className="space-y-3">
        {assets.slice(0, variant === 'mini' ? 3 : 6).map((asset) => (
          <div key={asset.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-primary">
                  {asset.symbol.slice(0, 2)}
                </span>
              </div>
              <div>
                <div className="font-medium text-dark-text-primary">{asset.symbol}</div>
                {variant !== 'mini' && (
                  <div className="text-xs text-dark-text-secondary">{asset.name}</div>
                )}
              </div>
            </div>
            
            <div className="text-right">
              <div className="font-medium text-dark-text-primary">
                {formatPrice(asset.price)}
              </div>
              <div className={`flex items-center text-sm ${
                asset.change24h >= 0 ? 'text-success' : 'text-danger'
              }`}>
                {asset.change24h >= 0 ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {formatChange(asset.change24h)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}