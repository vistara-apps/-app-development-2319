import React, { useState } from 'react'
import { Card } from '../components/Card'
import { PortfolioChart } from '../components/PortfolioChart'
import { Plus, TrendingUp, TrendingDown, DollarSign, Target, Crown } from 'lucide-react'

interface PortfolioProps {
  portfolio: any
  setPortfolio: (portfolio: any) => void
  marketData: any[]
  isProUser: boolean
}

export function Portfolio({ portfolio, setPortfolio, marketData, isProUser }: PortfolioProps) {
  const [showAddAsset, setShowAddAsset] = useState(false)
  const [newAsset, setNewAsset] = useState({
    symbol: '',
    quantity: '',
    averageCost: ''
  })

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const handleAddAsset = () => {
    const asset = marketData.find(a => a.symbol === newAsset.symbol.toUpperCase())
    if (asset && newAsset.quantity && newAsset.averageCost) {
      const quantity = parseFloat(newAsset.quantity)
      const averageCost = parseFloat(newAsset.averageCost)
      const currentPrice = asset.price
      const value = quantity * currentPrice
      const pnl = value - (quantity * averageCost)
      const pnlPercentage = ((currentPrice - averageCost) / averageCost) * 100

      const newEntry = {
        id: Date.now().toString(),
        assetId: asset.id,
        symbol: asset.symbol,
        name: asset.name,
        quantity,
        averageCost,
        currentPrice,
        value,
        pnl,
        pnlPercentage
      }

      setPortfolio({
        ...portfolio,
        entries: [...portfolio.entries, newEntry],
        totalValue: portfolio.totalValue + value,
        totalPnL: portfolio.totalPnL + pnl
      })

      setNewAsset({ symbol: '', quantity: '', averageCost: '' })
      setShowAddAsset(false)
    }
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-dark-text-primary mb-2">
            Portfolio
          </h1>
          <p className="text-dark-text-secondary">
            Track your crypto investments
          </p>
        </div>
        {!isProUser && (
          <Card className="mt-4 sm:mt-0 sm:w-64">
            <div className="flex items-center space-x-3">
              <Crown className="h-5 w-5 text-accent" />
              <div className="flex-1">
                <p className="font-medium text-dark-text-primary text-sm">Upgrade to Pro</p>
                <p className="text-xs text-dark-text-secondary">Auto-sync with exchanges</p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary mb-1">Total Value</p>
              <p className="text-2xl font-bold text-dark-text-primary">
                {formatCurrency(portfolio.totalValue)}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-primary" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary mb-1">Total P&L</p>
              <p className={`text-2xl font-bold ${portfolio.totalPnL >= 0 ? 'text-success' : 'text-danger'}`}>
                {formatCurrency(portfolio.totalPnL)}
              </p>
            </div>
            {portfolio.totalPnL >= 0 ? (
              <TrendingUp className="h-8 w-8 text-success" />
            ) : (
              <TrendingDown className="h-8 w-8 text-danger" />
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary mb-1">P&L Percentage</p>
              <p className={`text-2xl font-bold ${portfolio.pnlPercentage >= 0 ? 'text-success' : 'text-danger'}`}>
                {portfolio.pnlPercentage >= 0 ? '+' : ''}{portfolio.pnlPercentage.toFixed(2)}%
              </p>
            </div>
            <Target className="h-8 w-8 text-accent" />
          </div>
        </Card>
      </div>

      {/* Portfolio Chart */}
      <Card>
        <h2 className="text-xl font-semibold text-dark-text-primary mb-4">
          Portfolio Performance
        </h2>
        <PortfolioChart data={portfolio.historicalData} />
      </Card>

      {/* Holdings */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-dark-text-primary">Holdings</h2>
          <button
            onClick={() => setShowAddAsset(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="h-4 w-4" />
            <span>Add Asset</span>
          </button>
        </div>

        {showAddAsset && (
          <div className="mb-6 p-4 bg-dark-card rounded-lg">
            <h3 className="font-medium text-dark-text-primary mb-3">Add New Asset</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Symbol (e.g., BTC)"
                value={newAsset.symbol}
                onChange={(e) => setNewAsset({...newAsset, symbol: e.target.value})}
                className="px-3 py-2 bg-dark-surface border border-dark-card rounded text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:border-primary"
              />
              <input
                type="number"
                placeholder="Quantity"
                value={newAsset.quantity}
                onChange={(e) => setNewAsset({...newAsset, quantity: e.target.value})}
                className="px-3 py-2 bg-dark-surface border border-dark-card rounded text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:border-primary"
              />
              <input
                type="number"
                placeholder="Average Cost"
                value={newAsset.averageCost}
                onChange={(e) => setNewAsset({...newAsset, averageCost: e.target.value})}
                className="px-3 py-2 bg-dark-surface border border-dark-card rounded text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex space-x-2 mt-3">
              <button
                onClick={handleAddAsset}
                className="px-4 py-2 bg-primary text-white rounded hover:opacity-90 transition-opacity"
              >
                Add
              </button>
              <button
                onClick={() => setShowAddAsset(false)}
                className="px-4 py-2 bg-dark-card text-dark-text-secondary rounded hover:text-dark-text-primary transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {portfolio.entries.map((entry: any) => (
            <div key={entry.id} className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                  <span className="font-bold text-primary text-sm">
                    {entry.symbol.slice(0, 2)}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-dark-text-primary">{entry.symbol}</div>
                  <div className="text-sm text-dark-text-secondary">{entry.name}</div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-medium text-dark-text-primary">
                  {formatCurrency(entry.value)}
                </div>
                <div className={`text-sm ${entry.pnl >= 0 ? 'text-success' : 'text-danger'}`}>
                  {entry.pnl >= 0 ? '+' : ''}{formatCurrency(entry.pnl)} ({entry.pnlPercentage.toFixed(2)}%)
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}