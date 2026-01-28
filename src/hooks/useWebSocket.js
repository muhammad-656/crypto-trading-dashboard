import { useState, useEffect, useRef } from 'react';
import { marketPairs, orderBookTemplate, recentTradesTemplate } from '../data/marketData';

export const useWebSocket = (selectedPair) => {
  const [priceData, setPriceData] = useState(() => {
    const pair = marketPairs.find(p => p.symbol === selectedPair) || marketPairs[0];
    return {
      currentPrice: pair.price,
      change24h: pair.change,
      high24h: pair.high24h,
      low24h: pair.low24h,
      volume24h: parseFloat(pair.volume.replace('B', '').replace('M', '')) * (pair.volume.includes('B') ? 1000000000 : 1000000),
    };
  });
  
  const [orderBookData, setOrderBookData] = useState(orderBookTemplate);
  const [recentTrades, setRecentTrades] = useState(recentTradesTemplate);

  const intervalRef = useRef(null);

  useEffect(() => {
    const simulatePriceUpdate = () => {
      setPriceData(prev => {
        const change = (Math.random() - 0.5) * 100;
        const newPrice = Math.max(40000, Math.min(46000, prev.currentPrice + change));
        const newChange24h = ((newPrice - 42200) / 42200) * 100;
        const newHigh = Math.max(prev.high24h, newPrice);
        const newLow = Math.min(prev.low24h, newPrice);
        const newVolume = prev.volume24h + Math.random() * 1000000;
        
        return {
          currentPrice: newPrice,
          change24h: newChange24h,
          high24h: newHigh,
          low24h: newLow,
          volume24h: newVolume,
        };
      });

      setOrderBookData(prev => {
        const newBids = prev.bids.map(([price, amount]) => [
          price - Math.random() * 0.5,
          amount + (Math.random() - 0.5) * 0.05
        ]).sort((a, b) => b[0] - a[0]);
        
        const newAsks = prev.asks.map(([price, amount]) => [
          price + Math.random() * 0.5,
          amount + (Math.random() - 0.5) * 0.05
        ]).sort((a, b) => a[0] - b[0]);
        
        return { bids: newBids, asks: newAsks };
      });

      setRecentTrades(prev => {
        const currentPrice = priceData.currentPrice;
        const newTrade = {
          price: currentPrice + (Math.random() - 0.5) * 10,
          amount: Math.random() * 0.5,
          time: Date.now(),
          type: Math.random() > 0.5 ? 'buy' : 'sell'
        };
        
        return [newTrade, ...prev.slice(0, 14)];
      });
    };

    intervalRef.current = setInterval(simulatePriceUpdate, 1500);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [selectedPair, priceData.currentPrice]);

  return { priceData, orderBookData, recentTrades };
};
