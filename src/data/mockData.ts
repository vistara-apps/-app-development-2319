export const mockMarketData = [
  {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 43250.00,
    change24h: 2.45,
    volume: 28500000000,
    marketCap: 850000000000,
    logoUrl: '/bitcoin.png'
  },
  {
    id: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2680.50,
    change24h: -1.23,
    volume: 15200000000,
    marketCap: 322000000000,
    logoUrl: '/ethereum.png'
  },
  {
    id: 'cardano',
    symbol: 'ADA',
    name: 'Cardano',
    price: 0.485,
    change24h: 5.67,
    volume: 450000000,
    marketCap: 17200000000,
    logoUrl: '/cardano.png'
  },
  {
    id: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    price: 98.75,
    change24h: 8.92,
    volume: 2100000000,
    marketCap: 42000000000,
    logoUrl: '/solana.png'
  },
  {
    id: 'chainlink',
    symbol: 'LINK',
    name: 'Chainlink',
    price: 14.82,
    change24h: -3.45,
    volume: 680000000,
    marketCap: 8200000000,
    logoUrl: '/chainlink.png'
  },
  {
    id: 'polygon',
    symbol: 'MATIC',
    name: 'Polygon',
    price: 0.892,
    change24h: 4.21,
    volume: 420000000,
    marketCap: 8500000000,
    logoUrl: '/polygon.png'
  }
]

export const mockNews = [
  {
    id: '1',
    title: 'Bitcoin ETF Sees Record Inflows as Institutional Adoption Accelerates',
    url: 'https://example.com/news/1',
    source: 'CoinDesk',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    summary: 'Bitcoin exchange-traded funds recorded their highest single-day inflows in months, signaling renewed institutional interest. The surge comes amid growing regulatory clarity and macroeconomic uncertainty.',
    sentimentScore: 0.7,
    isImportant: true,
    category: 'Bitcoin'
  },
  {
    id: '2',
    title: 'Ethereum Layer 2 Solutions Reach New TVL Milestone',
    url: 'https://example.com/news/2',
    source: 'CoinTelegraph',
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    summary: 'Total value locked in Ethereum Layer 2 networks has surpassed $40 billion, driven by increased DeFi activity and lower transaction costs. Arbitrum and Optimism lead the growth.',
    sentimentScore: 0.5,
    isImportant: false,
    category: 'DeFi'
  },
  {
    id: '3',
    title: 'Major Exchange Announces Support for Cardano Staking',
    url: 'https://example.com/news/3',
    source: 'Decrypt',
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    summary: 'Binance has announced native Cardano staking support, allowing users to earn rewards directly on the platform. The move is expected to increase ADA liquidity and accessibility.',
    sentimentScore: 0.6,
    isImportant: false,
    category: 'Altcoins'
  },
  {
    id: '4',
    title: 'SEC Delays Decision on Solana ETF Application',
    url: 'https://example.com/news/4',
    source: 'CoinDesk',
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    summary: 'The Securities and Exchange Commission has postponed its decision on the proposed Solana ETF, citing the need for additional review. The delay adds uncertainty to SOL price action.',
    sentimentScore: -0.3,
    isImportant: true,
    category: 'Regulation'
  },
  {
    id: '5',
    title: 'NFT Market Shows Signs of Recovery with Blue-Chip Collections',
    url: 'https://example.com/news/5',
    source: 'The Block',
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    summary: 'Trading volumes for established NFT collections have increased 40% this week, suggesting renewed interest in digital collectibles. CryptoPunks and Bored Apes lead the recovery.',
    sentimentScore: 0.4,
    isImportant: false,
    category: 'NFTs'
  }
]

export const mockPortfolio = {
  totalValue: 125430.50,
  totalPnL: 18750.25,
  pnlPercentage: 17.56,
  entries: [
    {
      id: '1',
      assetId: 'bitcoin',
      symbol: 'BTC',
      name: 'Bitcoin',
      quantity: 1.5,
      averageCost: 38500,
      currentPrice: 43250,
      value: 64875,
      pnl: 7125,
      pnlPercentage: 12.32
    },
    {
      id: '2',
      assetId: 'ethereum',
      symbol: 'ETH',
      name: 'Ethereum',
      quantity: 15,
      averageCost: 2200,
      currentPrice: 2680.50,
      value: 40207.50,
      pnl: 7207.50,
      pnlPercentage: 21.87
    },
    {
      id: '3',
      assetId: 'solana',
      symbol: 'SOL',
      name: 'Solana',
      quantity: 100,
      averageCost: 85,
      currentPrice: 98.75,
      value: 9875,
      pnl: 1375,
      pnlPercentage: 16.18
    },
    {
      id: '4',
      assetId: 'cardano',
      symbol: 'ADA',
      name: 'Cardano',
      quantity: 5000,
      averageCost: 0.42,
      currentPrice: 0.485,
      value: 2425,
      pnl: 325,
      pnlPercentage: 15.48
    }
  ],
  historicalData: [
    { date: '1M ago', value: 95000 },
    { date: '3W ago', value: 102000 },
    { date: '2W ago', value: 108000 },
    { date: '1W ago', value: 115000 },
    { date: 'Today', value: 125430 }
  ]
}

export const mockEvents = [
  {
    id: '1',
    title: 'Bitcoin Halving',
    description: 'The next Bitcoin halving event, reducing mining rewards by half',
    timestamp: new Date('2024-04-20'),
    type: 'Protocol Update',
    assetId: 'bitcoin'
  },
  {
    id: '2',
    title: 'Ethereum Dencun Upgrade',
    description: 'Major Ethereum upgrade introducing Proto-Danksharding',
    timestamp: new Date('2024-03-13'),
    type: 'Network Upgrade',
    assetId: 'ethereum'
  },
  {
    id: '3',
    title: 'Solana Token Unlock',
    description: 'Large token unlock event for SOL tokens',
    timestamp: new Date('2024-02-28'),
    type: 'Token Event',
    assetId: 'solana'
  },
  {
    id: '4',
    title: 'Chainlink CCIP Launch',
    description: 'Cross-Chain Interoperability Protocol goes live',
    timestamp: new Date('2024-03-01'),
    type: 'Product Launch',
    assetId: 'chainlink'
  }
]

export const mockAlerts = [
  {
    id: '1',
    assetId: 'bitcoin',
    symbol: 'BTC',
    type: 'price',
    condition: 'above',
    value: 45000,
    isEnabled: true,
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    assetId: 'ethereum',
    symbol: 'ETH',
    type: 'volume',
    condition: 'increase',
    value: 50,
    isEnabled: true,
    createdAt: new Date('2024-01-18')
  },
  {
    id: '3',
    assetId: 'solana',
    symbol: 'SOL',
    type: 'price_change',
    condition: 'change',
    value: 10,
    isEnabled: false,
    createdAt: new Date('2024-01-20')
  }
]