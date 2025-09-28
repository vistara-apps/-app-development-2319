import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

interface PortfolioChartProps {
  data: Array<{
    date: string
    value: number
  }>
  variant?: 'line' | 'bar'
}

export function PortfolioChart({ data, variant = 'line' }: PortfolioChartProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        {variant === 'line' ? (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 20%)" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(220, 10%, 70%)"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(220, 10%, 70%)"
              fontSize={12}
              tickFormatter={formatCurrency}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220, 16%, 16%)',
                border: '1px solid hsl(220, 16%, 20%)',
                borderRadius: '8px',
                color: 'hsl(220, 15%, 90%)'
              }}
              formatter={(value) => [formatCurrency(value as number), 'Portfolio Value']}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="hsl(160, 80%, 45%)" 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        ) : (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 20%)" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(220, 10%, 70%)"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(220, 10%, 70%)"
              fontSize={12}
              tickFormatter={formatCurrency}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220, 16%, 16%)',
                border: '1px solid hsl(220, 16%, 20%)',
                borderRadius: '8px',
                color: 'hsl(220, 15%, 90%)'
              }}
              formatter={(value) => [formatCurrency(value as number), 'Portfolio Value']}
            />
            <Bar dataKey="value" fill="hsl(160, 80%, 45%)" />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}