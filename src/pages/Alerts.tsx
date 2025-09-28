import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Plus, Bell, TrendingUp, Volume2, Crown, Trash2 } from 'lucide-react'
import { mockAlerts } from '../data/mockData'

interface AlertsProps {
  marketData: any[]
  isProUser: boolean
}

export function Alerts({ marketData, isProUser }: AlertsProps) {
  const [alerts, setAlerts] = useState(mockAlerts)
  const [showAddAlert, setShowAddAlert] = useState(false)
  const [newAlert, setNewAlert] = useState({
    symbol: '',
    type: 'price',
    condition: 'above',
    value: ''
  })

  const alertTypes = [
    { value: 'price', label: 'Price', icon: TrendingUp },
    { value: 'volume', label: 'Volume Change', icon: Volume2 },
    { value: 'price_change', label: '24h Change %', icon: TrendingUp }
  ]

  const conditions = {
    price: [
      { value: 'above', label: 'Above' },
      { value: 'below', label: 'Below' }
    ],
    volume: [
      { value: 'increase', label: 'Increase by %' },
      { value: 'decrease', label: 'Decrease by %' }
    ],
    price_change: [
      { value: 'change', label: 'Change by %' }
    ]
  }

  const handleAddAlert = () => {
    const asset = marketData.find(a => a.symbol === newAlert.symbol.toUpperCase())
    if (asset && newAlert.value) {
      const alert = {
        id: Date.now().toString(),
        assetId: asset.id,
        symbol: asset.symbol,
        type: newAlert.type,
        condition: newAlert.condition,
        value: parseFloat(newAlert.value),
        isEnabled: true,
        createdAt: new Date()
      }

      setAlerts([...alerts, alert])
      setNewAlert({ symbol: '', type: 'price', condition: 'above', value: '' })
      setShowAddAlert(false)
    }
  }

  const toggleAlert = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, isEnabled: !alert.isEnabled } : alert
    ))
  }

  const deleteAlert = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id))
  }

  const getAlertDescription = (alert: any) => {
    const asset = marketData.find(a => a.id === alert.assetId)
    if (!asset) return ''

    switch (alert.type) {
      case 'price':
        return `${alert.symbol} price ${alert.condition} $${alert.value.toLocaleString()}`
      case 'volume':
        return `${alert.symbol} volume ${alert.condition} ${alert.value}%`
      case 'price_change':
        return `${alert.symbol} 24h change ${alert.value}%`
      default:
        return ''
    }
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-dark-text-primary mb-2">
            Price Alerts
          </h1>
          <p className="text-dark-text-secondary">
            Stay informed with custom notifications
          </p>
        </div>
        {!isProUser && (
          <Card className="mt-4 sm:mt-0 sm:w-64">
            <div className="flex items-center space-x-3">
              <Crown className="h-5 w-5 text-accent" />
              <div className="flex-1">
                <p className="font-medium text-dark-text-primary text-sm">Upgrade to Pro</p>
                <p className="text-xs text-dark-text-secondary">Advanced alert types & push notifications</p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Add Alert */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-dark-text-primary">Your Alerts</h2>
          <button
            onClick={() => setShowAddAlert(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            <Plus className="h-4 w-4" />
            <span>Add Alert</span>
          </button>
        </div>

        {showAddAlert && (
          <div className="mb-6 p-4 bg-dark-card rounded-lg">
            <h3 className="font-medium text-dark-text-primary mb-3">Create New Alert</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Symbol (e.g., BTC)"
                  value={newAlert.symbol}
                  onChange={(e) => setNewAlert({...newAlert, symbol: e.target.value})}
                  className="px-3 py-2 bg-dark-surface border border-dark-card rounded text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:border-primary"
                />
                <select
                  value={newAlert.type}
                  onChange={(e) => setNewAlert({...newAlert, type: e.target.value, condition: conditions[e.target.value as keyof typeof conditions][0].value})}
                  className="px-3 py-2 bg-dark-surface border border-dark-card rounded text-dark-text-primary focus:outline-none focus:border-primary"
                >
                  {alertTypes.map((type) => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={newAlert.condition}
                  onChange={(e) => setNewAlert({...newAlert, condition: e.target.value})}
                  className="px-3 py-2 bg-dark-surface border border-dark-card rounded text-dark-text-primary focus:outline-none focus:border-primary"
                >
                  {conditions[newAlert.type as keyof typeof conditions].map((condition) => (
                    <option key={condition.value} value={condition.value}>{condition.label}</option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Value"
                  value={newAlert.value}
                  onChange={(e) => setNewAlert({...newAlert, value: e.target.value})}
                  className="px-3 py-2 bg-dark-surface border border-dark-card rounded text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            
            <div className="flex space-x-2 mt-3">
              <button
                onClick={handleAddAlert}
                className="px-4 py-2 bg-primary text-white rounded hover:opacity-90 transition-opacity"
              >
                Create Alert
              </button>
              <button
                onClick={() => setShowAddAlert(false)}
                className="px-4 py-2 bg-dark-card text-dark-text-secondary rounded hover:text-dark-text-primary transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Alerts List */}
        <div className="space-y-3">
          {alerts.length > 0 ? (
            alerts.map((alert) => {
              const AlertIcon = alertTypes.find(t => t.value === alert.type)?.icon || Bell
              
              return (
                <div key={alert.id} className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-lg ${alert.isEnabled ? 'bg-primary/20' : 'bg-dark-surface'}`}>
                      <AlertIcon className={`h-5 w-5 ${alert.isEnabled ? 'text-primary' : 'text-dark-text-secondary'}`} />
                    </div>
                    <div>
                      <div className="font-medium text-dark-text-primary">
                        {getAlertDescription(alert)}
                      </div>
                      <div className="text-sm text-dark-text-secondary">
                        Created {alert.createdAt.toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleAlert(alert.id)}
                      className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                        alert.isEnabled
                          ? 'bg-success/20 text-success'
                          : 'bg-dark-surface text-dark-text-secondary'
                      }`}
                    >
                      {alert.isEnabled ? 'Enabled' : 'Disabled'}
                    </button>
                    <button
                      onClick={() => deleteAlert(alert.id)}
                      className="p-1 text-dark-text-secondary hover:text-danger transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="text-center py-8">
              <Bell className="h-12 w-12 text-dark-text-secondary mx-auto mb-4" />
              <p className="text-dark-text-secondary">No alerts configured yet.</p>
              <p className="text-sm text-dark-text-secondary">Create your first alert to get started.</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}