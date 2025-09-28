import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { News } from './pages/News'
import { Portfolio } from './pages/Portfolio'
import { Alerts } from './pages/Alerts'
import { Events } from './pages/Events'
import { Settings } from './pages/Settings'
import { mockMarketData, mockNews, mockPortfolio } from './data/mockData'

export default function App() {
  const [marketData, setMarketData] = useState(mockMarketData)
  const [news, setNews] = useState(mockNews)
  const [portfolio, setPortfolio] = useState(mockPortfolio)
  const [isProUser, setIsProUser] = useState(false)

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prev => prev.map(asset => ({
        ...asset,
        price: asset.price * (1 + (Math.random() - 0.5) * 0.02),
        change24h: (Math.random() - 0.5) * 20,
        volume: asset.volume * (1 + (Math.random() - 0.5) * 0.1)
      })))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text-primary">
      <AppShell isProUser={isProUser}>
        <Routes>
          <Route path="/" element={<Dashboard marketData={marketData} news={news} />} />
          <Route path="/news" element={<News news={news} isProUser={isProUser} />} />
          <Route path="/portfolio" element={<Portfolio portfolio={portfolio} setPortfolio={setPortfolio} marketData={marketData} isProUser={isProUser} />} />
          <Route path="/alerts" element={<Alerts marketData={marketData} isProUser={isProUser} />} />
          <Route path="/events" element={<Events isProUser={isProUser} />} />
          <Route path="/settings" element={<Settings isProUser={isProUser} setIsProUser={setIsProUser} />} />
        </Routes>
      </AppShell>
    </div>
  )
}