import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Newspaper, 
  PieChart, 
  Bell, 
  Calendar, 
  Settings, 
  Menu, 
  X,
  Crown,
  Zap
} from 'lucide-react'

interface AppShellProps {
  children: React.ReactNode
  isProUser: boolean
}

export function AppShell({ children, isProUser }: AppShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/news', icon: Newspaper, label: 'News' },
    { path: '/portfolio', icon: PieChart, label: 'Portfolio' },
    { path: '/alerts', icon: Bell, label: 'Alerts' },
    { path: '/events', icon: Calendar, label: 'Events' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 bg-dark-surface border-r border-dark-card">
        <div className="p-6">
          <div className="flex items-center space-x-2">
            <Zap className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold text-dark-text-primary">ChronoWire</span>
          </div>
          {isProUser && (
            <div className="mt-4 flex items-center space-x-2 px-3 py-2 bg-accent/10 rounded-lg">
              <Crown className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">Pro User</span>
            </div>
          )}
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-dark-text-secondary hover:bg-dark-card hover:text-dark-text-primary'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-dark-surface border-b border-dark-card">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-2">
            <Zap className="h-6 w-6 text-accent" />
            <span className="text-lg font-bold text-dark-text-primary">ChronoWire</span>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-dark-text-secondary hover:text-dark-text-primary"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-dark-bg">
          <div className="pt-16 px-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-dark-text-secondary hover:bg-dark-card hover:text-dark-text-primary'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto pt-16 md:pt-0">
          {children}
        </div>
      </main>
    </div>
  )
}