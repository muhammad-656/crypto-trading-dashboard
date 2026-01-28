export const marketPairs = [
  { symbol: 'BTC/USDT', price: 43250.00, change: 2.5, volume: '1.2B', high24h: 44125.00, low24h: 42875.00 },
  { symbol: 'ETH/USDT', price: 2650.00, change: -1.2, volume: '890M', high24h: 2680.00, low24h: 2620.00 },
  { symbol: 'BNB/USDT', price: 312.50, change: 0.8, volume: '234M', high24h: 315.00, low24h: 310.00 },
  { symbol: 'SOL/USDT', price: 98.75, change: 5.2, volume: '567M', high24h: 102.00, low24h: 95.50 },
  { symbol: 'ADA/USDT', price: 0.58, change: -0.5, volume: '123M', high24h: 0.59, low24h: 0.57 },
  { symbol: 'XRP/USDT', price: 0.62, change: 1.8, volume: '456M', high24h: 0.63, low24h: 0.61 },
  { symbol: 'DOT/USDT', price: 7.85, change: 3.2, volume: '234M', high24h: 8.10, low24h: 7.65 },
  { symbol: 'MATIC/USDT', price: 0.92, change: -2.1, volume: '189M', high24h: 0.94, low24h: 0.91 },
  { symbol: 'AVAX/USDT', price: 38.50, change: 4.7, volume: '167M', high24h: 40.00, low24h: 37.25 },
  { symbol: 'LINK/USDT', price: 14.75, change: 1.3, volume: '145M', high24h: 15.00, low24h: 14.50 },
];

export const historicalData = {
  'BTC/USDT': [
    { time: '09:00', open: 42800, high: 42950, low: 42750, close: 42900 },
    { time: '10:00', open: 42900, high: 43050, low: 42850, close: 43000 },
    { time: '11:00', open: 43000, high: 43150, low: 42950, close: 43100 },
    { time: '12:00', open: 43100, high: 43250, low: 43050, close: 43200 },
    { time: '13:00', open: 43200, high: 43350, low: 43150, close: 43300 },
    { time: '14:00', open: 43300, high: 43450, low: 43250, close: 43400 },
    { time: '15:00', open: 43400, high: 43550, low: 43350, close: 43500 },
    { time: '16:00', open: 43500, high: 43650, low: 43450, close: 43600 },
    { time: '17:00', open: 43600, high: 43750, low: 43550, close: 43700 },
    { time: '18:00', open: 43700, high: 43850, low: 43650, close: 43800 },
    { time: '19:00', open: 43800, high: 43950, low: 43750, close: 43900 },
    { time: '20:00', open: 43900, high: 44050, low: 43850, close: 44000 },
    { time: '21:00', open: 44000, high: 44150, low: 43950, close: 44100 },
    { time: '22:00', open: 44100, high: 44250, low: 44050, close: 44200 },
    { time: '23:00', open: 44200, high: 44250, low: 44100, close: 43250 },
  ],
};

export const orderBookTemplate = {
  bids: [
    [43249.50, 0.125],
    [43249.25, 0.250],
    [43249.00, 0.500],
    [43248.75, 0.375],
    [43248.50, 0.200],
    [43248.25, 0.425],
    [43248.00, 0.300],
    [43247.75, 0.180],
    [43247.50, 0.225],
    [43247.25, 0.350],
  ],
  asks: [
    [43250.50, 0.150],
    [43250.75, 0.300],
    [43251.00, 0.450],
    [43251.25, 0.275],
    [43251.50, 0.180],
    [43251.75, 0.320],
    [43252.00, 0.210],
    [43252.25, 0.165],
    [43252.50, 0.290],
    [43252.75, 0.140],
  ],
};

export const recentTradesTemplate = [
  { price: 43250.25, amount: 0.125, time: Date.now() - 1000, type: 'buy' },
  { price: 43249.75, amount: 0.250, time: Date.now() - 2000, type: 'sell' },
  { price: 43250.00, amount: 0.180, time: Date.now() - 3000, type: 'buy' },
  { price: 43249.50, amount: 0.320, time: Date.now() - 4000, type: 'sell' },
  { price: 43250.50, amount: 0.210, time: Date.now() - 5000, type: 'buy' },
  { price: 43249.25, amount: 0.145, time: Date.now() - 6000, type: 'sell' },
  { price: 43250.75, amount: 0.280, time: Date.now() - 7000, type: 'buy' },
  { price: 43249.00, amount: 0.195, time: Date.now() - 8000, type: 'sell' },
  { price: 43251.00, amount: 0.165, time: Date.now() - 9000, type: 'buy' },
  { price: 43248.75, amount: 0.240, time: Date.now() - 10000, type: 'sell' },
];
