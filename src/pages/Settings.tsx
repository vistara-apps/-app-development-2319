import React from 'react'
import { Card } from '../components/Card'
import { Crown, Bell, Moon, Sun, Globe, Shield, Zap } from 'lucide-react'

interface SettingsProps {
  isProUser: boolean
  setIsProUser: (isPro: boolean) => void
}

export function Settings({ isProUser, setIsProUser }: SettingsProps) {
  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-dark-text-primary mb-2">
          Settings
        </h1>
        <p className="text-dark-text-secondary">
          Customize your ChronoWire experience
        </p>
      </div>

      {/* Subscription */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Crown className="h-6 w-6 text-accent" />
            <h2 className="text-xl font-semibold text-dark-text-primary">Subscription</h2>
          </div>
          <div className={`px-3 py-1 rounded-lg text-sm font-medium ${
            isProUser ? 'bg-accent/20 text-accent' : 'bg-dark-card text-dark-text-secondary'
          }`}>
            {isProUser ? 'Pro User' : 'Free User'}
          </div>
        </div>

        {!isProUser ? (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <Zap className="h-6 w-6 text-accent" />
                <h3 className="text-lg font-semibold text-dark-text-primary">Upgrade to Pro</h3>
              </div>
              <p className="text-dark-text-secondary mb-4">
                Unlock advanced features and AI-powered insights for just $15/month
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm text-dark-text-secondary">AI news summaries</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm text-dark-text-secondary">Advanced alerts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm text-dark-text-secondary">Portfolio auto-sync</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-sm text-dark-text-secondary">AI opportunity signals</span>
                </div>
              </div>
              
              <button
                onClick={() => setIsProUser(true)}
                className="w-full sm:w-auto px-6 py-3 bg-accent text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Upgrade Now - $15/month
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-accent/10 p-4 rounded-lg">
              <p className="text-accent font-medium">You're a Pro user! 🎉</p>
              <p className="text-dark-text-secondary text-sm mt-1">
                Enjoy all premium features including AI insights and advanced analytics.
              </p>
            </div>
            
            <button
              onClick={() => setIsProUser(false)}
              className="px-4 py-2 bg-dark-card text-dark-text-secondary rounded hover:text-dark-text-primary transition-colors"
            >
              Cancel Subscription (Demo)
            </button>
          </div>
        )}
      </Card>

      {/* Notifications */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <Bell className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold text-dark-text-primary">Notifications</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-dark-text-primary">Price Alerts</p>
              <p className="text-sm text-dark-text-secondary">Get notified when prices hit your targets</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-dark-text-primary">News Updates</p>
              <p className="text-sm text-dark-text-secondary">Breaking crypto news notifications</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-dark-text-primary">Portfolio Changes</p>
              <p className="text-sm text-dark-text-secondary">Daily portfolio performance summaries</p>
            </div>
            <input type="checkbox" className="rounded" />
          </div>
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <Moon className="h-6 w-6 text-accent" />
          <h2 className="text-xl font-semibold text-dark-text-primary">Appearance</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-dark-text-primary">Dark Mode</p>
              <p className="text-sm text-dark-text-secondary">Currently enabled</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
        </div>
      </Card>

      {/* Privacy */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <Shield className="h-6 w-6 text-success" />
          <h2 className="text-xl font-semibold text-dark-text-primary">Privacy & Security</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-dark-text-primary">Anonymous Analytics</p>
              <p className="text-sm text-dark-text-secondary">Help improve ChronoWire with usage data</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-dark-text-primary">Marketing Communications</p>
              <p className="text-sm text-dark-text-secondary">Receive updates about new features</p>
            </div>
            <input type="checkbox" className="rounded" />
          </div>
        </div>
      </Card>

      {/* About */}
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <Globe className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold text-dark-text-primary">About ChronoWire</h2>
        </div>
        
        <div className="space-y-2 text-sm text-dark-text-secondary">
          <p>Version 1.0.0</p>
          <p>Your AI-powered crypto command center</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="text-primary hover:underline">Terms of Service</a>
            <a href="#" className="text-primary hover:underline">Privacy Policy</a>
            <a href="#" className="text-primary hover:underline">Support</a>
          </div>
        </div>
      </Card>
    </div>
  )
}