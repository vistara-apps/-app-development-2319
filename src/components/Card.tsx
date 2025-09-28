import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  interactive?: boolean
}

export function Card({ children, className = '', interactive = false }: CardProps) {
  return (
    <div 
      className={`
        bg-dark-surface rounded-lg shadow-card p-6 
        ${interactive ? 'hover:shadow-modal transition-shadow cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}